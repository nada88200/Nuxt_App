<template>
  <div class="container">
    <header class="page-header">
      <h1>Add New Item</h1>
      <NuxtLink to="/" class="back-btn">← Back to Items</NuxtLink>
    </header>

    <ItemForm 
      :loading="loading"
      @submit="handleSubmit"
      @cancel="navigateTo('/')"
    />

    <!-- Success Message -->
    <div v-if="showSuccess" class="success-message">
      <p>✅ Item added successfully!</p>
      <div class="success-actions">
        <NuxtLink to="/" class="view-items-btn">View All Items</NuxtLink>
        <button @click="resetForm" class="add-another-btn">Add Another</button>
      </div>
    </div>
  </div>
</template>

<script setup>
const { createItem } = useItems()

const loading = ref(false)
const showSuccess = ref(false)

const handleSubmit = async (formData) => {
  loading.value = true
  try {
    // Using $fetch through composable for immediate operation
    await createItem(formData)
    showSuccess.value = true
    
    // Auto-hide success message after 3 seconds
    setTimeout(() => {
      showSuccess.value = false
    }, 3000)
    
  } catch (error) {
    console.error('Failed to create item:', error)
    alert('Failed to create item. Please try again.')
  } finally {
    loading.value = false
  }
}

const resetForm = () => {
  showSuccess.value = false
  // Force component re-render to reset form
  window.location.reload()
}

// SEO
useSeoMeta({
  title: 'Add New Item',
  description: 'Add a new item to your inventory'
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

.success-message {
  margin-top: 2rem;
  padding: 1.5rem;
  background: #d4edda;
  border: 1px solid #c3e6cb;
  border-radius: 8px;
  text-align: center;
}

.success-message p {
  margin: 0 0 1rem 0;
  color: #155724;
  font-weight: 600;
}

.success-actions {
  display: flex;
  gap: 1rem;
  justify-content: center;
}

.view-items-btn,
.add-another-btn {
  padding: 0.75rem 1.5rem;
  border-radius: 4px;
  font-weight: 600;
  text-decoration: none;
  cursor: pointer;
  border: none;
  transition: background-color 0.2s;
}

.view-items-btn {
  background: #007bff;
  color: white;
}

.view-items-btn:hover {
  background: #0056b3;
}

.add-another-btn {
  background: #28a745;
  color: white;
}

.add-another-btn:hover {
  background: #218838;
}
</style>