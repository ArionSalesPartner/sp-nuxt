import type { VehicleSpecifications } from "./vehicleSpecifications"

export interface Vehicle {
    id: string | number
    brand: string
    model: string
    trim: string
    type: string
    year: number
    mileage: number
    fuelType: string
    transmission: string
    price: number,
    originalPrice?: number,
    certified?: boolean,
    drivetrain: string,
    vin: string,
    stockCode: string,
    power: number,
    image: string
    logo?: string
    imageCount?: number,
    images: string[],
    hasSpecialOffer?: boolean,
    description: string,
    engine_capacity: string,
    specifications: VehicleSpecifications[],
    overview: {
        body_type: string,
        doors: number,
        exterior_color: string,
        interior_trim: string,
        seats: number,
        co_2: string,
        ownership: number,
        service_book: string
    },
    engine: {
        engine_type: string,
        displacement: string,
        power: string,
        torque: string,
        acceleration: string,
        top_speed: string,
    },
    transmissionDetails: {
        transmission_type: string,
        gears: number,
        driveTrain: string,
    },
    dimensions_capacity: {
        length: string,
        width: string,
        height: string,
        wheelbase: string,
        trunk_capacity: string,
        fuel_tank: string,
    },
    efficency: {
        wtlp_combined: string,
        electric_range: string,
        co_2_emissions: string,
        energy_consumption: string,
    },
    premum_features: string[],
    comfort_safety: string[],
}