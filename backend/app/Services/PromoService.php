<?php

namespace App\Services;

use App\Models\Promo;

class PromoService
{
    /**
     * Validate a promo code against a cart subtotal.
     *
     * @param string $code
     * @param float $subtotal
     * @return array [bool 'is_valid', string 'message', Promo|null 'promo', float 'discount']
     */
    public function validateCode(string $code, float $subtotal): array
    {
        $promo = Promo::where('code', strtoupper($code))->first();

        if (!$promo) {
            return [
                'is_valid' => false,
                'message' => 'Kode promo tidak valid atau tidak ditemukan.',
                'promo' => null,
                'discount' => 0
            ];
        }

        if (!$promo->is_active) {
            return [
                'is_valid' => false,
                'message' => 'Kode promo ini sudah tidak aktif.',
                'promo' => $promo,
                'discount' => 0
            ];
        }

        $now = now();
        if ($promo->start_date && $now->lt($promo->start_date)) {
            return [
                'is_valid' => false,
                'message' => 'Kode promo ini belum dapat digunakan.',
                'promo' => $promo,
                'discount' => 0
            ];
        }

        if ($promo->end_date && $now->gt($promo->end_date)) {
            return [
                'is_valid' => false,
                'message' => 'Kode promo ini sudah kedaluwarsa.',
                'promo' => $promo,
                'discount' => 0
            ];
        }

        if ($promo->usage_limit !== null && $promo->used_count >= $promo->usage_limit) {
            return [
                'is_valid' => false,
                'message' => 'Kuota penggunaan kode promo ini sudah habis.',
                'promo' => $promo,
                'discount' => 0
            ];
        }

        if ($subtotal < $promo->minimum_order) {
            return [
                'is_valid' => false,
                'message' => 'Minimum pembelian untuk menggunakan promo ini adalah Rp' . number_format($promo->minimum_order, 0, ',', '.'),
                'promo' => $promo,
                'discount' => 0
            ];
        }

        // Calculate discount
        $discount = $promo->calculateDiscount($subtotal);

        return [
            'is_valid' => true,
            'message' => 'Kode promo berhasil dipasang!',
            'promo' => $promo,
            'discount' => $discount
        ];
    }
}
