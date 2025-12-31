<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class StreamConfig extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'rtmp_url',
        'stream_key',
        'layout_settings'
    ];

    protected $casts = [
        'layout_settings' => 'array',
    ];
}
