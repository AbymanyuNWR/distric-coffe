<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class WebsiteSetting extends Model
{
    use HasFactory;

    protected $table = 'website_settings';

    protected $fillable = [
        'site_name',
        'tagline',
        'logo',
        'favicon',
        'description',
        'phone',
        'whatsapp_number',
        'email',
        'address',
        'google_maps_embed',
        'instagram_url',
        'tiktok_url',
        'opening_hours',
        'footer_text',
    ];
}
