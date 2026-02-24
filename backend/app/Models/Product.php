<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Product extends Model
{
    public $guarded = [];

    public function tag() {
        return $this->belongsToMany(Tag::class, 'tags_products');
    }
}
