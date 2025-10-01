<!-- Vue Component with Vuetify -->
<template>
    <div class="contact-section">
      
      <v-container>
        <v-row>
          <!-- Map Column -->
          <v-col cols="12" md="6">
            <v-img
              :src="`/images/maps.png`"
              alt="Dealership Location"
              height="300px"
              class="rounded-lg elevation-2"
              
              
            />
          </v-col>
          
          <!-- Contact Info Column -->
          <v-col cols="12" md="6">
            <div class="contact-info">
              <h3 class="mb-4">Get in Touch</h3>
              
              <!-- Address -->
              <v-card class="mb-3" variant="tonal">
                <v-card-text>
                  <div class="d-flex align-start">
                    <v-icon color="primary" class="mr-3">mdi-map-marker</v-icon>
                    <div>
                      <strong>Visit Our Showroom</strong>
                      <p class="mb-0">
                        Premier Auto Gallery<br>
                        1234 Luxury Drive<br>
                        Beverly Hills, CA 90210<br>
                        United States
                      </p>
                    </div>
                  </div>
                </v-card-text>
              </v-card>
              
              <!-- Phone -->
              <v-card class="mb-3" variant="tonal">
                <v-card-text>
                  <div class="d-flex align-center">
                    <v-icon color="primary" class="mr-3">mdi-phone</v-icon>
                    <div>
                      <strong>Call Us</strong>
                      <p class="mb-0">
                        Sales: <a href="tel:+13105551234">(310) 555-1234</a><br>
                        Service: <a href="tel:+13105555678">(310) 555-5678</a>
                      </p>
                    </div>
                  </div>
                </v-card-text>
              </v-card>
              
              <!-- Email -->
              <v-card class="mb-3" variant="tonal">
                <v-card-text>
                  <div class="d-flex align-center">
                    <v-icon color="primary" class="mr-3">mdi-email</v-icon>
                    <div>
                      <strong>Email Us</strong>
                      <p class="mb-0">
                        <a href="mailto:info@premierauto.com">info@premierauto.com</a><br>
                        <a href="mailto:sales@premierauto.com">sales@premierauto.com</a>
                      </p>
                    </div>
                  </div>
                </v-card-text>
              </v-card>
              
              <!-- Business Hours -->
              <v-card variant="tonal">
                <v-card-text>
                  <div class="d-flex align-start">
                    <v-icon color="primary" class="mr-3">mdi-clock-outline</v-icon>
                    <div>
                      <strong>Business Hours</strong>
                      <p class="mb-0">
                        Monday - Friday: 9:00 AM - 8:00 PM<br>
                        Saturday: 10:00 AM - 6:00 PM<br>
                        Sunday: 11:00 AM - 5:00 PM
                      </p>
                    </div>
                  </div>
                </v-card-text>
              </v-card>
              
              <!-- Social Media -->
              <div class="social-links mt-4">
                <v-btn icon="mdi-facebook" color="primary" variant="text"></v-btn>
                <v-btn icon="mdi-twitter" color="primary" variant="text"></v-btn>
                <v-btn icon="mdi-instagram" color="primary" variant="text"></v-btn>
                <v-btn icon="mdi-linkedin" color="primary" variant="text"></v-btn>
                <v-btn icon="mdi-youtube" color="primary" variant="text"></v-btn>
              </div>
            </div>
          </v-col>
        </v-row>
        
        <!-- Additional Info Row -->
        <v-row class="mt-6">
          <v-col cols="12">
            <v-alert type="info" variant="tonal">
              <v-icon>mdi-car-info</v-icon>
              <strong>Special Services Available:</strong> Test drives by appointment, Vehicle home delivery, Virtual showroom tours, Trade-in evaluations
            </v-alert>
          </v-col>
        </v-row>
      </v-container>
    </div>
</template>

<script setup>
// If you need to add any reactive data or methods
</script>

<style scoped>
.content-section {
  padding: 60px 0;
  background: linear-gradient(135deg, #f5f5f5 0%, #ffffff 100%);
}

.section-title {
  text-align: center;
  font-size: 2.5rem;
  font-weight: 600;
  margin-bottom: 40px;
  color: #2c3e50;
  position: relative;
}

.section-title::after {
  content: '';
  display: block;
  width: 80px;
  height: 4px;
  background: linear-gradient(90deg, #1976d2, #42a5f5);
  margin: 20px auto;
  border-radius: 2px;
}

.contact-info h3 {
  color: #2c3e50;
  font-size: 1.5rem;
  font-weight: 500;
}

.contact-info p {
  color: #666;
  line-height: 1.6;
}

.contact-info a {
  color: #1976d2;
  text-decoration: none;
  transition: color 0.3s;
}

.contact-info a:hover {
  color: #1565c0;
  text-decoration: underline;
}

.social-links {
  display: flex;
  gap: 8px;
  justify-content: center;
  padding-top: 10px;
  border-top: 1px solid #e0e0e0;
}

/* Responsive adjustments */
@media (max-width: 960px) {
  .section-title {
    font-size: 2rem;
  }
  
  .contact-info {
    margin-top: 30px;
  }
}
</style>

<!-- Alternative version with more compact layout -->
<!-- If you prefer a more compact version without cards: -->
