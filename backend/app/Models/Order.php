<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Order extends Model
{
    use HasFactory;

    protected $fillable = [
        'order_code',
        'customer_name',
        'customer_phone',
        'order_type',
        'delivery_address',
        'pickup_time',
        'dine_in_time',
        'people_count',
        'note',
        'subtotal',
        'discount',
        'total',
        'promo_code',
        'order_status',
        'payment_method',
        'payment_status',
        'whatsapp_sent_at',
    ];

    protected $casts = [
        'people_count' => 'integer',
        'subtotal' => 'decimal:2',
        'discount' => 'decimal:2',
        'total' => 'decimal:2',
        'whatsapp_sent_at' => 'datetime',
    ];

    public function items(): HasMany
    {
        return $this->hasMany(OrderItem::class, 'order_id');
    }
}
