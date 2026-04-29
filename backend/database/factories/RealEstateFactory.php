<?php

namespace Database\Factories;

use App\Models\RealEstate;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<RealEstate>
 */
class RealEstateFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $type = $this->faker->randomElement([
             'house','department','land','commercial_ground'
        ]);

        return [
            'name'=> $this->faker->words(2,true),
            'real_estate_type'=> $type,
            'street'=> $this->faker->streetName(),
            'external_number' => $this->faker->bothify('##-??'),
            'internal_number' => in_array($type,['department','commercial_ground']) ? $this->faker->bothify('Apt ##') : null,
            'neighbourhood' => $this->faker->streetName(),
            'city' => $this->faker->city(),
            'country' => $this->faker->countryCode(),
            'rooms' => $this->faker->numberBetween(1,5),
            'bathrooms' => $type === 'land' ? 0 : $this->faker->randomFloat(1,1,3),
            'comments' => $this->faker->optional()->sentence()
        ];
    }
}
