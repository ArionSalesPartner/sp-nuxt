<template>
    <v-container fluid class="mx-auto">
        <h1 class="title">Discover autumn deals</h1>
        <p class="subtitle">Explore our exclusive offers on a wide range of vehicles this autumn. Meticulously inspected cars, well-maintained and in optimal working condition.</p>
        <v-row>
            <v-col cols="2">
                <HomepageContentFilters />
            </v-col>
            <v-col cols="10">
                <CardsVehicleCard class="mb-2" v-for="vehicle in mockVehicles" :key="vehicle.id" :vehicle="vehicle"/>
            </v-col>
        </v-row>
    </v-container>
</template>

<script setup lang="ts">
import { mockVehicles } from '~/mock/mockVehiclesCards';
</script>

<style scoped lang="scss">
.title {
    font-size: 30px;
    font-weight: 500;
    line-height: 100%;
}

.subtitle {
    font-size: 14px;
    font-weight: 400;
    line-height: 140%;
    color: #666666;
    margin-bottom: 24px;
}
</style>