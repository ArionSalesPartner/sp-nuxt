<script setup lang="ts">
const fullName = ref('')
const email = ref('')
const phoneNumber = ref('')
const message = ref('')
const agreeToPrivacy = ref(false)

const isSubmitting = ref(false)
const submitSuccess = ref(false)

const isFormValid = computed(() => {
  return fullName.value && email.value && phoneNumber.value && agreeToPrivacy.value
})

const submitRequest = async () => {
  if (!isFormValid.value) return

  isSubmitting.value = true

  // Simulate API call
  await new Promise(resolve => setTimeout(resolve, 1500))

  submitSuccess.value = true
  isSubmitting.value = false

  // Reset form after success
  setTimeout(() => {
    fullName.value = ''
    email.value = ''
    phoneNumber.value = ''
    message.value = ''
    agreeToPrivacy.value = false
    submitSuccess.value = false
  }, 3000)
}
</script>

<template>
  <div class="request-offer-section">
    <v-card class="request-form-card" elevation="2" rounded="lg">
      <v-card-text class="pa-8">
        <v-form @submit.prevent="submitRequest">
          <v-row>
            <!-- Full Name -->
            <v-col cols="12" md="6">
              <label class="form-label">Full Name *</label>
              <v-text-field
                v-model="fullName"
                variant="outlined"
                density="comfortable"
                placeholder="Enter your full name"
                :rules="[v => !!v || 'Full name is required']"
                required
                hide-details="auto"
              />
            </v-col>

            <!-- Email Address -->
            <v-col cols="12" md="6">
              <label class="form-label">Email Address *</label>
              <v-text-field
                v-model="email"
                type="email"
                variant="outlined"
                density="comfortable"
                placeholder="Enter your email address"
                :rules="[
                  v => !!v || 'Email is required',
                  v => /.+@.+\..+/.test(v) || 'Email must be valid'
                ]"
                required
                hide-details="auto"
              />
            </v-col>

            <!-- Phone Number -->
            <v-col cols="12" md="6">
              <label class="form-label">Phone Number *</label>
              <v-text-field
                v-model="phoneNumber"
                type="tel"
                variant="outlined"
                density="comfortable"
                placeholder="Enter your phone number"
                :rules="[v => !!v || 'Phone number is required']"
                required
                hide-details="auto"
              />
            </v-col>

            <!-- Message -->
            <v-col cols="12" md="6">
              <label class="form-label">Message</label>
              <v-textarea
                v-model="message"
                variant="outlined"
                density="comfortable"
                placeholder="Tell us about your requirements or ask any questions..."
                rows="4"
                hide-details
              />
            </v-col>
          </v-row>

          <!-- Privacy Policy Checkbox -->
          <v-row class="mt-2">
            <v-col cols="12">
              <v-checkbox
                v-model="agreeToPrivacy"
                hide-details
                class="privacy-checkbox"
              >
                <template v-slot:label>
                  <span class="privacy-text">
                    I agree to the processing of my personal data according to the
                    <a href="#" class="privacy-link">Privacy Policy</a> and consent to be contacted regarding this inquiry.
                  </span>
                </template>
              </v-checkbox>
            </v-col>
          </v-row>

          <!-- Submit Button -->
          <v-row class="mt-4">
            <v-col cols="12">
              <v-btn
                type="submit"
                color="primary"
                size="large"
                :disabled="!isFormValid || isSubmitting"
                :loading="isSubmitting"
                class="submit-btn"
              >
                Submit Request
              </v-btn>
            </v-col>
          </v-row>

          <!-- GDPR Notice -->
          <v-row class="mt-4">
            <v-col cols="12">
              <v-alert
                type="info"
                variant="tonal"
                density="compact"
                class="gdpr-notice"
              >
                Your data is protected according to GDPR regulations. We will only use your information to respond to your inquiry.
              </v-alert>
            </v-col>
          </v-row>

          <!-- Success Message -->
          <v-snackbar
            v-model="submitSuccess"
            color="success"
            location="top"
            :timeout="3000"
          >
            <v-icon left>mdi-check-circle</v-icon>
            Your request has been submitted successfully!
          </v-snackbar>
        </v-form>
      </v-card-text>
    </v-card>
  </div>
</template>

<style scoped lang="scss">
.request-offer-section {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
}

.section-title {
  font-size: 2rem;
  font-weight: 600;
  color: #1a1a1a;
  margin-bottom: 2rem;
}

.request-form-card {
  background: white;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
}

.form-label {
  display: block;
  font-size: 0.875rem;
  font-weight: 600;
  color: #1a1a1a;
  margin-bottom: 0.5rem;
}

.privacy-checkbox {
  :deep(.v-label) {
    opacity: 1;
  }
}

.privacy-text {
  font-size: 0.875rem;
  color: #333;
  line-height: 1.5;
}

.privacy-link {
  color: #1976d2;
  text-decoration: none;
  font-weight: 500;

  &:hover {
    text-decoration: underline;
  }
}

.submit-btn {
  min-width: 180px;
  font-weight: 600;
  text-transform: none;
  letter-spacing: 0.5px;
}

.gdpr-notice {
  font-size: 0.875rem;

  :deep(.v-alert__content) {
    color: #666;
  }
}

@media (max-width: 960px) {
  .section-title {
    font-size: 1.5rem;
  }

  .request-form-card {
    :deep(.v-card-text) {
      padding: 1.5rem !important;
    }
  }
}
</style>