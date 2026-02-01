<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Carbon\Carbon;

class ProductController extends Controller
{
    /**
     * Display the main page with the form and list.
     */
    public function index()
    {
        // In a real app, we might pass data here, but data is loaded via Ajax as per requirements
        return view('products.index');
    }

    /**
     * Get all products (API endpoint for the table).
     */
    public function list()
    {
        $products = $this->getProducts();
        
        // Sort by datetime submitted
        usort($products, function($a, $b) {
            return strtotime($b['datetime_submitted']) - strtotime($a['datetime_submitted']);
        });

        return response()->json($products);
    }

    /**
     * Store a new product.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'product_name' => 'required|string|max:255',
            'quantity_in_stock' => 'required|integer|min:0',
            'price_per_item' => 'required|numeric|min:0',
        ]);

        $products = $this->getProducts();

        $newProduct = [
            'id' => uniqid(),
            'product_name' => $validated['product_name'],
            'quantity_in_stock' => (int) $validated['quantity_in_stock'],
            'price_per_item' => (float) $validated['price_per_item'],
            'datetime_submitted' => Carbon::now()->toDateTimeString(),
            'total_value' => (int) $validated['quantity_in_stock'] * (float) $validated['price_per_item'],
        ];

        $products[] = $newProduct;

        $this->saveProducts($products);

        return response()->json(['message' => 'Product saved successfully!', 'product' => $newProduct], 201);
    }

    /**
     * Update an existing product.
     */
    public function update(Request $request, $id)
    {
        $validated = $request->validate([
            'product_name' => 'required|string|max:255',
            'quantity_in_stock' => 'required|integer|min:0',
            'price_per_item' => 'required|numeric|min:0',
        ]);

        $products = $this->getProducts();
        $found = false;

        foreach ($products as &$product) {
            if ($product['id'] === $id) {
                $product['product_name'] = $validated['product_name'];
                $product['quantity_in_stock'] = (int) $validated['quantity_in_stock'];
                $product['price_per_item'] = (float) $validated['price_per_item'];
                $product['total_value'] = $product['quantity_in_stock'] * $product['price_per_item'];
                $found = true;
                break;
            }
        }

        if (!$found) {
            return response()->json(['message' => 'Product not found'], 404);
        }

        $this->saveProducts($products);

        return response()->json(['message' => 'Product updated successfully!']);
    }

    /**
     * Helper to get products from JSON file.
     */
    private function getProducts()
    {
        if (!Storage::disk('local')->exists('products.json')) {
            return [];
        }

        $json = Storage::disk('local')->get('products.json');
        return json_decode($json, true) ?? [];
    }

    /**
     * Helper to save products to JSON file.
     */
    private function saveProducts(array $products)
    {
        Storage::disk('local')->put('products.json', json_encode($products, JSON_PRETTY_PRINT));
    }
}
