<template>
  <div class="container">
    <header class="page-header">
      <h1>Items Management</h1>
      <NuxtLink to="/add" class="add-btn">Add New Item</NuxtLink>
    </header>

    <FilterBar 
      :filters="filters" 
      :categories="data?.categories || []"
      @update:filters="updateFilters"
    />

    <!-- Loading State -->
    <div v-if="pending" class="loading">
      <p>Loading items...</p>
    </div>

    <!-- Error State -->
    <div v-else-if="error" class="error">
      <p>Error loading items: {{ error.message }}</p>
      <button @click="refresh()" class="retry-btn">Retry</button>
    </div>

    <!-- Items Grid -->
    <div v-else-if="data?.items?.length" class="items-grid">
      <ItemCard 
        v-for="item in data.items" 
        :key="item.id" 
        :item="item"
        @edit="openEditModal"
        @delete="confirmDelete"
      />
    </div>

    <!-- Empty State -->
    <div v-else class="empty-state">
      <p>No items found</p>
      <NuxtLink to="/add" class="add-btn">Add Your First Item</NuxtLink>
    </div>

    <!-- Edit Modal -->
    <div v-if="showEditModal" class="modal-overlay" @click="closeEditModal">
      <div class="modal-content" @click.stop>
        <ItemForm 
          :initial-data="editingItem"
          :is-editing="true"
          :loading="updateLoading"
          @submit="handleUpdate"
          @cancel="closeEditModal"
        />
      </div>
    </div>

    <!-- Delete Confirmation Modal -->
    <div v-if="showDeleteModal" class="modal-overlay" @click="showDeleteModal = false">
      <div class="modal-content" @click.stop>
        <div class="delete-confirmation">
          <h3>Confirm Delete</h3>
          <p>Are you sure you want to delete this item? This action cannot be undone.</p>
          <div class="modal-actions">
            <button @click="showDeleteModal = false" class="cancel-btn">Cancel</button>
            <button @click="handleDelete" :disabled="deleteLoading" class="delete-btn">
              {{ deleteLoading ? 'Deleting...' : 'Delete' }}
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>

const { filters, updateItem, deleteItem } = useItems()

// Using useAsyncData for initial data fetching with caching and SSR support
const { data, pending, error, refresh } = await useAsyncData('items', () => {
  const query = new URLSearchParams()
  
  if (filters.value.category !== 'all') query.append('category', filters.value.category)
  if (filters.value.search) query.append('search', filters.value.search)
  if (filters.value.minPrice) query.append('minPrice', filters.value.minPrice.toString())
  if (filters.value.maxPrice) query.append('maxPrice', filters.value.maxPrice.toString())
  
  return $fetch(`/api/items?${query.toString()}`)
//    return $fetch(`/api/items`)
}, {
  // Watch filters for reactive updates
  watch: [filters],
  // Transform data if needed
  transform: (data) => ({
    ...data,
    items: data.items.map(item => ({
      ...item,
      // Add any computed properties here
      displayPrice: `$${item.price.toFixed(2)}`
    }))
  })
})

// Modal states
const showEditModal = ref(false)
const showDeleteModal = ref(false)
const editingItem = ref(null)
const deletingItemId = ref(null)
const updateLoading = ref(false)
const deleteLoading = ref(false)

const updateFilters = (newFilters) => {
  filters.value = { ...newFilters }
}

const openEditModal = (item) => {
  editingItem.value = { ...item }
  showEditModal.value = true
}

const closeEditModal = () => {
  showEditModal.value = false
  editingItem.value = null
}

const handleUpdate = async (formData) => {
  updateLoading.value = true
  try {
    await updateItem(editingItem.value.id, formData)
    await refresh() // Refresh the data
    closeEditModal()
  } catch (error) {
    console.error('Failed to update item:', error)
    alert('Failed to update item. Please try again.')
  } finally {
    updateLoading.value = false
  }
}

const confirmDelete = (itemId) => {
  deletingItemId.value = itemId
  showDeleteModal.value = true
}

const handleDelete = async () => {
  deleteLoading.value = true
  try {
    await deleteItem(deletingItemId.value)
    await refresh() // Refresh the data
    showDeleteModal.value = false
    deletingItemId.value = null
  } catch (error) {
    console.error('Failed to delete item:', error)
    alert('Failed to delete item. Please try again.')
  } finally {
    deleteLoading.value = false
  }
}

// SEO
useSeoMeta({
  title: 'Items Management',
  description: 'Manage your items with full CRUD operations'
})
</script>

<style scoped>
.container {
  max-width: 1200px;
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

.add-btn {
  background: #28a745;
  color: white;
  padding: 0.75rem 1.5rem;
  text-decoration: none;
  border-radius: 4px;
  font-weight: 600;
  transition: background-color 0.2s;
}

.add-btn:hover {
  background: #218838;
}

.items-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 1.5rem;
}

.loading, .error, .empty-state {
  text-align: center;
  padding: 3rem;
  color: #666;
}

.retry-btn {
  margin-top: 1rem;
  padding: 0.5rem 1rem;
  background: #007bff;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.modal-content {
  max-width: 90vw;
  max-height: 90vh;
  overflow: auto;
}

.delete-confirmation {
  background: white;
  padding: 2rem;
  border-radius: 8px;
  text-align: center;
}

.delete-confirmation h3 {
  margin-bottom: 1rem;
  color: #333;
}

.modal-actions {
  display: flex;
  gap: 1rem;
  justify-content: center;
  margin-top: 2rem;
}

.cancel-btn {
  padding: 0.75rem 1.5rem;
  background: #6c757d;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.delete-btn {
  padding: 0.75rem 1.5rem;
  background: #dc3545;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.delete-btn:disabled {
  background: #ccc;
  cursor: not-allowed;
}
</style>