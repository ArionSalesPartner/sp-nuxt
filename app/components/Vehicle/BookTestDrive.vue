<script setup lang="ts">
const step = ref(1)
const duration = ref('1 hour')
const selectedDate = ref(null)
const selectedTime = ref('')
const firstName = ref('')
const lastName = ref('')
const email = ref('')
const isSubmitting = ref(false)
const bookingSuccess = ref(false)

const currentMonth = ref(new Date())

const durationOptions = ['30 mins', '1 hour']

const availableTimes = [
  '11:15 am',
  '11:30 am',
  '11:45 am',
  '12:00 pm',
  '12:15 pm',
  '12:30 pm',
  '01:00 pm',
  '01:30 pm',
  '02:00 pm',
  '02:30 pm',
  '03:00 pm',
  '03:30 pm'
]

const formattedSelectedDate = computed(() => {
  if (!selectedDate.value) return ''
  const date = new Date(selectedDate.value)
  return date.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
})

const formattedSelectedTime = computed(() => {
  return selectedTime.value
})

const canProceedToStep2 = computed(() => {
  return selectedDate.value && selectedTime.value
})

const canSubmit = computed(() => {
  return firstName.value && lastName.value && email.value
})

const goToStep2 = () => {
  if (canProceedToStep2.value) {
    step.value = 2
  }
}

const goBack = () => {
  step.value = 1
}

const editTime = () => {
  step.value = 1
}

const submitBooking = async () => {
  if (!canSubmit.value) return

  isSubmitting.value = true

  // Simulate API call
  await new Promise(resolve => setTimeout(resolve, 1500))

  bookingSuccess.value = true
  isSubmitting.value = false

  // Reset form after success
  setTimeout(() => {
    step.value = 1
    duration.value = '1 hour'
    selectedDate.value = null
    selectedTime.value = ''
    firstName.value = ''
    lastName.value = ''
    email.value = ''
    bookingSuccess.value = false
  }, 3000)
}
</script>

