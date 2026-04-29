<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class RealEstate extends Model

{
    use HasFactory;
    use SoftDeletes;

    protected $fillable = [
        'name','real_estate_type','street','external_number',
        'internal_number','neighbourhood','city','country',
        'rooms','bathrooms','comments'
    ];
}
