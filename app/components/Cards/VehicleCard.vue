<template>
  <v-card class="vehicle-card" elevation="2" rounded="lg">
    <v-row no-gutters class="vehicle-card__content">
      <!-- Vehicle Image Section -->
      <v-col cols="12" md="4">
        <div class="vehicle-card__image-wrapper">
          <v-img
            :src="vehicle.image"
            :alt="vehicle.model"
            height="280"
            cover
            class="vehicle-card__image"
          />

          <!-- Top badges overlay -->
          <div class="vehicle-card__overlay-badges">
            <v-chip
              v-if="vehicle.hasSpecialOffer"
              color="primary"
              size="small"
              class="font-weight-medium"
            >
              Autumn deal
            </v-chip>
            <v-chip
              v-if="vehicle.imageCount"
              color="grey-darken-4"
              size="small"
              prepend-icon="mdi-camera"
              class="font-weight-medium"
            >
              {{ vehicle.imageCount }}
            </v-chip>
            <v-chip
              color="primary"
              size="small"
              variant="flat"
              class="font-weight-medium"
            >
              {{ vehicle.year }}
            </v-chip>
          </div>
        </div>
      </v-col>

      <!-- Vehicle Info Section -->
      <v-col cols="12" md="8">
        <div class="vehicle-card__info">
         <div class="d-flex flex-column img-section">
              <img
                :src="'/svg/peugeot.svg'"
                alt="Peugeot"
                width="40"
                height="40"
              />
              <div class="mt-2">
                <h3 class="text-h6 font-weight-bold mb-0">
                  {{ vehicle.trim }}
                </h3>
              </div>
            </div>
          <div class="vehicle-card__top-section">
            <!-- Left: Logo and Title -->
         

               <!-- Specs Grid -->
          <div class="vehicle-card__specs-grid">
            <div class="spec-item">
              <v-icon size="24" color="grey-darken-1">mdi-gas-station</v-icon>
              <div class="spec-content">
                <div class="spec-label">Fuel type</div>
                <div class="spec-value">{{ vehicle.fuelType }}</div>
              </div>
            </div>

            <div class="spec-item">
              <v-icon size="24" color="grey-darken-1">mdi-car-shift-pattern</v-icon>
              <div class="spec-content">
                <div class="spec-label">Transmission</div>
                <div class="spec-value">{{ vehicle.transmission }}</div>
              </div>
            </div>

            <div class="spec-item">
              <v-icon size="24" color="grey-darken-1">mdi-engine</v-icon>
              <div class="spec-content">
                <div class="spec-label">Engine Capacity</div>
                <div class="spec-value">{{ vehicle.engine_capacity }}</div>
              </div>
            </div>

            <div class="spec-item">
              <v-icon size="24" color="grey-darken-1">mdi-horseshoe</v-icon>
              <div class="spec-content">
                <div class="spec-label">Power</div>
                <div class="spec-value">{{ vehicle.power }} HP</div>
              </div>
            </div>

            <div class="spec-item">
              <v-icon size="24" color="grey-darken-1">mdi-speedometer</v-icon>
              <div class="spec-content">
                <div class="spec-label">Mileage (km)</div>
                <div class="spec-value">{{ vehicle.mileage.toLocaleString() }} km</div>
              </div>
            </div>

            <div class="spec-item">
              <v-icon size="24" color="grey-darken-1">mdi-calendar</v-icon>
              <div class="spec-content">
                <div class="spec-label">Model year</div>
                <div class="spec-value">{{ vehicle.year }}</div>
              </div>
            </div>
          </div>

            <!-- Right: Pricing and Button -->
            <div class="vehicle-card__pricing">
              <div class="text-caption text-grey-darken-1 mb-1">Monthly rate</div>
              <div class="text-h6 font-weight-bold mb-3">396 EUR</div>

            <div class="price-section mb-4">
                <div class="d-flex align-center mb-2">
                <v-icon color="primary" class="mr-2" :class="{'text-error': vehicle.hasSpecialOffer}">mdi-currency-eur</v-icon>
                <span class="current-price" :class="{'text-error': vehicle.hasSpecialOffer}">{{ vehicle.price.toLocaleString() }}</span>
                </div>
                <div v-if="vehicle.originalPrice" class="original-price mb-2">
                {{ vehicle.originalPrice.toLocaleString() }}
                </div>
                <div class="price-note text-grey-darken-1">
                Price (VAT included) deductible
                </div>
            </div>

              <!-- <div class="d-flex align-center  text-h5 font-weight-bold primary--text mb-1">
                <v-icon size="small" class="mr-1">mdi-currency-eur</v-icon>
                <span>{{ vehicle.price.toLocaleString() }}</span>
              </div>
              <div class="text-caption text-grey-darken-1 mb-3">VAT included</div> -->

              <v-btn
                color="primary"
                variant="outlined"
                append-icon="mdi-arrow-right"
                block
                class="view-details-btn"
                :to="`/vehicles/${vehicle.id}`"
              >
                View details
              </v-btn>
            </div>
          </div>

       
        </div>
      </v-col>
    </v-row>
  </v-card>
