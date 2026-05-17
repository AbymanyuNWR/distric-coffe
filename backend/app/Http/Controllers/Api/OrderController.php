<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Services\OrderService;
use App\Services\PromoService;
use App\Models\Order;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Validator;
use Exception;

class OrderController extends Controller
{
    protected $orderService;
    protected $promoService;

    public function __construct(OrderService $orderService, PromoService $promoService)
    {
        $this->orderService = $orderService;
        $this->promoService = $promoService;
    }

    public function store(Request $request): JsonResponse
    {
        $validator = Validator::make($request->all(), [
            'customer_name' => 'required|string|max:100',
            'customer_phone' => 'required|string|max:20',
            'order_type' => 'required|in:pickup,delivery,dine_in',
            'delivery_address' => 'required_if:order_type,delivery|nullable|string',
            'pickup_time' => 'required_if:order_type,pickup|nullable|string',
            'dine_in_time' => 'required_if:order_type,dine_in|nullable|string',
            'people_count' => 'integer|min:1',
            'note' => 'nullable|string',
            'promo_code' => 'nullable|string',
            'payment_method' => 'required|in:cash,transfer,qris',
            'items' => 'required|array|min:1',
            'items.*.product_id' => 'required|integer',
            'items.*.variant_id' => 'nullable|integer',
            'items.*.quantity' => 'required|integer|min:1',
            'items.*.sugar_level' => 'nullable|string',
            'items.*.ice_level' => 'nullable|string',
            'items.*.note' => 'nullable|string',
            'items.*.addon_ids' => 'nullable|array',
            'items.*.addon_ids.*' => 'integer',
        ], [
            'customer_name.required' => 'Nama lengkap wajib diisi.',
            'customer_phone.required' => 'Nomor WhatsApp wajib diisi.',
            'order_type.required' => 'Metode pesanan wajib dipilih.',
            'delivery_address.required_if' => 'Alamat pengiriman wajib diisi untuk Delivery.',
            'pickup_time.required_if' => 'Jam pengambilan wajib diisi untuk Pickup.',
            'dine_in_time.required_if' => 'Jam kedatangan wajib diisi untuk Dine In.',
            'payment_method.required' => 'Metode pembayaran wajib dipilih.',
            'items.required' => 'Keranjang belanja wajib berisi minimal 1 produk.',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Validasi gagal.',
                'errors' => $validator->errors()
            ], 422);
        }

        try {
            $result = $this->orderService->createOrder($request->all());
            
            return response()->json($result);
        } catch (Exception $e) {
            return response()->json([
                'success' => false,
                'message' => $e->getMessage()
            ], 400);
        }
    }

    public function show($code): JsonResponse
    {
        $order = Order::with(['items.addons'])
            ->where('order_code', $code)
            ->first();

        if (!$order) {
            return response()->json([
                'success' => false,
                'message' => 'Pesanan tidak ditemukan.'
            ], 404);
        }

        return response()->json([
            'success' => true,
            'data' => $order
        ]);
    }

    public function validatePromo(Request $request): JsonResponse
    {
        $validator = Validator::make($request->all(), [
            'code' => 'required|string',
            'subtotal' => 'required|numeric|min:0'
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Kode promo dan subtotal harus diisi.'
            ], 422);
        }

        $result = $this->promoService->validateCode(
            $request->code,
            (float) $request->subtotal
        );

        return response()->json($result);
    }
}
