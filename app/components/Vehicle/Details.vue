<template>
    <v-container fluid  class="pa-0">
      <!-- Header Section -->
      <div class="details-header">
        <h1 class="vehicle-title">{{ vehicle.brand }} {{ vehicle.trim }}</h1>
        <div class="vehicle-meta text-grey-darken-1">
          <span>VIN: {{ vehicle.vin }}</span>
          <v-divider vertical class="mx-3"></v-divider>
          <span>Stock code: {{ vehicle.stockCode }}</span>
        </div>

        <!-- Quick Info Badges -->
        <div class="info-badges mt-4">
          <v-chip
            v-if="vehicle.fuelType"
            color="primary"
            size="default"
            class="badge mr-2"
          >
            {{ vehicle.fuelType }}
          </v-chip>
          <v-chip
            v-if="vehicle.power"
            color="grey-darken-2"
            size="default"
            class="badge mr-2"
          >
            {{ vehicle.power }} HP
          </v-chip>
          <v-chip
            v-if="vehicle.transmission"
            color="grey-darken-2"
            size="default"
            class="badge mr-2"
          >
            {{ vehicle.transmission }}
          </v-chip>
          <v-chip
            v-if="vehicle.drivetrain"
            color="grey-darken-2"
            size="default"
            class="badge mr-2"
          >
            {{ vehicle.drivetrain }}
          </v-chip>
          <v-chip
            v-if="vehicle.certified"
            color="success"
            class="badge"
          
          >
            <v-icon start size="small">mdi-check-decagram</v-icon>
            Certified
          </v-chip>
          <v-chip
            v-if="vehicle.hasSpecialOffer"
            color="error"
            class="badge"
          
          >
            Special Offer
          </v-chip>
        </div>
      </div>

      <!-- Main Content -->
      <v-row class="mt-6">
        <!-- Left Column: Images -->
        <v-col cols="12" lg="8">
          <!-- Main Image Carousel -->
          <v-card elevation="2" rounded="lg" class="mb-4">
            <v-carousel
              v-model="currentImage"
              height="510"
              show-arrows="hover"
              hide-delimiter-background
              class="vehicle-carousel"
            >
              <v-carousel-item
                v-for="(image, index) in vehicle.images"
                :key="index"
                :src="image"
              ></v-carousel-item>
            </v-carousel>
          </v-card>

          <!-- Thumbnail Gallery -->
          <div class="thumbnail-gallery">
            <v-card
              v-for="(image, index) in vehicle.images"
              :key="index"
              :class="['thumbnail-item', { active: currentImage === index }]"
              elevation="2"
              @click="currentImage = index"
            >
              <v-img
                :src="image"
                height="80"
                cover
              ></v-img>
            </v-card>
          </div>
        </v-col>

        <!-- Right Column: Pricing & Actions -->
        <v-col cols="12" lg="4">
          <v-card elevation="2" rounded="lg" class="pricing-card sticky-card">
            <v-card-text class="pa-6">
              <!-- Price -->
              <div class="price-wrapper">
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
                <!-- Additional Actions -->
                <div class="additional-actions">
                    <v-btn
                    variant="text"
                    color="primary"
                    prepend-icon="mdi-file-pdf-box"
                    size="small"
                    @click="handleDownloadPDF"
                    >
                    Download PDF
                    </v-btn>
                    <v-btn
                    variant="text"
                    color="primary"
                    prepend-icon="mdi-share-variant"
                    size="small"
                    @click="handleShare"
                    >
                    Share
                    </v-btn>
                </div>
              </div>
                    <v-divider class="my-4"></v-divider>


              <v-divider class="my-4"></v-divider>

              <!-- Quick Specs Grid -->
              <div class="quick-specs mb-4">
                <div class="spec-row">
                  <div class="spec-item">
                    <v-icon size="small" color="primary">mdi-calendar</v-icon>
                    <div class="spec-content">
                      <div class="spec-label">Model Year</div>
                      <div class="spec-value">{{ vehicle.year }}</div>
                    </div>
                  </div>
                  <div class="spec-item">
                    <v-icon size="small" color="primary">mdi-speedometer</v-icon>
                    <div class="spec-content">
                      <div class="spec-label">Mileage</div>
                      <div class="spec-value">{{ vehicle.mileage.toLocaleString() }} km</div>
                    </div>
                  </div>
                </div>

                <div class="spec-row mt-3">
                  <div class="spec-item">
                    <v-icon size="small" color="primary">mdi-car-shift-pattern</v-icon>
                    <div class="spec-content">
                      <div class="spec-label">Transmission</div>
                      <div class="spec-value">{{ vehicle.transmission }}</div>
                    </div>
                  </div>
                  <div class="spec-item">
                    <v-icon size="small" color="primary">mdi-ev-station</v-icon>
                    <div class="spec-content">
                      <div class="spec-label">Fuel</div>
                      <div class="spec-value">{{ vehicle.fuelType }}</div>
                    </div>
                  </div>
                </div>

                <div v-if="vehicle.drivetrain" class="spec-row mt-3">
                    <div class="spec-item full-width">
                        <v-icon size="small" color="primary">mdi-car</v-icon>
                        <div class="spec-content">
                        <div class="spec-label">Drivetrain</div>
                        <div class="spec-value">{{ vehicle.drivetrain }}</div>
                        </div>
                    </div>
                    <div class="spec-item full-width">
                    <v-icon size="small" color="primary">mdi-engine</v-icon>
                    <div class="spec-content">
                        <div class="spec-label">Engine Capacity</div>
                        <div class="spec-value">{{ vehicle.engine_capacity }}</div>
                    </div>
                    </div>
                </div>
              </div>


              <v-divider class="my-4"></v-divider>

              <!-- Action Buttons -->
              <div class="action-buttons">
                <v-btn
                  color="primary"
                  size="large"
                  block
                  class="mb-3"
                  prepend-icon="mdi-email-outline"
                  @click="handleRequestOffer"
                >
                  Request Offer
                </v-btn>

                <v-row dense>
                  <v-col cols="6">
                    <v-btn
                      color="primary"
                      variant="outlined"
                      size="large"
                      block
                      prepend-icon="mdi-calendar-clock"
                      @click="handleBookTestDrive"
                    >
                      Reserve online
                    </v-btn>
                  </v-col>
                  <v-col cols="6">
                    <v-btn
                      color="success"
                      variant="outlined"
                      size="large"
                      block
                      prepend-icon="mdi-whatsapp"
                      @click="handleWhatsApp"
                    >
                      WhatsApp
                    </v-btn>
                  </v-col>
                </v-row>
              </div>

        
            </v-card-text>
          </v-card>
        </v-col>
      </v-row>
    </v-container>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import type { Vehicle } from '~/types/vehicle/vehicle';



