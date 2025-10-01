<template>
    <v-card class="filters-card" elevation="0">
        <v-card-title class="d-flex justify-space-between align-center pa-4">
        <span class="text-h6 font-weight-bold">Filter</span>
        <v-btn
            variant="text"
            size="small"
            color="grey-darken-1"
            @click="clearFilters"
        >
            <v-icon start size="small">mdi-close</v-icon>
            Clear
        </v-btn>
        </v-card-title>

        <v-divider></v-divider>

        <v-card-text class="pa-4">
        <!-- Model Select -->
        <v-select
            v-model="filters.model"
            :items="modelOptions"
            label="Model"
            variant="outlined"
            density="comfortable"
            class="mb-4"
        ></v-select>

        <!-- Tip caroserie Select -->
        <v-select
            v-model="filters.bodyType"
            :items="bodyTypeOptions"
            label="Body type"
            variant="outlined"
            density="comfortable"
            class="mb-4"
        ></v-select>

        <!-- Price Range -->
        <div class="mb-6">
            <div class="text-body-2 font-weight-medium mb-2">
            Price: {{ filters.priceRange[0].toLocaleString() }} - {{ filters.priceRange[1].toLocaleString() }}
            </div>
            <v-range-slider
            v-model="filters.priceRange"
            :min="0"
            :max="250000"
            :step="1000"
            color="primary"
            track-color="grey-lighten-2"
            ></v-range-slider>
        </div>

        <!-- Combustibil Select -->
        <v-select
            v-model="filters.fuel"
            :items="fuelOptions"
            label="Fuel"
            variant="outlined"
            density="comfortable"
            class="mb-4"
        ></v-select>

        <!-- Transmisie Select -->
        <v-select
            v-model="filters.transmission"
            :items="transmissionOptions"
            label="Transmission"
            variant="outlined"
            density="comfortable"
            class="mb-4"
        ></v-select>

        <!-- Tip Select -->
        <v-select
            v-model="filters.type"
            :items="typeOptions"
            label="Type"
            variant="outlined"
            density="comfortable"
            class="mb-4"
        ></v-select>

        <!-- Nr. ui Select -->
        <v-select
            v-model="filters.doors"
            :items="doorsOptions"
            label="Doors"
            variant="outlined"
            density="comfortable"
            class="mb-4"
        ></v-select>

        <!-- Capacitate cilindric Select -->
        <v-select
            v-model="filters.engineCapacity"
            :items="engineCapacityOptions"
            label="Engine Capacity"
            variant="outlined"
            density="comfortable"
            class="mb-4"
        ></v-select>

        <!-- Culoare Select -->
        <v-select
            v-model="filters.color"
            :items="colorOptions"
            label="Color"
            variant="outlined"
            density="comfortable"
            class="mb-4"
        ></v-select>

        <!-- Year Range -->
        <div class="mb-6">
            <div class="text-body-2 font-weight-medium mb-2">
            Year: {{ filters.yearRange[0] }} - {{ filters.yearRange[1] }}
            </div>
            <v-range-slider
            v-model="filters.yearRange"
            :min="2000"
            :max="2025"
            :step="1"
            color="primary"
            track-color="grey-lighten-2"
            ></v-range-slider>
        </div>

        <!-- Mileage Range -->
        <div class="mb-6">
            <div class="text-body-2 font-weight-medium mb-2">
            0km - {{ filters.mileageRange[1].toLocaleString() }}km
            </div>
            <v-range-slider
            v-model="filters.mileageRange"
            :min="0"
            :max="100000"
            :step="1000"
            color="primary"
            track-color="grey-lighten-2"
            ></v-range-slider>
        </div>

        <!-- Additional Options -->
        <v-select
            v-model="filters.offers"
            :items="offersOptions"
            label="Offers"
            variant="outlined"
            density="comfortable"
            class="mb-4"
        ></v-select>

        <v-checkbox
            v-model="filters.deductible"
            label="VAT Deductible"
            density="comfortable"
            hide-details
            class="mb-4"
        ></v-checkbox>

        <!-- Equipment Level -->
        <div>
            <div class="text-body-2 font-weight-medium mb-3">Equipment Level</div>
            <v-checkbox
            v-model="filters.equipmentLevel"
            label="Style"
            value="style"
            density="comfortable"
            hide-details
            class="mb-2"
            ></v-checkbox>
            <v-checkbox
            v-model="filters.equipmentLevel"
            label="Allure"
            value="allure"
            density="comfortable"
            hide-details
            class="mb-2"
            ></v-checkbox>
            <v-checkbox
            v-model="filters.equipmentLevel"
            label="GT"
            value="gt"
            density="comfortable"
            hide-details
            ></v-checkbox>
        </div>
        </v-card-text>
    </v-card>
</template>

<script setup lang="ts">
import { ref } from 'vue'

interface Filters {
  model: string | null
  bodyType: string | null
  priceRange: [number, number]
  fuel: string | null
  transmission: string | null
  type: string | null
  doors: string | null
  engineCapacity: string | null
  color: string | null
  yearRange: [number, number]
  mileageRange: [number, number]
  offers: string | null
  deductible: boolean
  equipmentLevel: string[]
}

const filters = ref<Filters>({
  model: null,
  bodyType: null,
  priceRange: [0, 250000],
  fuel: null,
  transmission: null,
  type: null,
  doors: null,
  engineCapacity: null,
  color: null,
  yearRange: [2000, 2025],
  mileageRange: [0, 100000],
  offers: null,
  deductible: false,
  equipmentLevel: []
})

// Options data
const modelOptions = ['Model 1', 'Model 2', 'Model 3']
const bodyTypeOptions = ['Sedan', 'SUV', 'Hatchback', 'Coupe']
const fuelOptions = ['Petrol', 'Diesel', 'Electric', 'Hybrid']
const transmissionOptions = ['Manual', 'Automatic']
const typeOptions = ['New', 'Used']
const doorsOptions = ['2', '3', '4', '5']
const engineCapacityOptions = ['1.0L', '1.5L', '2.0L', '2.5L', '3.0L']
const colorOptions = ['White', 'Black', 'Grey', 'Blue', 'Red']
const offersOptions = ['All', 'Special Offers', 'Discounts']

const clearFilters = () => {
  filters.value = {
    model: null,
    bodyType: null,
    priceRange: [0, 250000],
    fuel: null,
    transmission: null,
    type: null,
    doors: null,
    engineCapacity: null,
    color: null,
    yearRange: [2000, 2025],
    mileageRange: [0, 100000],
    offers: null,
    deductible: false,
    equipmentLevel: []
  }
}

// Expose filters for parent component
defineExpose({
  filters
})
</script>

<style scoped lang="scss">
.filters-card {
  border: 1px solid rgba(0, 0, 0, 0.12);
  border-radius: 8px;
}
</style>