<template>
  <div class="book-test-drive">
    <v-card class="booking-card" elevation="4" rounded="xl">
      <!-- Stepper Header -->
      <v-card-title class="stepper-header">
        <div class="stepper-wrapper">
          <div class="step-item" :class="{ active: step === 1, completed: step > 1 }">
            <div class="step-circle">
              <v-icon v-if="step > 1" color="white">mdi-check</v-icon>
              <span v-else>1</span>
            </div>
            <span class="step-label">CHOOSE TIME</span>
          </div>
          <div class="step-line" :class="{ active: step > 1 }"></div>
          <div class="step-item" :class="{ active: step === 2 }">
            <div class="step-circle">
              <span>2</span>
            </div>
            <span class="step-label">YOUR INFO</span>
          </div>
        </div>
      </v-card-title>

      <v-card-text class="booking-content">
        <!-- Step 1: Choose Time -->
        <div v-if="step === 1" class="step-content">
          <v-row>
            <!-- Calendar Section -->
            <v-col cols="12" md="6">
              <div class="calendar-section">
                <div class="advisor-card">
                    <v-icon>mdi-calendar</v-icon>
                  <h3 class="advisor-name">Book Test Drive</h3>
                </div>

                <v-date-picker
                  v-model="selectedDate"
                  :min="new Date().toISOString().split('T')[0]"
                  color="primary"
                  show-adjacent-months
                  class="custom-date-picker"
                  elevation="0"
                />
              </div>
            </v-col>

            <!-- Time Selection Section -->
            <v-col cols="12" md="6">
              <div class="time-section">
                <!-- Duration Selection -->
                <div class="duration-select mb-6">
                  <h3 class="section-title">How long do you need?</h3>
                  <v-btn-toggle
                    v-model="duration"
                    mandatory
                    color="primary"
                    class="duration-toggle"
                  >
                    <v-btn
                      v-for="option in durationOptions"
                      :key="option"
                      :value="option"
                      variant="outlined"
                    >
                      {{ option }}
                    </v-btn>
                  </v-btn-toggle>
                </div>

                <!-- Time Slots -->
                <div class="time-slots">
                  <h3 class="section-title">What time works best?</h3>
                  <p class="date-info" v-if="selectedDate">
                    Showing times for {{ formattedSelectedDate }}
                  </p>
                  <p class="date-info" v-else>
                    Please select a date first
                  </p>

                  <div class="time-list">
                    <v-btn
                      v-for="time in availableTimes"
                      :key="time"
                      :variant="selectedTime === time ? 'elevated' : 'outlined'"
                      :color="selectedTime === time ? 'primary' : 'default'"
                      @click="selectedTime = time"
                      class="time-slot-btn"
                      :disabled="!selectedDate"
                    >
                      {{ time }}
                    </v-btn>
                  </div>
                </div>

                <!-- Next Button -->
                <v-btn
                  color="primary"
                  size="large"
                  block
                  class="mt-6"
                  :disabled="!canProceedToStep2"
                  @click="goToStep2"
                >
                  Next
                </v-btn>
              </div>
            </v-col>
          </v-row>
        </div>

        <!-- Step 2: Your Info -->
        <div v-if="step === 2" class="step-content">
          <div class="info-section">
            <h2 class="info-title">Your information</h2>

            <!-- Selected Time Info -->
            <v-card class="selected-time-card mb-6" variant="tonal">
              <v-card-text>
                <div class="d-flex justify-space-between align-center">
                  <div>
                    <div class="selected-datetime">
                      {{ formattedSelectedDate }} {{ formattedSelectedTime }}
                    </div>
                    <div class="meeting-location">
                      <v-icon size="small" class="mr-1">mdi-car</v-icon>
                       Test Drive 
                    </div>
                  </div>
                  <v-btn
                    variant="text"
                    color="primary"
                    size="small"
                    @click="editTime"
                  >
                    Edit
                  </v-btn>
                </div>
              </v-card-text>
            </v-card>

            <!-- Form -->
            <v-form @submit.prevent="submitBooking">
              <v-row>
                <v-col cols="12" md="6">
                  <label class="form-label">First name *</label>
                  <v-text-field
                    v-model="firstName"
                    variant="outlined"
                    density="comfortable"
                    placeholder="Enter your first name"
                    required
                    hide-details
                  />
                </v-col>

                <v-col cols="12" md="6">
                  <label class="form-label">Last name *</label>
                  <v-text-field
                    v-model="lastName"
                    variant="outlined"
                    density="comfortable"
                    placeholder="Enter your last name"
                    required
                    hide-details
                  />
                </v-col>

                <v-col cols="12">
                  <label class="form-label">Your email address *</label>
                  <v-text-field
                    v-model="email"
                    type="email"
                    variant="outlined"
                    density="comfortable"
                    placeholder="Enter your email address"
                    required
                    hide-details
                  />
                </v-col>
              </v-row>

              <!-- Action Buttons -->
              <v-row class="mt-6">
                <v-col cols="6">
                  <v-btn
                    variant="outlined"
                    size="large"
                    @click="goBack"
                    prepend-icon="mdi-chevron-left"
                  >
                    Back
                  </v-btn>
                </v-col>
                <v-col cols="6" class="text-right">
                  <v-btn
                    type="submit"
                    color="primary"
                    size="large"
                    :disabled="!canSubmit || isSubmitting"
                    :loading="isSubmitting"
                  >
                    Confirm
                  </v-btn>
                </v-col>
              </v-row>
            </v-form>
          </div>
        </div>
      </v-card-text>
    </v-card>

    <!-- Success Snackbar -->
    <v-snackbar
      v-model="bookingSuccess"
      color="success"
      location="top"
      :timeout="3000"
    >
      <v-icon left>mdi-check-circle</v-icon>
      Your test drive has been booked successfully!
    </v-snackbar>
  </div>
