<template>
  <v-container class="vehicle-recommendations py-12">
    <v-row>
      <v-col
        v-for="vehicle in threeVehicles"
        :key="vehicle.id"
        cols="12"
        sm="6"
        md="4"
      >
        <v-card
          class="vehicle-card"
          elevation="2"
          hover
          @click="$emit('view-details', vehicle.id)"
        >
          <!-- Vehicle Image with Logo -->
          <div class="position-relative">
            <v-img
              :src="vehicle.image"
              :alt="`${vehicle.brand} ${vehicle.model}`"
              height="240"
              cover
              class="vehicle-image"
            />

            <!-- Brand Logo -->
            <div class="brand-logo">
              <v-img
                :src="'/svg/peugeot.svg'"
                :alt="vehicle.brand"
                width="50"
                height="50"
                contain
              />
            </div>

            <!-- Badges -->
            <div class="badges">
              <v-chip
                v-if="vehicle.certified"
                color="success"
                size="small"
                class="certified-badge"
              >
                Certified
              </v-chip>
              <v-chip
                v-if="vehicle.hasSpecialOffer"
                color="error"
                size="small"
                class="special-offer-badge"
              >
                Special Offer
              </v-chip>
            </div>
          </div>

          <v-card-text class="pb-0">
            <!-- Title -->
            <h3 class="text-h6 font-weight-bold mb-2">
              {{ vehicle.brand }} {{ vehicle.model }}
            </h3>
            <p class="text-body-2 text-medium-emphasis mb-3">
              {{ vehicle.trim }} " {{ vehicle.year }}
            </p>

            <!-- Price -->
            <div class="price-section mb-4">
              <div v-if="vehicle.originalPrice" class="d-flex align-center gap-2">
                <span class="d-flex align-center text-h5 font-weight-bold text-error">
                 <v-icon size="x-small">mdi-currency-eur</v-icon> {{ formatPrice(vehicle.price) }}
                </span>
                <span class="text-body-2 text-decoration-line-through text-medium-emphasis">
                  <v-icon size="small">mdi-currency-eur</v-icon> {{ formatPrice(vehicle.originalPrice) }}
                </span>
              </div>
              <div v-else>
                <span class="d-flex align-center text-h5 font-weight-bold">
                  <v-icon size="x-small">mdi-currency-eur</v-icon> {{ formatPrice(vehicle.price) }}
                </span>
              </div>
            </div>

            <!-- Key Specs -->
            <v-divider class="mb-3" />

            <div class="specs-grid mb-3">
              <div class="spec-item">
                <v-icon size="small" class="mr-1">mdi-speedometer</v-icon>
                <span class="text-body-2">{{ formatMileage(vehicle.mileage) }}</span>
              </div>
              <div class="spec-item">
                <v-icon size="small" class="mr-1">mdi-gas-station</v-icon>
                <span class="text-body-2">{{ vehicle.fuelType }}</span>
              </div>
              <div class="spec-item">
                <v-icon size="small" class="mr-1">mdi-cog</v-icon>
                <span class="text-body-2">{{ vehicle.transmission }}</span>
              </div>
              <div class="spec-item">
                <v-icon size="small" class="mr-1">mdi-car-shift-pattern</v-icon>
                <span class="text-body-2">{{ vehicle.drivetrain }}</span>
              </div>
            </div>

            <!-- Power -->
            <div class="d-flex align-center mb-3">
              <v-icon size="small" class="mr-2">mdi-engine</v-icon>
              <span class="text-body-2 font-weight-medium">{{ vehicle.power }} HP</span>
            </div>
          </v-card-text>

          <v-card-actions class="px-4 pb-4">
            <v-btn
              block
              color="primary"
              variant="flat"
              :to="`/vehicles/${vehicle.id}`"
            >
              View Details
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup lang="ts">
interface Vehicle {
  id: number
  brand: string
  model: string
  trim: string
  type: string
  year: number
  mileage: number
  fuelType: string
  transmission: string
  price: number
  originalPrice: number | null
  certified: boolean
  drivetrain: string
  vin: string
  stockCode: string
  power: number
  image: string
  logo: string
  imageCount: number
  images: string[]
  description: string
  hasSpecialOffer: boolean
  specifications: Array<{ label: string; value: string }>
  overview: Record<string, any>
  engine: Record<string, any>
  transmissionDetails: Record<string, any>
  dimensions_capacity: Record<string, any>
  efficency: Record<string, any>
  premum_features: string[]
  comfort_safety: string[]
}

interface Props {
  vehicles?: Vehicle[]
}

const props = defineProps({
    vehicles: {
        type: Array as () => Vehicle[],
        default: () => []
    }
})

defineEmits<{
  'view-details': [vehicleId: number]
}>()

const route = useRoute()

const threeVehicles = computed(() => {
  return props.vehicles ? props.vehicles.filter((vehicle) => vehicle.id !== Number(route.params.id)).slice(0, 3) : []
})

// Format price with thousands separator
const formatPrice = (price: number): string => {
  return price.toLocaleString('en-US')
}

// Format mileage with km suffix
const formatMileage = (mileage: number): string => {
  return `${mileage.toLocaleString('en-US')} km`
}

</script>

<style lang="scss" scoped>
.vehicle-recommendations {
  max-width: 1400px;
  margin: 0 auto;
}

.vehicle-card {
  cursor: pointer;
  transition: all 0.3s ease;
  height: 100%;
  display: flex;
  flex-direction: column;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15) !important;
  }
}

.vehicle-image {
  background: linear-gradient(to bottom, rgba(0, 0, 0, 0.02), rgba(0, 0, 0, 0.08));
}

.brand-logo {
  position: absolute;
  top: 12px;
  right: 12px;
  background: rgba(255, 255, 255, 0.95);
  border-radius: 50%;
  padding: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.badges {
  position: absolute;
  top: 12px;
  left: 12px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.certified-badge,
.special-offer-badge {
  font-weight: 600;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
}

.price-section {
  padding: 12px 0;
}

.specs-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
}

.spec-item {
  display: flex;
  align-items: center;
  color: rgba(0, 0, 0, 0.7);
  font-size: 0.875rem;
}

@media (max-width: 600px) {
  .specs-grid {
    grid-template-columns: 1fr;
    gap: 8px;
  }
}
</style>
