<template>
    <v-container fluid class="hero-section pa-0">
        <div class="hero-background">
            <div class="hero-content">
                <v-container>
                <v-row>
                    <v-col cols="12" md="6" class="hero-text-section">
                    <h1 class="hero-title text-white mb-4">
                        Find Your Perfect Car<br> Today
                    </h1>
                    <h3 class="text-white hero-subtitle">Discover our extensive range of new and used vehicles from premium <br> brands  with unbeatable deals and expert service.</h3>
                    <div class="d-flex align-center ga-2">
                        <v-btn
                            size="large"
                            color="info"
                            class="hero-cta-btn"
                            min-width="200"
                        >
                            See offers
                        </v-btn>
                        <v-btn
                            size="large"
                            color="white"
                            variant="flat"
                            class="hero-cta-btn"
                            min-width="200"
                        >
                            View stock
                        </v-btn>
                    </div>
                    </v-col>
                </v-row>
                </v-container>
            </div>

            <!-- Search Section -->
            <div class="search-section">
                <v-container>
                <v-tabs
                    v-model="tab"
                    background-color="white"
                    class="search-tabs mb-4"
                >
                    <v-tab value="toate">All</v-tab>
                    <v-tab value="masini-noi">New Cars</v-tab>
                    <v-tab value="masini-rulate">Used Cars</v-tab>
                </v-tabs>

                <v-card class="search-card">
                    <v-card-text>
                    <v-row align="center">
                        <v-col cols="12" sm="6" md="2">
                        <v-select
                            v-model="selectedTip"
                            :items="tipOptions"
                            label="Vehicle Type"
                            variant="outlined"
                            density="compact"
                            hide-details
                        ></v-select>
                        </v-col>
                        <v-col cols="12" sm="6" md="3">
                        <v-select
                            v-model="selectedModel"
                            :items="modelOptions"
                            label="Model"
                            variant="outlined"
                            density="compact"
                            hide-details
                        ></v-select>
                        </v-col>
                        <v-col cols="12" sm="6" md="2">
                        <v-select
                            v-model="selectedAn"
                            :items="anOptions"
                            label="Year"
                            variant="outlined"
                            density="compact"
                            hide-details
                        ></v-select>
                        </v-col>
                        <v-col cols="12" sm="6" md="3">
                        <v-select
                            v-model="selectedPret"
                            :items="pretOptions"
                            label="Price"
                            variant="outlined"
                            density="compact"
                            hide-details
                        ></v-select>
                        </v-col>
                        <v-col cols="12" md="2">
                        <v-btn
                            color="primary"
                            variant="flat"
                            block
                            class="search-btn"
                        >
                            Search
                            <v-icon end>mdi-magnify</v-icon>
                        </v-btn>
                        </v-col>
                    </v-row>

                    <div class="offer-notice mt-4">
                        <v-icon small color="info" class="mr-2">mdi-information</v-icon>
                        <span>NEW: Don't miss the winter offers on the latest Peugeot models! Check the offers</span>
                    </div>
                    </v-card-text>
                </v-card>
                </v-container>
            </div>
        </div>
    </v-container>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const tab = ref('toate')
const selectedTip = ref('Tip')
const selectedModel = ref('Sedans50')
const selectedAn = ref('2024')
const selectedPret = ref('Select Price')

const tipOptions = ['Tip', 'SUV', 'Sedan', 'Hatchback', 'Electric']
const modelOptions = ['Sedans50', '208', '308', '3008', '5008', '508', '2008', 'e-208', 'e-2008']
const anOptions = ['2024', '2023', '2022', '2021', '2020']
const pretOptions = ['Select Price', 'Under 15,000€', '15,000€ - 25,000€', '25,000€ - 35,000€', 'Over 35,000€']
</script>

<style scoped lang="scss">
.hero-section {
  min-height: 100vh;
  position: relative;
  overflow: hidden;
}

.hero-background {
  position: absolute;
  top: -50px;
  left: 0;
  width: 100%;
  height: 100%;
  background-image: url('/images/hero.png');
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
}

.hero-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(
    180deg,
    rgba(0, 125, 186, 0.3) 0%,
    rgba(0, 125, 186, 0.1) 50%,
    rgba(0, 125, 186, 0.2) 100%
  );
  pointer-events: none;
}

.hero-content {
  position: relative;
  z-index: 2;
  padding-top: 180px;
  padding-bottom: 60px;
  min-height: 60vh;
}

.hero-text-section {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: flex-start;
}

.hero-title {
  font-size: clamp(2.5rem, 5vw, 4rem);
  font-weight: 600;
  line-height: 1.1;
  text-shadow: 2px 2px 8px rgba(0, 0, 0, 0.4);
  letter-spacing: -0.02em;
  margin-bottom: 2rem;
}

.hero-subtitle {
    font-size: 1.25rem;
    margin-bottom: 2rem;
    text-shadow: 1px 1px 6px rgba(0, 0, 0, 0.3);
}

.hero-cta-btn {
  font-size: 16px;
  font-weight: 500;
  padding: 12px 40px;
  text-transform: none;
}

.search-section {
  position: absolute;
  bottom: 50px;
  left: 0;
  right: 0;
  z-index: 3;
  padding-bottom: 2rem;
}

.search-tabs {
  border-radius: 8px 8px 0 0;
}

.search-tabs .v-tab {
  text-transform: none;
  font-weight: 500;

}
:deep(.v-tab) {
   color: #fff !important;
   margin-left: 5px;
   background-blend-mode: lighten;
}

.search-card {
  border-radius: 0 8px 8px 8px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
}

.search-btn {
  text-transform: none;
  font-weight: 500;
  height: 40px;
}

.offer-notice {
  display: flex;
  align-items: center;
  color: #1976d2;
  font-size: 14px;
}

@media (max-width: 960px) {
  .hero-content {
    padding-top: 120px;
    min-height: 50vh;
  }

  .hero-title {
    font-size: 2rem;
  }

  .search-section {
    position: relative;
    margin-top: 2rem;
  }
}

@media (max-width: 600px) {
  .hero-section {
    min-height: 100vh;
  }

  .hero-content {
    padding-top: 100px;
    min-height: 40vh;
  }

  .hero-title {
    font-size: 1.75rem;
  }

  .search-tabs {
    font-size: 12px;
  }
}

</style>