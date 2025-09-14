<template>
  <div id="app">
   
    <nav class="main-nav">
      <div class="nav-container">
        <NuxtLink to="/" class="nav-brand">
          <h2>📦 Items Manager</h2>
        </NuxtLink>
        
        <div class="nav-links">
          <NuxtLink to="/" class="nav-link" active-class="active">
            📋 View Items
          </NuxtLink>
          <NuxtLink to="/add" class="nav-link" active-class="active">
            ➕ Add Item
          </NuxtLink>
        </div>
      </div>
    </nav>

  
    <main class="main-content">
      <NuxtPage />
    </main>

    
    <footer class="main-footer">
      <div class="footer-container">
        <p>&copy; 2024 Items Manager - Built with Nuxt 3</p>
        <p class="footer-tech">
          Demonstrating useAsyncData, $fetch, and CRUD operations
        </p>
      </div>
    </footer>
  </div>
</template>


<!-- COMPOSITION API -->
<!-- <script setup>
useHead({
  titleTemplate: '%s - Items Manager',
  meta: [
    { name: 'description', content: 'Complete CRUD application built with Nuxt 3' },
    { name: 'viewport', content: 'width=device-width, initial-scale=1' }
  ],
  link: [
    { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }
  ]
})

// Global error handling
onErrorCaptured((error) => {
  console.error('Global error captured:', error)
  return false 
})
</script> -->

<!-- OPTIONS API -->
<script>
import { useHead } from '#imports'

export default {
  setup() {
    useHead({
      titleTemplate: '%s - Items Manager',
      meta: [
        { name: 'description', content: 'Complete CRUD application built with Nuxt 3' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' }
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }
      ]
    })
    return {}
  },

  errorCaptured(err) {
    console.error('Global error captured:', err)
    return false
  }
}
</script>

<style>
#app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.main-nav {
  background: #ffffff;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  position: sticky;
  top: 0;
  z-index: 100;
}

.nav-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 70px;
}

.nav-brand {
  text-decoration: none;
  color: #333;
}

.nav-brand h2 {
  margin: 0;
  font-size: 1.5rem;
  font-weight: 700;
}

.nav-links {
  display: flex;
  gap: 1rem;
}

.nav-link {
  padding: 0.5rem 1rem;
  text-decoration: none;
  color: #666;
  border-radius: 6px;
  font-weight: 500;
  transition: all 0.2s;
}

.nav-link:hover {
  background: #f8f9fa;
  color: #007bff;
}

.nav-link.active {
  background: #007bff;
  color: white;
}

.main-content {
  flex: 1;
  background: #f8f9fa;
}

.main-footer {
  background: #343a40;
  color: white;
  padding: 2rem 0;
  margin-top: auto;
}

.footer-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
  text-align: center;
}

.footer-container p {
  margin: 0.5rem 0;
}

.footer-tech {
  font-size: 0.875rem;
  color: #adb5bd;
}

/* Mobile responsive */
@media (max-width: 768px) {
  .nav-container {
    flex-direction: column;
    height: auto;
    padding: 1rem;
    gap: 1rem;
  }
  
  .nav-links {
    width: 100%;
    justify-content: center;
  }
  
  .nav-link {
    font-size: 0.875rem;
  }
}

/* Loading page transition */
.page-enter-active,
.page-leave-active {
  transition: all 0.3s;
}

.page-enter-from,
.page-leave-to {
  opacity: 0;
  transform: translateY(10px);
}
</style>




<!-- 
<template>
  <div class="flex flex-col min-h-screen">
   
    <nav class="sticky top-0 z-50 bg-white shadow">
      <UContainer class="flex items-center justify-between h-16">
        <NuxtLink to="/" class="flex items-center gap-2 font-bold text-xl text-gray-800">
          📦 Items Manager
        </NuxtLink>

        <div class="flex gap-3">
          <NuxtLink to="/" active-class="!bg-primary !text-white">
            <UButton variant="ghost" color="primary" icon="i-heroicons-clipboard-document">
              View Items
            </UButton>
          </NuxtLink>
          <NuxtLink to="/add" active-class="!bg-primary !text-white">
            <UButton color="primary" icon="i-heroicons-plus">
              Add Item
            </UButton>
          </NuxtLink>
        </div>
      </UContainer>
    </nav>

   
    <main class="flex-1 bg-gray-50">
      <NuxtPage />
    </main>

   
    <footer class="bg-gray-900 text-gray-200 py-8">
      <UContainer class="text-center space-y-2">
        <p>&copy; 2024 Items Manager - Built with Nuxt 3</p>
        <p class="text-sm text-gray-400">
          Demonstrating useAsyncData, $fetch, and CRUD operations
        </p>
      </UContainer>
    </footer>
  </div>
</template>

<script setup>
useHead({
  titleTemplate: '%s - Items Manager',
  meta: [
    { name: 'description', content: 'Complete CRUD application built with Nuxt 3' },
    { name: 'viewport', content: 'width=device-width, initial-scale=1' }
  ],
  link: [{ rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }]
})

// optional global error capture
onErrorCaptured((error) => {
  console.error('Global error captured:', error)
  return false
})
</script> -->
