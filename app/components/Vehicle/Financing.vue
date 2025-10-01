<script setup lang="ts">
const vehiclePrice = ref(42500)
const downPayment = ref(10000)
const loanTerm = ref(48)
const interestRate = ref(4.9)

const loanTermOptions = [24, 36, 48, 60, 72, 84]

const loanAmount = computed(() => vehiclePrice.value - downPayment.value)
const monthlyRate = computed(() => interestRate.value / 100 / 12)
const monthlyPayment = computed(() => {
  const P = loanAmount.value
  const r = monthlyRate.value
  const n = loanTerm.value

  if (r === 0) return P / n

  return (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1)
})
const totalInterest = computed(() => monthlyPayment.value * loanTerm.value - loanAmount.value)
const totalCost = computed(() => vehiclePrice.value + totalInterest.value)
const monthlyInterest = computed(() => totalInterest.value / loanTerm.value)

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('en-EU', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(value)
}

const downPaymentPercentage = computed(() => (downPayment.value / vehiclePrice.value) * 100)
const interestRatePercentage = computed(() => (interestRate.value / 15) * 100)
</script>

<template>
  <v-card class="financing-card" elevation="10" rounded="xl">
    <!-- Header Section -->
    <v-card-title class="header-section">
      <div>
        <h1 class="header-title">Car Financing Calculator</h1>
        <p class="header-subtitle">Calculate your monthly payments and see a full breakdown of your loan</p>
      </div>
    </v-card-title>

    <v-card-text>
      <!-- Input Section -->
      <v-row class="mb-4">
        <!-- Vehicle Price -->
        <v-col cols="12" md="6">
          <v-card class="input-group" elevation="0">
            <v-card-text>
              <div class="input-label">
                <span>Vehicle Price</span>
                <v-tooltip text="Total price of the vehicle before down payment">
                  <template v-slot:activator="{ props }">
                    <v-icon v-bind="props" size="small" class="info-icon">mdi-help-circle</v-icon>
                  </template>
                </v-tooltip>
              </div>
              <v-text-field
                v-model.number="vehiclePrice"
                type="number"
                prefix="€"
                variant="outlined"
                density="comfortable"
                hide-details
                class="custom-text-field"
              />
            </v-card-text>
          </v-card>
        </v-col>

        <!-- Down Payment -->
        <v-col cols="12" md="6">
          <v-card class="input-group" elevation="0">
            <v-card-text>
              <div class="input-label">
                <span>Down Payment</span>
                <v-tooltip text="Initial payment made when purchasing the vehicle">
                  <template v-slot:activator="{ props }">
                    <v-icon v-bind="props" size="small" class="info-icon">mdi-help-circle</v-icon>
                  </template>
                </v-tooltip>
              </div>
              <v-text-field
                v-model.number="downPayment"
                type="number"
                prefix="€"
                variant="outlined"
                density="comfortable"
                hide-details
                class="custom-text-field mb-4"
              />
              <v-slider
                v-model="downPayment"
                :min="0"
                :max="vehiclePrice"
                :step="500"
                color="primary"
                track-color="grey-lighten-3"
                hide-details
              />
            </v-card-text>
          </v-card>
        </v-col>
      </v-row>

      <v-row class="mb-4">
        <!-- Loan Term -->
        <v-col cols="12" md="6">
          <v-card class="input-group" elevation="0">
            <v-card-text>
              <div class="input-label">
                <span>Loan Term</span>
                <v-tooltip text="Duration of the loan in months">
                  <template v-slot:activator="{ props }">
                    <v-icon v-bind="props" size="small" class="info-icon">mdi-help-circle</v-icon>
                  </template>
                </v-tooltip>
              </div>
              <v-chip-group
                v-model="loanTerm"
                mandatory
                selected-class="term-chip-active"
                class="loan-term-chips"
              >
                <v-chip
                  v-for="term in loanTermOptions"
                  :key="term"
                  :value="term"
                  class="term-chip"
                  variant="outlined"
                >
                  {{ term }}
                </v-chip>
              </v-chip-group>
            </v-card-text>
          </v-card>
        </v-col>

        <!-- Interest Rate -->
        <v-col cols="12" md="6">
          <v-card class="input-group" elevation="0">
            <v-card-text>
              <div class="input-label">
                <span>Interest Rate (APR)</span>
                <v-tooltip text="Annual Percentage Rate charged by the lender">
                  <template v-slot:activator="{ props }">
                    <v-icon v-bind="props" size="small" class="info-icon">mdi-help-circle</v-icon>
                  </template>
                </v-tooltip>
              </div>
              <v-text-field
                v-model.number="interestRate"
                type="number"
                suffix="%"
                variant="outlined"
                density="comfortable"
                hide-details
                class="custom-text-field mb-4"
                step="0.1"
              />
              <v-slider
                v-model="interestRate"
                :min="0"
                :max="15"
                :step="0.1"
                color="primary"
                track-color="grey-lighten-3"
                hide-details
              />
            </v-card-text>
          </v-card>
        </v-col>
      </v-row>

      <!-- Results Section -->
      <v-card class="results-section" elevation="0" rounded="lg">
        <v-card-text>
          <div class="result-label">Estimated Monthly Payment</div>
          <div class="result-amount">€{{ formatCurrency(monthlyPayment) }}</div>

          <v-row class="breakdown-grid">
            <v-col cols="6" sm="3">
              <v-card class="breakdown-item" elevation="0">
                <v-card-text>
                  <div class="breakdown-label">Loan Amount</div>
                  <div class="breakdown-value">€{{ formatCurrency(loanAmount) }}</div>
                </v-card-text>
              </v-card>
            </v-col>
            <v-col cols="6" sm="3">
              <v-card class="breakdown-item" elevation="0">
                <v-card-text>
                  <div class="breakdown-label">Total Interest</div>
                  <div class="breakdown-value">€{{ formatCurrency(totalInterest) }}</div>
                </v-card-text>
              </v-card>
            </v-col>
            <v-col cols="6" sm="3">
              <v-card class="breakdown-item" elevation="0">
                <v-card-text>
                  <div class="breakdown-label">Total Cost</div>
                  <div class="breakdown-value">€{{ formatCurrency(totalCost) }}</div>
                </v-card-text>
              </v-card>
            </v-col>
            <v-col cols="6" sm="3">
              <v-card class="breakdown-item" elevation="0">
                <v-card-text>
                  <div class="breakdown-label">Monthly Interest</div>
                  <div class="breakdown-value">€{{ formatCurrency(monthlyInterest) }}</div>
                </v-card-text>
              </v-card>
            </v-col>
          </v-row>

          <v-divider class="my-6" color="white" opacity="0.2" />

          <div class="d-flex align-center justify-center w-100">
            <v-btn
                size="large"
                class="action-button"
                rounded="lg"
                prepend-icon="mdi-account-tie"
            >
                Talk to Finance Advisor
            </v-btn>
          </div>
        </v-card-text>
      </v-card>
    </v-card-text>
  </v-card>
