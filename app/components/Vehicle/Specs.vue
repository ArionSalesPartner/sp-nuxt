<script setup lang="ts">
import type { Vehicle } from '~/types/vehicle/vehicle'
import BookTestDrive from './BookTestDrive.vue';
import { mockVehicles } from '~/mock/mockVehiclesCards';

interface Props {
  vehicle: Vehicle
}

const props = defineProps<Props>()

const activeTab = ref('overview')

const scrollToSection = (sectionId: string) => {
  const element = document.getElementById(sectionId)
  if (element) {
    const offset = 100 // Account for sticky header
    const elementPosition = element.getBoundingClientRect().top + window.scrollY
    const offsetPosition = elementPosition - offset

    window.scrollTo({
      top: offsetPosition,
      behavior: 'smooth'
    })
  }
}

const handleScroll = () => {
  const sections = ['overview', 'specifications', 'features', 'financing', 'warranty', 'contact', 'request-offer', 'book-test-drive']
  const scrollPosition = window.scrollY + 150

  for (let i = sections.length - 1; i >= 0; i--) {
    const section = document.getElementById(sections[i]!)
    if (section && section.offsetTop <= scrollPosition) {
      activeTab.value = sections[i]!
      break
    }
  }
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<template>
  <div class="vehicle-specs">
    <div class="specs-tabs-sticky">
      <div class="specs-tabs">
        <button
          class="tab-button"
          :class="{ active: activeTab === 'overview' }"
          @click="scrollToSection('overview')"
        >
          Overview
        </button>
        <button
          class="tab-button"
          :class="{ active: activeTab === 'specifications' }"
          @click="scrollToSection('specifications')"
        >
          Specifications
        </button>
        <button
          class="tab-button"
          :class="{ active: activeTab === 'features' }"
          @click="scrollToSection('features')"
        >
          Features
        </button>
        <button
          class="tab-button"
          :class="{ active: activeTab === 'financing' }"
          @click="scrollToSection('financing')"
        >
          Financing
        </button>
        <button
          class="tab-button"
          :class="{ active: activeTab === 'warranty' }"
          @click="scrollToSection('warranty')"
        >
          Warranty & History
        </button>
        <button
          class="tab-button"
          :class="{ active: activeTab === 'contact' }"
          @click="scrollToSection('contact')"
        >
          Location & Contact
        </button>
        <button
          class="tab-button"
          :class="{ active: activeTab === 'request-offer' }"
          @click="scrollToSection('request-offer')"
        >
          Request offer
        </button>
        <button
          class="tab-button"
          :class="{ active: activeTab === 'book-test-drive' }"
          @click="scrollToSection('book-test-drive')"
        >
          Book Test Drive
        </button>
      </div>
    </div>

    <div class="specs-content">
      <!-- Overview Section -->
      <section id="overview" class="content-section">
        <div class="overview-section">
          <h2 class="section-title">Overview</h2>
          <p class="vehicle-description">
            This stunning {{ vehicle.year }} {{ vehicle.brand }} {{ vehicle.model }} {{ vehicle.trim }} combines luxury, performance, and efficiency in a sleek {{ vehicle.overview.body_type }} package. With its {{ vehicle.fuelType }} powertrain delivering {{ vehicle.power }} horsepower and {{ vehicle.drivetrain }} capability, it offers an exceptional driving experience while maintaining excellent fuel economy.
          </p>

          <div class="specs-grid">
            <div class="spec-item">
              <span class="spec-label">Body Type</span>
              <span class="spec-value">{{ vehicle.overview.body_type }}</span>
            </div>
            <div class="spec-item">
              <span class="spec-label">Doors</span>
              <span class="spec-value">{{ vehicle.overview.doors }}</span>
            </div>
            <div class="spec-item">
              <span class="spec-label">Exterior Color</span>
              <span class="spec-value">{{ vehicle.overview.exterior_color }}</span>
            </div>
            <div class="spec-item">
              <span class="spec-label">Interior Trim</span>
              <span class="spec-value">{{ vehicle.overview.interior_trim }}</span>
            </div>
            <div class="spec-item">
              <span class="spec-label">Seats</span>
              <span class="spec-value">{{ vehicle.overview.seats }}</span>
            </div>
            <div class="spec-item">
              <span class="spec-label">CO₂ Emissions</span>
              <span class="spec-value">{{ vehicle.overview.co_2 }}</span>
            </div>
            <div class="spec-item">
              <span class="spec-label">Ownership</span>
              <span class="spec-value">{{ vehicle.overview.ownership }} Owner</span>
            </div>
            <div class="spec-item">
              <span class="spec-label">Service Book</span>
              <span class="spec-value">{{ vehicle.overview.service_book }}</span>
            </div>
          </div>
        </div>
      </section>

      <!-- Specifications Section -->
      <section id="specifications" class="content-section">
        <div class="specifications-section">
          <h2 class="section-title">Technical Specifications</h2>

          <!-- Engine -->
          <div class="spec-category">
            <h3 class="category-title">Engine</h3>
            <div class="specs-grid">
              <div class="spec-item">
                <span class="spec-label">Engine Type</span>
                <span class="spec-value">{{ vehicle.engine.engine_type }}</span>
              </div>
              <div class="spec-item">
                <span class="spec-label">Displacement</span>
                <span class="spec-value">{{ vehicle.engine.displacement }}</span>
              </div>
              <div class="spec-item">
                <span class="spec-label">Power</span>
                <span class="spec-value">{{ vehicle.engine.power }}</span>
              </div>
              <div class="spec-item">
                <span class="spec-label">Torque</span>
                <span class="spec-value">{{ vehicle.engine.torque }}</span>
              </div>
              <div class="spec-item">
                <span class="spec-label">Acceleration (0-100 km/h)</span>
                <span class="spec-value">{{ vehicle.engine.acceleration }}</span>
              </div>
              <div class="spec-item">
                <span class="spec-label">Top Speed</span>
                <span class="spec-value">{{ vehicle.engine.top_speed }}</span>
              </div>
            </div>
          </div>

          <!-- Transmission -->
          <div class="spec-category">
            <h3 class="category-title">Transmission</h3>
            <div class="specs-grid">
              <div class="spec-item">
                <span class="spec-label">Transmission Type</span>
                <span class="spec-value">{{ vehicle.transmissionDetails.transmission_type }}</span>
              </div>
              <div class="spec-item">
                <span class="spec-label">Gears</span>
                <span class="spec-value">{{ vehicle.transmissionDetails.gears }}</span>
              </div>
              <div class="spec-item">
                <span class="spec-label">Drivetrain</span>
                <span class="spec-value">{{ vehicle.transmissionDetails.driveTrain }}</span>
              </div>
            </div>
          </div>

          <!-- Dimensions & Capacity -->
          <div class="spec-category">
            <h3 class="category-title">Dimensions & Capacity</h3>
            <div class="specs-grid">
              <div class="spec-item">
                <span class="spec-label">Length</span>
                <span class="spec-value">{{ vehicle.dimensions_capacity.length }}</span>
              </div>
              <div class="spec-item">
                <span class="spec-label">Width</span>
                <span class="spec-value">{{ vehicle.dimensions_capacity.width }}</span>
              </div>
              <div class="spec-item">
                <span class="spec-label">Height</span>
                <span class="spec-value">{{ vehicle.dimensions_capacity.height }}</span>
              </div>
              <div class="spec-item">
                <span class="spec-label">Wheelbase</span>
                <span class="spec-value">{{ vehicle.dimensions_capacity.wheelbase }}</span>
              </div>
              <div class="spec-item">
                <span class="spec-label">Trunk Capacity</span>
                <span class="spec-value">{{ vehicle.dimensions_capacity.trunk_capacity }}</span>
              </div>
              <div class="spec-item">
                <span class="spec-label">Fuel Tank</span>
                <span class="spec-value">{{ vehicle.dimensions_capacity.fuel_tank }}</span>
              </div>
            </div>
          </div>

          <!-- Efficiency -->
          <div class="spec-category">
            <h3 class="category-title">Efficiency</h3>
            <div class="specs-grid">
              <div class="spec-item">
                <span class="spec-label">WLTP Combined</span>
                <span class="spec-value">{{ vehicle.efficency.wtlp_combined }}</span>
              </div>
              <div class="spec-item">
                <span class="spec-label">Electric Range</span>
                <span class="spec-value">{{ vehicle.efficency.electric_range }}</span>
              </div>
              <div class="spec-item">
                <span class="spec-label">CO₂ Emissions</span>
                <span class="spec-value">{{ vehicle.efficency.co_2_emissions }}</span>
              </div>
              <div class="spec-item">
                <span class="spec-label">Energy Consumption</span>
                <span class="spec-value">{{ vehicle.efficency.energy_consumption }}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Features Section -->
      <section id="features" class="content-section">
        <div class="features-section">
          <h2 class="section-title">Features</h2>

          <div class="feature-category">
            <h3 class="category-title">Premium Features</h3>
            <ul class="feature-list">
              <li v-for="(feature, index) in vehicle.premum_features" :key="index">
                {{ feature }}
              </li>
            </ul>
          </div>

          <div class="feature-category">
            <h3 class="category-title">Comfort & Safety</h3>
            <ul class="feature-list">
              <li v-for="(feature, index) in vehicle.comfort_safety" :key="index">
                {{ feature }}
              </li>
            </ul>
          </div>
        </div>
      </section>

      <!-- Financing Section -->
      <section id="financing" class="content-section">
        <div class="financing-section">
          <VehicleFinancing  />
        </div>
      </section>

      <!-- Warranty & History Section -->
      <section id="warranty" class="content-section">
        <div class="warranty-section">
          <h2 class="section-title">Warranty & History</h2>
          <div class="specs-grid">
            <div class="spec-item">
              <span class="spec-label">VIN</span>
              <span class="spec-value">{{ vehicle.vin }}</span>
            </div>
            <div class="spec-item">
              <span class="spec-label">Stock Code</span>
              <span class="spec-value">{{ vehicle.stockCode }}</span>
            </div>
            <div class="spec-item">
              <span class="spec-label">Ownership</span>
              <span class="spec-value">{{ vehicle.overview.ownership }} Owner</span>
            </div>
            <div class="spec-item">
              <span class="spec-label">Service Book</span>
              <span class="spec-value">{{ vehicle.overview.service_book }}</span>
            </div>
            <div class="spec-item" v-if="vehicle.certified">
              <span class="spec-label">Certified</span>
              <span class="spec-value">Yes</span>
            </div>
          </div>
        </div>
      </section>

      <!-- Location & Contact Section -->
      <section id="contact" class="content-section">
        <div class="contact-section">
         <h2 class="section-title">Location & Contact</h2>
            <VehicleLocation />
        </div>
      </section>

      <!-- Request offer Section -->
      <section id="request-offer" class="content-section">
        <div class="request-offer-section">
         <h2 class="section-title">Request offer</h2>
            <VehicleRequestOffer />
        </div>
      </section>

      <!-- Book Test Drive Section -->
      <section id="book-test-drive" class="content-section">
        <div class="book-section">
         <h2 class="section-title">Book Test Drive</h2>
            <BookTestDrive />
        </div>
      </section>

      <!-- You may like section -->
      <section id="you-may-like" class="content-section">
        <div class="you-may-like-section">
         <h2 class="section-title">You May Also Like</h2>
            <VehicleYouMayLike :vehicles="mockVehicles" />
        </div>
      </section>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.vehicle-specs {
    display: flex;
    flex-direction: column;
     width: 100%;
}

.specs-tabs-sticky {
  position: -webkit-sticky !important;
  position: sticky !important;
  top: 62px !important;
  z-index: 1000 !important;
  background: white;
  border-bottom: 1px solid #e0e0e0;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  margin: 0;
}

.specs-tabs {
  display: flex;
  gap: 0;
  overflow-x: auto;
  scrollbar-width: none;

  &::-webkit-scrollbar {
    display: none;
  }
}

.tab-button {
  padding: 1rem 1.5rem;
  background: transparent;
  border: none;
  border-bottom: 3px solid transparent;
  color: #6b6b6b;
  font-size: 0.95rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  white-space: nowrap;
  flex-shrink: 0;

  &:hover {
    color: #0078d4;
    background: rgba(0, 120, 212, 0.05);
  }

  &.active {
    color: #0078d4;
    border-bottom-color: #0078d4;
    font-weight: 600;
  }
}

.specs-content {
  padding: 0;

}

.content-section {
  width: 100%;  
  padding: 3rem 1rem;
  scroll-margin-top: 80px;
background: linear-gradient(135deg, #f5f5f5 0%, #ffffff 100%);

  &:not(:last-child) {
    border-bottom: 1px solid #e0e0e0;
  }
}

.section-title {
  font-size: 1.75rem;
  font-weight: 600;
  color: #1a1a1a;
  margin-bottom: 1rem;
}

.vehicle-description {
  font-size: 1rem;
  line-height: 1.6;
  color: #4a4a4a;
  margin-bottom: 2rem;
}

.specs-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
  background: #f8f9fa;
  padding: 1.5rem;
  border-radius: 8px;
}

.spec-item {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.spec-label {
  font-size: 0.875rem;
  color: #6b6b6b;
  font-weight: 500;
}

.spec-value {
  font-size: 1rem;
  color: #1a1a1a;
  font-weight: 600;
}

.spec-category {
  margin-bottom: 2.5rem;

  &:last-child {
    margin-bottom: 0;
  }
}

.category-title {
  font-size: 1.25rem;
  font-weight: 600;
  color: #1a1a1a;
  margin-bottom: 1rem;
  padding-bottom: 0.5rem;
  border-bottom: 2px solid #0078d4;
}

.feature-category {
  margin-bottom: 2rem;

  &:last-child {
    margin-bottom: 0;
  }
}

.feature-list {
  list-style: none;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 0.75rem;

  li {
    padding: 0.75rem 1rem;
    background: #f8f9fa;
    border-radius: 6px;
    position: relative;
    padding-left: 2rem;
    color: #4a4a4a;

    &:before {
      content: '✓';
      position: absolute;
      left: 0.75rem;
      color: #0078d4;
      font-weight: bold;
    }
  }
}

.placeholder-text {
  font-size: 1rem;
  color: #6b6b6b;
  padding: 2rem;
  background: #f8f9fa;
  border-radius: 8px;
  text-align: center;
}

@media (max-width: 768px) {
  .specs-grid {
    grid-template-columns: 1fr;
  }

  .feature-list {
    grid-template-columns: 1fr;
  }
}
</style>