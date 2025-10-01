<template>
    <v-container>
        <VehicleDetails :vehicle="vehicle" />
        <VehicleSpecs :vehicle="vehicle" />
    </v-container>
</template>

<script setup lang="ts">
import { mockVehicles } from '~/mock/mockVehiclesCards';
const route = useRoute()

const id = Number(route.params.id) 

const vehicle = mockVehicles.find((v) => v.id === id)

</script>