</template>

<script setup lang="ts">
import type { Vehicle } from '~/types/vehicle/vehicle';


interface Props {
  vehicle: Vehicle
}

defineProps<Props>()
</script>

<style scoped lang="scss">
.vehicle-card {
  transition: transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out;
  overflow: hidden;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 12px 32px rgba(0, 0, 0, 0.12) !important;
  }

  &__content {
    height: 100%;
  }

  &__image-wrapper {
    position: relative;
    overflow: hidden;
    height: 100%;
    background: linear-gradient(to bottom right, #f8f9fa, #e9ecef);
  }

  &__image {
    transition: transform 0.3s ease-in-out;

    .vehicle-card:hover & {
      transform: scale(1.05);
    }
  }

  &__overlay-badges {
    position: absolute;
    top: 12px;
    left: 12px;
    display: flex;
    gap: 8px;
    z-index: 2;
  }

  &__info {
    padding: 20px 24px;
    height: 100%;
    display: flex;
    flex-direction: row;
    gap: 20px;

        .img-section {
            width: 200px;
        }
  }

  &__top-section {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    width: 100%;
    gap: 20px;
  }

  &__pricing {
    text-align: right;
    min-width: 200px;
  }

  &__specs-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 20px;
    height: 80%;
  }
}

.spec-item {
  display: flex;
  align-items: center;
  gap: 12px;
}

.spec-content {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.spec-label {
  font-size: 0.75rem;
  color: rgba(0, 0, 0, 0.6);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.spec-value {
  font-size: 0.875rem;
  font-weight: 600;
  color: rgb(var(--v-theme-primary));
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.primary--text {
  color: rgb(var(--v-theme-primary)) !important;
}

.price-section {
    .current-price {
        font-size: 2rem;
        font-weight: 700;
        color: rgb(var(--v-theme-primary));
    }

    .original-price {
        font-size: 1.1rem;
        text-decoration: line-through;
        color: #999;
    }

    .price-note {
        font-size: 0.875rem;
    }
}

.view-details-btn {
  text-transform: none;
  font-weight: 500;
  letter-spacing: 0.5px;

  &:hover {
    background-color: rgba(var(--v-theme-primary), 0.08);
  }
}

/* Responsive adjustments */
@media (max-width: 960px) {
  .vehicle-card {
    &__image-wrapper {
      height: 240px;
    }

    &__top-section {
      flex-direction: column;
      gap: 16px;
    }

    &__pricing {
      text-align: left;
      width: 100%;
    }

    &__specs-grid {
      grid-template-columns: repeat(2, 1fr);
      gap: 16px;
    }
  }
}

@media (max-width: 600px) {
  .vehicle-card {
    &__info {
      padding: 16px;
    }

    &__specs-grid {
      grid-template-columns: 1fr;
      gap: 12px;
    }
  }
}
</style>