</template>

<style scoped lang="scss">
.book-test-drive {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
}

.booking-card {
  background: white;
}

.stepper-header {
  padding: 2rem;
  border-bottom: 1px solid #e0e0e0;
  background: #f8f9fa;
}

.stepper-wrapper {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  max-width: 600px;
  margin: 0 auto;
}

.step-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;

  &.active .step-circle {
    background: #ff5722;
    border-color: #ff5722;
  }

  &.completed .step-circle {
    background: #ff5722;
    border-color: #ff5722;
  }
}

.step-circle {
  width: 50px;
  height: 50px;
  border-radius: 50%;
  border: 3px solid #d0d0d0;
  background: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  font-size: 1.1rem;
  color: white;
  transition: all 0.3s ease;
}

.step-label {
  font-size: 0.875rem;
  font-weight: 600;
  color: #1a1a1a;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.step-line {
  flex: 1;
  height: 3px;
  background: #d0d0d0;
  margin: 0 1rem;
  margin-bottom: 1.5rem;
  transition: all 0.3s ease;

  &.active {
    background: #ff5722;
  }
}

.logo-section {
  text-align: center;
  padding: 2rem;
  border-bottom: 1px solid #e0e0e0;
}

.company-name {
  font-size: 2rem;
  font-weight: 800;
  color: #1a1a1a;
  margin-bottom: 0.25rem;
}

.company-tagline {
  font-size: 0.875rem;
  color: #666;
  margin: 0;
}

.booking-content {
  padding: 2rem;
}

.step-content {
  width: 100%;
}

.calendar-section {
  background: linear-gradient(to right, #004481, #0098c6);
  border-radius: 12px;
  padding: 2rem;
  color: white;
}

.advisor-card {
  text-align: center;
  margin-bottom: 2rem;
}

.advisor-name {
  color: white;
  font-size: 1.25rem;
  font-weight: 500;
  margin: 0;
}

.custom-date-picker {
    width: 100%;
//   background: transparent !important;

  :deep(.v-date-picker-header) {
    // color: white;
  }

  :deep(.v-btn) {
    // color: white;
  }

  :deep(.v-date-picker-month__day) {
    // color: white;
  }
}

.time-section {
  padding: 1rem;
}

.section-title {
  font-size: 1.1rem;
  font-weight: 600;
  color: #1a1a1a;
  margin-bottom: 1rem;
}

.duration-toggle {
  width: 100%;

  .v-btn {
    flex: 1;
  }
}

.date-info {
  font-size: 0.875rem;
  color: #666;
  margin-bottom: 1rem;
}

.time-list {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  max-height: 400px;
  overflow-y: auto;
}

.time-slot-btn {
  width: 100%;
  justify-content: center;
  text-transform: none;
  font-size: 1rem;
}

.info-section {
  max-width: 800px;
  margin: 0 auto;
}

.info-title {
  font-size: 1.75rem;
  font-weight: 600;
  color: #1a1a1a;
  margin-bottom: 1.5rem;
}

.selected-time-card {
  border-left: 4px solid #1976d2;
}

.selected-datetime {
  font-size: 1rem;
  font-weight: 600;
  color: #1a1a1a;
  margin-bottom: 0.25rem;
}

.meeting-location {
  font-size: 0.875rem;
  color: #666;
  display: flex;
  align-items: center;
}

.form-label {
  display: block;
  font-size: 0.875rem;
  font-weight: 600;
  color: #1a1a1a;
  margin-bottom: 0.5rem;
}

@media (max-width: 960px) {
  .booking-content {
    padding: 1rem;
  }

  .calendar-section {
    margin-bottom: 2rem;
  }

  .step-label {
    font-size: 0.75rem;
  }

  .company-name {
    font-size: 1.5rem;
  }
}
</style>