</template>

<style scoped lang="scss">
.financing-card {
  background: white;
}

.header-section {
  margin-bottom: 0;
  padding: 32px 24px 16px;
}

.header-title {
  font-size: 32px;
  font-weight: 700;
  color: #1a1a1a;
  margin-bottom: 8px;
}

.header-subtitle {
  font-size: 16px;
  color: #666;
  font-weight: 400;
}

.input-group {
  background: #f8f9fb;
  border-radius: 16px;
  transition: all 0.3s ease;

  &:hover {
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
  }
}

.input-label {
  font-size: 14px;
  font-weight: 600;
  color: #333;
  margin-bottom: 12px;
  display: flex;
  align-items: center;
  gap: 8px;
}

.info-icon {
  color: #999;
  cursor: help;
}

.custom-text-field {
  :deep(.v-field) {
    background: white;
    border-radius: 12px;
    font-size: 18px;
    font-weight: 500;
  }

  :deep(.v-field__input) {
    font-size: 18px;
    font-weight: 500;
  }
}

.loan-term-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.term-chip {
  font-weight: 500;

  &.term-chip-active {
    background: linear-gradient(to right, #004481, #0098c6);
    color: white !important;
    border-color: transparent !important;
  }
}

.results-section {
  background: linear-gradient(to right, #004481, #0098c6);
  color: white;
  margin-top: 16px;
}

.result-label {
  font-size: 14px;
  font-weight: 500;
  opacity: 0.9;
  margin-bottom: 8px;
}

.result-amount {
  font-size: 48px;
  font-weight: 700;
  margin-bottom: 24px;
}

.breakdown-grid {
  margin-bottom: 0;
}

.breakdown-item {
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(10px);
  color: white;

  :deep(.v-card-text) {
    padding: 12px;
  }
}

.breakdown-label {
  font-size: 12px;
  opacity: 0.9;
  margin-bottom: 4px;
}

.breakdown-value {
  font-size: 20px;
  font-weight: 600;
}

.action-button {
  background: white !important;
  color: #667eea !important;
  font-weight: 600;
  transition: all 0.3s ease;
  max-width: 300px;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.2);
  }
}

@media (max-width: 768px) {
  .header-title {
    font-size: 24px;
  }

  .result-amount {
    font-size: 36px;
  }
}
</style>