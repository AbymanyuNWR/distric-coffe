<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('orders', function (Blueprint $table) {
            $table->id();
            $table->string('order_code')->unique();
            $table->string('customer_name');
            $table->string('customer_phone');
            $table->string('order_type'); // pickup, delivery, dine_in
            $table->text('delivery_address')->nullable();
            $table->string('pickup_time')->nullable();
            $table->string('dine_in_time')->nullable();
            $table->integer('people_count')->default(1);
            $table->text('note')->nullable();
            $table->decimal('subtotal', 12, 2)->default(0);
            $table->decimal('discount', 12, 2)->default(0);
            $table->decimal('total', 12, 2)->default(0);
            $table->string('promo_code')->nullable();
            $table->string('order_status')->default('pending'); // pending, waiting_confirmation, confirmed, preparing, ready, completed, cancelled
            $table->string('payment_method')->default('qris'); // cash, transfer, qris, pay_at_pickup
            $table->string('payment_status')->default('unpaid'); // unpaid, paid, cancelled
            $table->dateTime('whatsapp_sent_at')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('orders');
    }
};
