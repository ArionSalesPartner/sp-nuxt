<template>
  <v-footer class="app-footer" color="#000000">
    <v-container fluid>
      <!-- Main Footer Content -->
      <v-row class="footer-content py-8">
        <!-- About Peugeot Column -->
        <v-col cols="12" md="4">
          <h3 class="footer-title mb-4">About Peugeot</h3>
          <ul class="footer-links">
            <li><a href="/about">About us</a></li>
            <li><a href="/careers">Careers</a></li>
            <li><a href="/terms">Terms and Conditions</a></li>
            <li><a href="/privacy">Privacy Policy</a></li>
            <li><a href="/faq">FAQs</a></li>
          </ul>
        </v-col>

        <!-- Peugeot Offers Column -->
        <v-col cols="12" md="4">
          <h3 class="footer-title mb-4">Peugeot Offers</h3>
          <ul class="footer-links">
            <li><a href="/models/plug-in-hybrid">Plug-in Hybrid Models</a></li>
            <li><a href="/models/city">City Models</a></li>
            <li><a href="/models/suv">SUV Models</a></li>
            <li><a href="/models/hatchback">Hatchback Models</a></li>
            <li><a href="/models/sw">SW Models</a></li>
            <li><a href="/models/business">Business Models</a></li>
          </ul>
        </v-col>

        <!-- Newsletter Column -->
        <v-col cols="12" md="4">
          <h3 class="footer-title mb-4">Newsletter</h3>
          <p class="newsletter-text mb-4">
            Be the first to discover Peugeot's latest offers!
          </p>
          <v-text-field
            v-model="email"
            label="Email address"
            variant="outlined"
            density="comfortable"
            color="white"
            bg-color="rgba(255, 255, 255, 0.1)"
            class="newsletter-input mb-3"
            hide-details
          />
          <v-btn
            color="primary"
            block
            size="large"
            @click="handleSubmit"
          >
            Submit
          </v-btn>
        </v-col>
      </v-row>

      <v-divider class="border-opacity-25"></v-divider>

      <!-- Bottom Footer -->
      <v-row class="footer-bottom py-6 align-center">
        <v-col cols="12" md="4" class="d-flex justify-center justify-md-start">
          <img
            src="/svg/peugeot.svg"
            alt="Peugeot Logo"
            class="footer-logo"
          />
        </v-col>

        <v-col cols="12" md="4" class="text-center">
          <p class="copyright-text mb-0">
            © 2024 Peugeot Romania. All rights reserved
          </p>
        </v-col>

        <v-col cols="12" md="4" class="d-flex justify-center justify-md-end gap-3">
          <v-btn
            icon
            size="small"
            variant="text"
            href="https://facebook.com"
            target="_blank"
            class="social-icon"
          >
            <v-icon>mdi-facebook</v-icon>
          </v-btn>
          <v-btn
            icon
            size="small"
            variant="text"
            href="https://linkedin.com"
            target="_blank"
            class="social-icon"
          >
            <v-icon>mdi-linkedin</v-icon>
          </v-btn>
          <v-btn
            icon
            size="small"
            variant="text"
            href="https://twitter.com"
            target="_blank"
            class="social-icon"
          >
            <v-icon>mdi-twitter</v-icon>
          </v-btn>
          <v-btn
            icon
            size="small"
            variant="text"
            href="https://instagram.com"
            target="_blank"
            class="social-icon"
          >
            <v-icon>mdi-instagram</v-icon>
          </v-btn>
          <v-btn
            icon
            size="small"
            variant="text"
            href="https://youtube.com"
            target="_blank"
            class="social-icon"
          >
            <v-icon>mdi-youtube</v-icon>
          </v-btn>
        </v-col>
      </v-row>
    </v-container>
  </v-footer>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const email = ref('')

const handleSubmit = () => {
  if (email.value) {
    console.log('Newsletter subscription:', email.value)
    // Add your newsletter subscription logic here
    email.value = ''
  }
}
</script>

<style scoped lang="scss">
.app-footer {
  color: white;
  padding: 0;
}

.footer-content {
  max-width: 1400px;
  margin: 0 auto;
}

.footer-title {
  font-size: 1.25rem;
  font-weight: 600;
  color: white;
  margin-bottom: 1rem;
}

.footer-links {
  list-style: none;
  padding: 0;
  margin: 0;

  li {
    margin-bottom: 0.75rem;

    a {
      color: rgba(255, 255, 255, 0.7);
      text-decoration: none;
      font-size: 0.95rem;
      transition: color 0.2s ease;

      &:hover {
        color: white;
      }
    }
  }
}

.newsletter-text {
  color: rgba(255, 255, 255, 0.7);
  font-size: 0.95rem;
  line-height: 1.5;
}

.newsletter-input {
  :deep(.v-field) {
    border-radius: 4px;
  }

  :deep(.v-field__input) {
    color: white;
  }

  :deep(.v-label) {
    color: rgba(255, 255, 255, 0.7);
  }
}

.footer-bottom {
  max-width: 1400px;
  margin: 0 auto;
}

.footer-logo {
  height: 48px;
  width: auto;
}

.copyright-text {
  color: rgba(255, 255, 255, 0.6);
  font-size: 0.875rem;
}

.social-icon {
  color: rgba(255, 255, 255, 0.7);
  transition: color 0.2s ease, background-color 0.2s ease;

  &:hover {
    color: white;
    background-color: rgba(255, 255, 255, 0.1);
  }
}

.gap-3 {
  gap: 12px;
}

@media (max-width: 960px) {
  .footer-bottom {
    text-align: center;

    .v-col {
      margin-bottom: 1rem;

      &:last-child {
        margin-bottom: 0;
      }
    }
  }
}
</style>