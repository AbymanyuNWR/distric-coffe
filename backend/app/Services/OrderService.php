<?php

namespace App\Services;

use App\Models\Order;
use App\Models\OrderItem;
use App\Models\OrderItemAddon;
use App\Models\Product;
use App\Models\ProductVariant;
use App\Models\Addon;
use App\Models\WebsiteSetting;
use Illuminate\Support\Facades\DB;
use Exception;

class OrderService
{
    protected $promoService;

    public function __construct(PromoService $promoService)
    {
        $this->promoService = $promoService;
    }

    /**
     * Process an incoming order request.
     *
     * @param array $data
     * @return array [bool 'success', string 'message', Order|null 'order', string 'whatsapp_url']
     */
    public function createOrder(array $data): array
    {
        return DB::transaction(function () use ($data) {
            // 1. Generate Order Code
            $datePrefix = 'DC-' . date('Ymd');
            $lastOrder = Order::where('order_code', 'like', "{$datePrefix}-%")
                ->orderBy('id', 'desc')
                ->first();

            $sequence = 1;
            if ($lastOrder) {
                $lastCode = $lastOrder->order_code;
                $lastSeq = (int) substr($lastCode, -4);
                $sequence = $lastSeq + 1;
            }
            $orderCode = $datePrefix . '-' . str_pad($sequence, 4, '0', STR_PAD_LEFT);

            // 2. Extract client items
            $clientItems = $data['items'] ?? [];
            if (empty($clientItems)) {
                throw new Exception('Keranjang belanja Anda kosong.');
            }

            $subtotal = 0.0;
            $itemsToCreate = [];

            foreach ($clientItems as $index => $itemData) {
                $productId = $itemData['product_id'] ?? null;
                $product = Product::find($productId);

                if (!$product) {
                    throw new Exception("Produk dengan ID {$productId} tidak ditemukan.");
                }

                if ($product->stock_status === 'sold_out') {
                    throw new Exception("Produk '{$product->name}' sedang habis (Sold Out).");
                }

                // Calculate base price
                $price = (float) $product->base_price;
                $variantName = null;

                // Handle variant
                $variantId = $itemData['variant_id'] ?? null;
                if ($variantId) {
                    $variant = ProductVariant::where('product_id', $productId)->find($variantId);
                    if ($variant) {
                        $price = (float) $variant->price;
                        $variantName = $variant->name;
                    }
                }

                $quantity = (int) ($itemData['quantity'] ?? 1);
                if ($quantity <= 0) {
                    $quantity = 1;
                }

                // Addons calculation
                $addonIds = $itemData['addon_ids'] ?? [];
                $itemAddonsToCreate = [];
                $addonPriceSum = 0.0;

                foreach ($addonIds as $addonId) {
                    $addon = Addon::find($addonId);
                    if ($addon && $addon->is_active) {
                        $addonPriceSum += (float) $addon->price;
                        $itemAddonsToCreate[] = [
                            'addon_id' => $addon->id,
                            'addon_name_snapshot' => $addon->name,
                            'price' => (float) $addon->price
                        ];
                    }
                }

                // Single item total = (price + addon price) * quantity
                $itemSubtotal = ($price + $addonPriceSum) * $quantity;
                $subtotal += $itemSubtotal;

                $itemsToCreate[] = [
                    'product_id' => $product->id,
                    'product_name_snapshot' => $product->name,
                    'variant_name' => $variantName,
                    'sugar_level' => $itemData['sugar_level'] ?? 'Normal',
                    'ice_level' => $itemData['ice_level'] ?? 'Normal',
                    'quantity' => $quantity,
                    'price' => $price,
                    'subtotal' => $itemSubtotal,
                    'note' => $itemData['note'] ?? null,
                    'addons' => $itemAddonsToCreate
                ];
            }

            // 3. Handle promo code validation
            $discount = 0.0;
            $promoCode = $data['promo_code'] ?? null;
            if ($promoCode) {
                $validation = $this->promoService->validateCode($promoCode, $subtotal);
                if ($validation['is_valid']) {
                    $discount = (float) $validation['discount'];
                    // Increment promo usage in database
                    $promo = $validation['promo'];
                    $promo->increment('used_count');
                } else {
                    // We don't fail the order if the promo is invalid, we just don't apply the discount
                    $promoCode = null;
                }
            }

            // 4. Calculate Final Total
            $total = max(0.0, $subtotal - $discount);

            // 5. Create Order
            $order = Order::create([
                'order_code' => $orderCode,
                'customer_name' => $data['customer_name'],
                'customer_phone' => $data['customer_phone'],
                'order_type' => $data['order_type'],
                'delivery_address' => $data['delivery_address'] ?? null,
                'pickup_time' => $data['pickup_time'] ?? null,
                'dine_in_time' => $data['dine_in_time'] ?? null,
                'people_count' => (int) ($data['people_count'] ?? 1),
                'note' => $data['note'] ?? null,
                'subtotal' => $subtotal,
                'discount' => $discount,
                'total' => $total,
                'promo_code' => $promoCode,
                'order_status' => 'pending',
                'payment_method' => $data['payment_method'] ?? 'qris',
                'payment_status' => 'unpaid',
            ]);

            // 6. Create Order Items & Addons
            foreach ($itemsToCreate as $itemInfo) {
                $addonsInfo = $itemInfo['addons'];
                unset($itemInfo['addons']);

                $item = $order->items()->create($itemInfo);

                foreach ($addonsInfo as $addonInfo) {
                    $item->addons()->create($addonInfo);
                }
            }

            // 7. Generate WhatsApp Message & URL
            $whatsappUrl = $this->generateWhatsappUrl($order);

            return [
                'success' => true,
                'message' => 'Pesanan berhasil dibuat!',
                'order' => $order,
                'whatsapp_url' => $whatsappUrl
            ];
        });
    }

