<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\WebsiteSetting;
use App\Models\Product;
use App\Models\Promo;
use App\Models\Testimonial;
use App\Models\Gallery;
use Illuminate\Http\JsonResponse;

class HomeController extends Controller
{
    public function index(): JsonResponse
    {
        $settings = WebsiteSetting::first();
        
        $featuredProducts = Product::with(['category', 'variants'])
            ->where('status', 'published')
            ->where('is_featured', true)
            ->orderBy('sort_order')
            ->get();

        $bestSellers = Product::with(['category', 'variants'])
            ->where('status', 'published')
            ->where('is_best_seller', true)
            ->orderBy('sort_order')
            ->get();

        $promos = Promo::where('is_active', true)
            ->where(function ($query) {
                $query->whereNull('start_date')->orWhere('start_date', '<=', now());
            })
            ->where(function ($query) {
                $query->whereNull('end_date')->orWhere('end_date', '>=', now());
            })
            ->get();

        $testimonials = Testimonial::where('is_active', true)
            ->orderBy('sort_order')
            ->get();

        $galleries = Gallery::where('is_active', true)
            ->orderBy('sort_order')
            ->take(8)
            ->get();

        return response()->json([
            'success' => true,
            'data' => [
                'settings' => $settings,
                'featured_products' => $featuredProducts,
                'best_sellers' => $bestSellers,
                'promos' => $promos,
                'testimonials' => $testimonials,
                'galleries' => $galleries,
            ]
        ]);
    }
}
