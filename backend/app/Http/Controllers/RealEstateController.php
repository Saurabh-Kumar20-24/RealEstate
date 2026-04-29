<?php

namespace App\Http\Controllers;

use App\Models\RealEstate;
use Illuminate\Http\Request;
use Symfony\Contracts\Service\Attribute\Required;

class RealEstateController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $list = RealEstate::select(
            'id',
            'name',
            'real_estate_type',
            'city',
            'country'
        )->get();

        return response()->json($list);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $data = $request->validate(
            [
                'name' => 'required|max:128',
                'real_estate_type' => 'required|in:house,department,land,commercial_ground',
                'street' => 'required|max:128',
                'external_number' => 'required|max:12|regex:/^[A-Za-z0-9\-]+$/',
                'internal_number' => 'nullable|regex:/^[A-Za-z0-9\-\s]+$/',
                'neighbourhood' => 'required|max:128',
                'city' => 'required|max:64',
                'country' => 'required|size:2',
                'rooms' => 'required|integer|min:0',
                'bathrooms' => 'required|numeric',
                'comments' => 'nullable|max:128'
            ]
        );

        if (in_array($data['real_estate_type'], ['department', 'commercial_ground']) && empty($data['internal_number'])) {
            return response()->json(['error' => 'internal_number required'], 422);
        }

        if (!in_array($data['real_estate_type'], ['land', 'commercial_ground']) && $data['bathrooms'] == 0) {
            return response()->json(['error' => 'bathrooms cannot be 0'], 422);
        }

        $realEstate = RealEstate::create($data);

        return response()->json($realEstate, 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $realEstate = RealEstate::findOrFail($id);
        return response()->json($realEstate);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(string $id)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $realEstate = RealEstate::findOrFail($id);
        $data = $request->validate([
            'name' => 'required|max:128',
            'real_estate_type' => 'required|in:house,department,land,commercial_ground',
            'street' => 'required|max:128',
            'external_number' => 'required|max:12|regex:/^[A-Za-z0-9\-]+$/',
            'internal_number' => 'nullable|regex:/^[A-Za-z0-9\-\s]+$/',
            'neighbourhood' => 'required|max:128',
            'city' => 'required|max:64',
            'country' => 'required|size:2',
            'rooms' => 'required|integer',
            'bathrooms' => 'required|numeric',
            'comments' => 'nullable|max:128'
        ]);
        if (in_array($data['real_estate_type'], ['department', 'commercial_ground']) && empty($data['internal_number'])) {
            return response()->json(['error' => 'internal_number required'], 422);
        }

        if (!in_array($data['real_estate_type'], ['land', 'commercial_ground']) && $data['bathrooms'] == 0) {
            return response()->json(['error' => 'bathrooms cannot be 0'], 422);
        }

        $realEstate->update($data);

        return response()->json($realEstate);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $realEstate = RealEstate::findOrFail($id);
        $realEstate->delete();

        return response()->json($realEstate);
    }
}
