```vue
<template>
    <nav class="header-navbar" height="64" flat>
        <div class="navbar-container">
            <!-- Left: SalesPartner Logo -->
            <div class="sales-partner" @click="$router.push('/')">
                <img
                    src="/svg/sp_logo_no_text.svg"
                    alt="SalesPartner"
                    class="sp-logo"
                />
                <h4 class="sp-text">SalesPartner WebKit</h4>
            </div>

            <!-- Center: Navigation and Peugeot Logo -->
            <div class="center-content">
                <div class="nav-links-left">
                    <NuxtLink
                        to="/new-cars"
                        class="nav-link"
                    >
                        New Cars
                    </NuxtLink>
                    <NuxtLink
                        to="/used-cars"
                        class="nav-link"
                    >
                        Used Cars
                    </NuxtLink>
                    <NuxtLink
                        to="/services"
                        class="nav-link"
                    >
                        Service & Parts
                    </NuxtLink>
                    <NuxtLink
                        to="/special-deals"
                        class="nav-link"
                    >
                        Special Deals
                    </NuxtLink>
                </div>

                <img
                    src="/svg/peugeot.svg"
                    alt="Peugeot"
                    class="logo"
                    @click="$router.push('/')"
                />

                <div class="nav-links-right">
                    <NuxtLink
                        to="/the-company"
                        class="nav-link"
                    >
                        The Company
                    </NuxtLink>
                    <NuxtLink
                        to="/contact"
                        class="nav-link"
                    >
                        Contact
                    </NuxtLink>
                    <NuxtLink
                        to="/locations"
                        class="nav-link"
                    >
                        Locations
                    </NuxtLink>
                    <NuxtLink
                        to="/whatsapp"
                        class="nav-link"
                    >
                        WhatsApp
                    </NuxtLink>
                </div>
            </div>

            <!-- Right: Empty space for balance -->
            <div class="right-spacer"></div>
        </div>
    </nav>
</template>

<style scoped lang="scss">
.header-navbar {
    position: fixed;
    width: 100%;
    padding: 0 20px;
    background: linear-gradient(90deg, #1976d2, #42a5f5);
    box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    z-index: 1000;
}

.navbar-container {
    display: flex;
    align-items: center;
    justify-content: space-between;
    height: 64px;
    max-width: 1400px;
}

.sales-partner {
    display: flex;
    align-items: center;
    gap: 10px;
    flex: 0 0 auto;
    color: white;
    cursor: pointer;
}

.sp-logo {
    height: 40px;
    width: auto;
}

.sp-text {
    margin: 0;
    font-weight: 500;
    white-space: nowrap;
}

.center-content {
    display: flex;
    align-items: center;
    gap: 30px;
    position: absolute;
    left: 50%;
    transform: translateX(-50%);
}

.nav-links-left,
.nav-links-right {
    display: flex;
    align-items: center;
    gap: 20px;
}

.nav-link {
    text-decoration: none;
    color: white;
    font-weight: 00;
    white-space: nowrap;
    transition: color 0.3s;
}

.nav-link:hover {
    color: black;
}

.logo {
    height: 45px;
    width: auto;
    cursor: pointer;

}

.right-spacer {
    flex: 0 0 auto;
    width: 200px; /* Adjust this to balance the layout */
}

/* Responsive adjustments */
@media (max-width: 1200px) {
    .navbar-container {
        padding: 0 15px;
    }
    
    .center-content {
        gap: 20px;
    }
    
    .nav-links-left,
    .nav-links-right {
        gap: 15px;
    }
}

@media (max-width: 992px) {
    /* You might want to add hamburger menu logic here for mobile */
    .nav-link {
        font-size: 14px;
    }
}
</style>
```