interface Props {
  vehicle: Vehicle
}

const props = defineProps<Props>()

const currentImage = ref(0)

const emit = defineEmits<{
  requestOffer: []
  bookTestDrive: []
  whatsapp: []
  reserveOnline: []
  downloadPDF: []
  share: []
}>()

const handleRequestOffer = () => emit('requestOffer')
const handleBookTestDrive = () => emit('bookTestDrive')
const handleWhatsApp = () => emit('whatsapp')
const handleReserveOnline = () => emit('reserveOnline')
const handleDownloadPDF = () => emit('downloadPDF')
const handleShare = () => emit('share')
</script>

<style scoped lang="scss">

.details-header {
  .vehicle-title {
    font-size: 2.5rem;
    font-weight: 700;
    margin-bottom: 0.5rem;
    color: #1a1a1a;
  }

  .vehicle-meta {
    font-size: 0.95rem;
    display: flex;
    flex-direction: column;
  }

  .info-badges {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;

      .badge {
          font-weight: 600;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
      }

  }
}

.vehicle-carousel {
  border-radius: 8px;
  overflow: hidden;

  :deep(.v-carousel__controls) {
    background: linear-gradient(to top, rgba(0, 0, 0, 0.3), transparent);
  }
}

.thumbnail-gallery {
  display: flex;
  gap: 12px;
  overflow-x: auto;
  padding-bottom: 8px;

  .thumbnail-item {
    min-width: 100px;
    width: 100px;
    cursor: pointer;
    border: 3px solid transparent;
    transition: all 0.2s ease;

    &:hover {
      border-color: rgba(var(--v-theme-primary), 0.5);
    }

    &.active {
      border-color: rgb(var(--v-theme-primary));
    }
  }
}
 .price-wrapper {
     display: flex;
     justify-content: space-between;
     width: 100%;
     gap: 1rem;
 }


.pricing-card {
  .price-section {
    .current-price {
      font-size: 2.5rem;
      font-weight: 700;
      color: rgb(var(--v-theme-primary));
    }

    .original-price {
      font-size: 1.1rem;
      text-decoration: line-through;
      color: #999;
      display: flex;
    align-items: center;
    }

    .price-note {
      font-size: 0.875rem;
    }
  }

  .quick-specs {
    .spec-row {
      display: flex;
      gap: 16px;
    }

    .spec-item {
      display: flex;
      align-items: flex-start;
      gap: 10px;
      flex: 1;

      &.full-width {
        flex: 1 1 100%;
      }

      .spec-content {
        flex: 1;

        .spec-label {
          font-size: 0.75rem;
          color: #666;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          margin-bottom: 2px;
        }

        .spec-value {
          font-size: 0.95rem;
          font-weight: 600;
          color: #1a1a1a;
        }
      }
    }
  }

  .action-buttons {
    :deep(.v-btn) {
      text-transform: none;
      font-weight: 600;
      letter-spacing: 0.3px;
    }
  }

  .additional-actions {
    display: flex;
    margin-top: 1rem;
    flex-wrap: wrap;

    :deep(.v-btn) {
      text-transform: none;
      font-size: 0.85rem;
    }
  }
}

.sticky-card {
  position: sticky;
  top: 20px;
}

@media (max-width: 1280px) {
  .sticky-card {
    position: relative;
    top: 0;
  }
}

@media (max-width: 960px) {
  .details-header {
    .vehicle-title {
      font-size: 1.75rem;
    }

    .vehicle-meta {
      flex-direction: column;
      align-items: flex-start;
      gap: 4px;

      .v-divider {
        display: none;
      }
    }
  }

  .price-wrapper {
      display: flex;
      justify-content: space-between;
      width: 100%;
      gap: 1rem;

      .pricing-card {
          .price-section {
              .current-price {
                  font-size: 2rem;
              }
          }
      }
  }

  .additional-actions {
    flex-direction: column;
    gap: 8px;

    .v-divider {
      display: none;
    }

    :deep(.v-btn) {
      width: 100%;
      justify-content: flex-start;
    }
  }
}

@media (max-width: 600px) {
  .vehicle-carousel {
    height: 300px !important;
  }

  .action-buttons {
    :deep(.v-row) {
      .v-col {
        flex: 1 1 100%;
        max-width: 100%;
      }
    }
  }
}
</style>