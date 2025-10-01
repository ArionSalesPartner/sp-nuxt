<template>
  <v-card class="vehicle-card" elevation="2" rounded="lg">
    <div class="vehicle-card__content">
      <!-- Left side: Image -->
      <div class="vehicle-card__image-wrapper">
        <v-img
          :src="vehicle.image"
          :alt="vehicle.model"
          height="100%"
          cover
          class="vehicle-card__image"
        >
          <!-- Badges overlay -->
          <div class="vehicle-card__badges">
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
              color="grey-darken-3"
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
        </v-img>
      </div>

      <!-- Middle: Main Info -->
      <v-card-text class="vehicle-card__main pa-4">
        <!-- Vehicle Type -->
        <div class="text-caption text-blue-darken-1 mb-1">
          {{ vehicle.type }}
        </div>

        <!-- Model and Trim -->
        <div class="d-flex align-center mb-2">
          <v-img
            src="/svg/peugeot.svg"
            alt="Peugeot"
            max-width="32"
            max-height="32"
            contain
            class="mr-2"
          />
          <h3 class="text-h6 font-weight-bold">
            {{ vehicle.trim }}
          </h3>
        </div>

        <!-- Vehicle specs -->
        <div class="d-flex align-center text-body-2 text-grey-darken-1 mb-3 flex-wrap">
          <div class="d-flex align-center mr-3 mb-1">
            <v-icon size="small" class="mr-1">mdi-speedometer</v-icon>
            {{ vehicle.mileage.toLocaleString() }} km
          </div>
          <div class="d-flex align-center mr-3 mb-1">
            <v-icon size="small" class="mr-1">mdi-ev-station</v-icon>
            {{ vehicle.fuelType }}
          </div>
          <div class="d-flex align-center mb-1">
            <v-icon size="small" class="mr-1">mdi-car-shift-pattern</v-icon>
            {{ vehicle.transmission }}
          </div>
        </div>

        <!-- Price -->
        <div class="mb-3">
          <div class="d-flex align-center text-h5 font-weight-bold primary--text mb-1">
            <v-icon left size="x-small">mdi-currency-eur</v-icon>
            <span>{{ vehicle.price.toLocaleString() }}</span>
          </div>
          <div class="text-caption text-grey-darken-1">
            VAT included
          </div>
        </div>

        <!-- CTA Button -->

        <v-btn
          color="primary"
          variant="outlined"
          append-icon="mdi-arrow-right"
          class="view-details-btn"
          :to="`/vehicles/${vehicle.id}`"
        >
          View details
        </v-btn>
      </v-card-text>

      <!-- Right side: Specifications -->
      <div class="vehicle-card__specs">
        <div class="specs-container">
          <div class="specs-list">
            <div 
              v-for="(spec, index) in vehicle.specifications" 
              :key="index"
              class="spec-item"
            >
              <div class="spec-label text-caption text-grey-darken-1">
                {{ spec.label }}
              </div>
              <div class="spec-value text-body-2 font-weight-medium">
                {{ spec.value }}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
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
  height: 280px;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15) !important;
  }

  &__content {
    display: flex;
    height: 100%;
  }

  &__image-wrapper {
    position: relative;
    overflow: hidden;
    width: 450px;
    flex-shrink: 0;
  }

  &__image {
    transition: transform 0.3s ease-in-out;
    height: 100%;

    .vehicle-card:hover & {
      transform: scale(1.05);
    }
  }

  &__badges {
    position: absolute;
    top: 12px;
    left: 12px;
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    z-index: 1;
  }

  &__main {
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    min-width: 280px;
  }

  &__specs {
    width: 240px;
    background: linear-gradient(to bottom, #fafafa, #f5f5f5);
    border-left: 1px solid rgba(0, 0, 0, 0.08);
    padding: 20px;
    display: flex;
    align-items: center;
    flex-shrink: 0;
  }
}

.specs-container {
  width: 100%;
}

.specs-list {
  display: flex;
  flex-direction: column;
//   gap: 12px;
}

.spec-item {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding-bottom: 8px;
  border-bottom: 1px solid rgba(0, 0, 0, 0.06);

  &:last-child {
    border-bottom: none;
    padding-bottom: 0;
  }
}

.spec-label {
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.spec-value {
  color: #1a1a1a;
}

.primary--text {
  color: rgb(var(--v-theme-primary)) !important;
}

.view-details-btn {
    text-transform: none;
    font-weight: 500;
    border-width: 2px !important;
    max-width: 200px;
    
    &:hover {
        background-color: rgba(var(--v-theme-primary), 0.1) !important;
    }
}

/* Responsive adjustments */
@media (max-width: 1200px) {
  .vehicle-card {
    &__specs {
      width: 200px;
      padding: 16px;
    }
  }
}

@media (max-width: 960px) {
  .vehicle-card {
    height: auto;
    
    &__content {
      flex-direction: column;
    }

    &__image-wrapper {
      width: 100%;
      height: 200px;
    }

    &__specs {
      width: 100%;
      border-left: none;
      border-top: 1px solid rgba(0, 0, 0, 0.08);
    }
  }

  .specs-list {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 16px;
  }

  .spec-item {
    border-bottom: none;
    padding-bottom: 0;
  }
}

@media (max-width: 600px) {
  .specs-list {
    grid-template-columns: 1fr;
  }
}
</style>