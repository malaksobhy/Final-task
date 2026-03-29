<?php

namespace Database\Factories;

use App\Models\Product;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Product>
 */
class ProductFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
       static $products = [
['name' => 'iPhone 13', 'image' => 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=400&q=80'],
['name' => 'Samsung Galaxy S22', 'image' => 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=400&q=80'],
['name' => 'Xiaomi Smartphone', 'image' => 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=400&q=80'],
['name' => 'AirPods Pro', 'image' => 'https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?auto=format&fit=crop&w=400&q=80'],
['name' => 'Wireless Headphones', 'image' => 'https://images.unsplash.com/photo-1518444065439-e933c06ce9cd?auto=format&fit=crop&w=400&q=80'],
['name' => 'Gaming Mouse', 'image' => 'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&w=400&q=80'],
['name' => 'Mechanical Keyboard', 'image' => 'https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&w=400&q=80'],
['name' => 'Smart Watch', 'image' => 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=400&q=80'],
['name' => 'Bluetooth Speaker', 'image' => 'https://images.unsplash.com/photo-1589003077984-894e133dabab?auto=format&fit=crop&w=400&q=80'],
['name' => 'Power Bank', 'image' => 'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?auto=format&fit=crop&w=400&q=80'],
['name' => 'USB-C Charger', 'image' => 'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=400&q=80'],
['name' => 'Laptop Stand', 'image' => 'https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?auto=format&fit=crop&w=400&q=80'],
['name' => 'iPad Tablet', 'image' => 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=400&q=80'],
['name' => 'Gaming Headset', 'image' => 'https://images.unsplash.com/photo-1599669454699-248893623440?auto=format&fit=crop&w=400&q=80'],
['name' => 'HD Webcam', 'image' => 'https://images.unsplash.com/photo-1623949556303-b0d17d198863?auto=format&fit=crop&w=400&q=80'],
['name' => 'External Hard Drive', 'image' => 'https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&w=400&q=80'],
['name' => 'USB Flash Drive', 'image' => 'https://images.unsplash.com/photo-1587033411391-5d9e51cce126?auto=format&fit=crop&w=400&q=80'],
['name' => '24 Inch Monitor', 'image' => 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=400&q=80'],
['name' => 'Graphics Tablet', 'image' => 'https://images.unsplash.com/photo-1587614382346-4ec70e388b28?auto=format&fit=crop&w=400&q=80'],
['name' => 'VR Headset', 'image' => 'https://images.unsplash.com/photo-1593508512255-86ab42a8e620?auto=format&fit=crop&w=400&q=80'],
];
        static $index=0;
        $product=$products[$index % count($products)];
        $index++;
        return [
            'name' => $product['name'],
            'image' => $product['image'],
            'description' => $this->faker->sentence(),
            'price' => $this->faker->numberBetween(1000, 30000),
            'category' => $this->faker->randomElement(['Phones', 'Accessories', 'Gaming']),
            'stock' => $this->faker->numberBetween(0, 100)
        ];
    }
}
