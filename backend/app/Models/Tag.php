<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Tag extends Model
{
    public $guarded = [];

    public function product() {
        return $this->belongsToMany(Product::class, "tags_products");
    }
}