    /**
     * Generate the redirection link to WhatsApp with the formatted receipt.
     */
    protected function generateWhatsappUrl(Order $order): string
    {
        $settings = WebsiteSetting::first();
        $targetPhone = $settings ? preg_replace('/[^0-9]/', '', $settings->whatsapp_number) : '6281234567890';

        $orderTypeLabel = [
            'pickup' => 'Ambil Sendiri (Pickup)',
            'delivery' => 'Kirim Ke Rumah (Delivery)',
            'dine_in' => 'Makan di Tempat (Dine In)'
        ][$order->order_type] ?? $order->order_type;

        $msg = "Halo *Distric Coffe*, saya ingin memesan:\n\n";
        $msg .= "📄 *KODE ORDER:* `{$order->order_code}`\n";
        $msg .= "👤 *NAMA:* {$order->customer_name}\n";
        $msg .= "📞 *WHATSAPP:* {$order->customer_phone}\n";
        $msg .= "🛵 *METODE:* {$orderTypeLabel}\n";

        if ($order->order_type === 'delivery') {
            $msg .= "📍 *ALAMAT:* {$order->delivery_address}\n";
        } elseif ($order->order_type === 'pickup') {
            $msg .= "🕒 *JAM AMBIL:* {$order->pickup_time}\n";
        } elseif ($order->order_type === 'dine_in') {
            $msg .= "🕒 *JAM DATANG:* {$order->dine_in_time} (Meja/Orang: {$order->people_count})\n";
        }

        $msg .= "\n📋 *PESANAN:* \n";

        foreach ($order->items()->with('addons')->get() as $i => $item) {
            $num = $i + 1;
            $variantStr = $item->variant_name ? " [{$item->variant_name}]" : "";
            $msg .= "{$num}. *{$item->product_name_snapshot}{$variantStr}* (x{$item->quantity})\n";
            $msg .= "   - Sugar: {$item->sugar_level} | Ice: {$item->ice_level}\n";

            if ($item->addons->isNotEmpty()) {
                $addonsList = [];
                foreach ($item->addons as $add) {
                    $addonsList[] = "+ {$add->addon_name_snapshot}";
                }
                $msg .= "   - Addons: " . implode(', ', $addonsList) . "\n";
            }

            if ($item->note) {
                $msg .= "   - Catatan: \"{$item->note}\"\n";
            }
            $msg .= "   - Harga: Rp" . number_format($item->price, 0, ',', '.') . " | Subtotal: Rp" . number_format($item->subtotal, 0, ',', '.') . "\n\n";
        }

        $msg .= "--------------------------------------\n";
        $msg .= "☕ *Subtotal:* Rp" . number_format($order->subtotal, 0, ',', '.') . "\n";
        if ($order->discount > 0) {
            $msg .= "🏷️ *Diskon:* -Rp" . number_format($order->discount, 0, ',', '.') . " (" . $order->promo_code . ")\n";
        }
        $msg .= "💰 *TOTAL AKHIR:* *Rp" . number_format($order->total, 0, ',', '.') . "*\n";
        $msg .= "--------------------------------------\n";

        $paymentMethodLabel = [
            'qris' => 'QRIS (Bayar Instan)',
            'transfer' => 'Transfer Bank Manual',
            'cash' => 'Bayar di Tempat (Cash)'
        ][$order->payment_method] ?? $order->payment_method;

        $msg .= "💳 *Metode Bayar:* {$paymentMethodLabel}\n";

        if ($order->note) {
            $msg .= "📝 *Catatan Tambahan:* \"{$order->note}\"\n";
        }

        $msg .= "\nTerima kasih! Mohon konfirmasikan pesanan saya.";

        return "https://wa.me/{$targetPhone}?text=" . urlencode($msg);
    }
}
