<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Livre;
use Illuminate\Http\Request;

class LivreController extends Controller
{

    public function index()
    {
        return response()->json(Livre::all() , 200) ;
    }


    public function store(Request $request)
    {
        $validated = $request->validate([
            'titre' => 'required|string|max:255',
            'auteur' => 'required|string|max:255',
            'prix' => 'required|numeric|min:0',
            'quantite' => 'required|integer|min:0',
        ]);


        $livre = Livre::create($validated);

    return response()->json($livre, 201);


    }


    public function show(string $id)
    {
        $livre = Livre::findOrFail($id) ;
        return response()->json($livre, 200);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $livre = Livre::findOrFail($id) ;

         $validated = $request->validate([
            'titre' => 'required|string|max:255',
            'auteur' => 'required|string|max:255',
            'prix' => 'required|numeric|min:0',
            'quantite' => 'required|integer|min:0',
        ]);

        $livre->update($validated);
         return response()->json($livre, 200);

    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $livre = Livre::findOrFail($id) ;
        $livre->delete() ;

        return response()->json([
            'message' => 'Livre supprimé avec succès.'
        ], 200);


    }
}
