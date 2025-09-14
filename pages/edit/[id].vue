<template>
  <div class="container">
    <header class="page-header">
      <h1>Edit Item</h1>
      <NuxtLink to="/" class="back-btn">← Back to Items</NuxtLink>
    </header>

    <!-- Loading State -->
    <div v-if="pending" class="loading-container">
      <div class="loading-spinner"></div>
      <p>Loading item details...</p>
    </div>

    <!-- Error State -->
    <div v-else-if="error" class="error-container">
      <div class="error-icon">⚠️</div>
      <h2>Item Not Found</h2>
      <p>The item you're looking for doesn't exist or has been deleted.</p>
      <div class="error-actions">
        <NuxtLink to="/" class="back-to-list-btn">← Back to Items</NuxtLink>
        <button @click="refresh()" class="retry-btn">Try Again</button>
      </div>
    </div>

    <!-- Edit Form -->
    <div v-else-if="data">
      <ItemForm 
        :initial-data="data"
        :is-editing="true"
        :loading="updateLoading"
        @submit="handleUpdate"
        @cancel="navigateTo('/')"
      />

      <!-- Success Message -->
      <div v-if="showSuccess" class="success-message">
        <div class="success-icon">✅</div>
        <h3>Item Updated Successfully!</h3>
        <p>Your changes have been saved.</p>
        <div class="success-actions">
          <NuxtLink to="/" class="view-items-btn">← Back to Items</NuxtLink>
          <button @click="showSuccess = false" class="continue-editing-btn">
            Continue Editing
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const route = useRoute()
const { updateItem } = useItems()

// Get item ID from route params
const itemId = computed(() => Number(route.params.id))

// Fetch item data using useAsyncData
const { data, pending, error, refresh } = await useAsyncData(`item-${itemId.value}`, () => 
  $fetch(`/api/items/${itemId.value}`)
)

// Loading and success states
const updateLoading = ref(false)
const showSuccess = ref(false)

const handleUpdate = async (formData) => {
  updateLoading.value = true
  try {
    const updatedItem = await updateItem(itemId.value, formData)
    
    // Update the cached data
    data.value = updatedItem
    
    // Show success message
    showSuccess.value = true
    
    // Auto-hide success message after 4 seconds
    setTimeout(() => {
      showSuccess.value = false
    }, 4000)
    
  } catch (error) {
    console.error('Failed to update item:', error)
    
    // Show user-friendly error message
    if (error.statusCode === 404) {
      await navigateTo('/404')
    } else {
      alert('Failed to update item. Please try again.')
    }
  } finally {
    updateLoading.value = false
  }
}

// SEO and meta
useSeoMeta({
  title: computed(() => data.value ? `Edit ${data.value.title}` : 'Edit Item'),
  description: 'Edit item details and save changes'
})

// Handle non-existent items
watch(error, (newError) => {
  if (newError && newError.statusCode === 404) {
    throw createError({
      statusCode: 404,
      statusMessage: 'Item not found'
    })
  }
})
</script>

<style scoped>
.container {
  max-width: 800px;
  margin: 0 auto;
  padding: 2rem;
}

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
}

.page-header h1 {
  color: #333;
  margin: 0;
}

.back-btn {
  background: #6c757d;
  color: white;
  padding: 0.75rem 1.5rem;
  text-decoration: none;
  border-radius: 4px;
  font-weight: 600;
  transition: background-color 0.2s;
}

.back-btn:hover {
  background: #5a6268;
}

/* Loading State */
.loading-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 300px;
  text-align: center;
}

.loading-spinner {
  width: 50px;
  height: 50px;
  border: 4px solid #f3f3f3;
  border-top: 4px solid #007bff;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin-bottom: 1rem;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

.loading-container p {
  color: #666;
  font-size: 1.1rem;
}

/* Error State */
.error-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 400px;
  text-align: center;
  padding: 2rem;
}

.error-icon {
  font-size: 4rem;
  margin-bottom: 1rem;
}

.error-container h2 {
  color: #dc3545;
  margin-bottom: 1rem;
}

.error-container p {
  color: #666;
  font-size: 1.1rem;
  margin-bottom: 2rem;
  max-width: 500px;
}

.error-actions {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
  justify-content: center;
}

.back-to-list-btn,
.retry-btn {
  padding: 0.75rem 1.5rem;
  border-radius: 4px;
  font-weight: 600;
  text-decoration: none;
  cursor: pointer;
  border: none;
  transition: background-color 0.2s;
}

.back-to-list-btn {
  background: #007bff;
  color: white;
}

.back-to-list-btn:hover {
  background: #0056b3;
}

.retry-btn {
  background: #28a745;
  color: white;
}

.retry-btn:hover {
  background: #218838;
}

/* Success Message */
.success-message {
  margin-top: 2rem;
  padding: 2rem;
  background: linear-gradient(135deg, #d4edda, #c3e6cb);
  border: 1px solid #c3e6cb;
  border-radius: 12px;
  text-align: center;
  animation: slideInSuccess 0.5s ease-out;
}

@keyframes slideInSuccess {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.success-icon {
  font-size: 3rem;
  margin-bottom: 1rem;
}

.success-message h3 {
  color: #155724;
  margin-bottom: 0.5rem;
}

.success-message p {
  color: #155724;
  margin-bottom: 2rem;
}

.success-actions {
  display: flex;
  gap: 1rem;
  justify-content: center;
  flex-wrap: wrap;
}

.view-items-btn,
.continue-editing-btn {
  padding: 0.75rem 1.5rem;
  border-radius: 6px;
  font-weight: 600;
  text-decoration: none;
  cursor: pointer;
  border: none;
  transition: all 0.2s;
}

.view-items-btn {
  background: #007bff;
  color: white;
}

.view-items-btn:hover {
  background: #0056b3;
  transform: translateY(-1px);
}

.continue-editing-btn {
  background: #28a745;
  color: white;
}

.continue-editing-btn:hover {
  background: #218838;
  transform: translateY(-1px);
}

/* Mobile responsive */
@media (max-width: 768px) {
  .container {
    padding: 1rem;
  }
  
  .page-header {
    flex-direction: column;
    gap: 1rem;
    text-align: center;
  }
  
  .error-actions,
  .success-actions {
    flex-direction: column;
    align-items: center;
  }
  
  .back-to-list-btn,
  .retry-btn,
  .view-items-btn,
  .continue-editing-btn {
    width: 200px;
  }
}
</style>