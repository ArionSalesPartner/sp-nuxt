<template>
     <AppHeader />
        <NuxtPage style="padding-top: 62px !important;"/> 
    <AppFooter />
</template>

<style scoped lang="scss">
.page-enter-active,
.page-leave-active {
    transition: all 0.4s;
}

.page-enter-from,
.page-leave-to {
    opacity: 0;
    filter: blur(1rem);
}
</style>