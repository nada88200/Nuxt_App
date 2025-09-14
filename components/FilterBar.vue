<template>
  <div class="filter-bar">
    <div class="filter-section">
      <label>Search:</label>
      <input 
        v-model="localFilters.search" 
        type="text" 
        placeholder="Search items..."
        @input="debouncedEmit"
      >
    </div>
    
    <div class="filter-section">
      <label>Category:</label>
      <select v-model="localFilters.category" @change="$emit('update:filters', localFilters)">
        <option v-for="category in categories" :key="category" :value="category">
          {{ category.charAt(0).toUpperCase() + category.slice(1) }}
        </option>
      </select>
    </div>
    
    <div class="filter-section">
      <label>Price Range:</label>
      <div class="price-inputs">
        <input 
          v-model.number="localFilters.minPrice" 
          type="number" 
          placeholder="Min"
          @input="debouncedEmit"
        >
        <span>-</span>
        <input 
          v-model.number="localFilters.maxPrice" 
          type="number" 
          placeholder="Max"
          @input="debouncedEmit"
        >
      </div>
    </div>
    
    <button @click="clearFilters" class="clear-btn">Clear Filters</button>
  </div>
</template>

<!-- <template>
  <UCard class="mb-6">
    <div class="flex flex-wrap gap-4 items-end">
      <UInput
        v-model="localFilters.search"
        label="Search"
        placeholder="Search items..."
        @input="debouncedEmit"
        class="w-48"
      />

      <USelect
        v-model="localFilters.category"
        label="Category"
        :options="categories.map(c => ({ label: c.charAt(0).toUpperCase() + c.slice(1), value: c }))"
        @change="$emit('update:filters', localFilters)"
        class="w-40"
      />

      <div class="flex gap-2 items-end">
        <UInput
          v-model.number="localFilters.minPrice"
          label="Min Price"
          type="number"
          placeholder="Min"
          @input="debouncedEmit"
          class="w-24"
        />
        <UInput
          v-model.number="localFilters.maxPrice"
          label="Max Price"
          type="number"
          placeholder="Max"
          @input="debouncedEmit"
          class="w-24"
        />
      </div>

      <UButton color="red" variant="soft" @click="clearFilters">
        Clear Filters
      </UButton>
    </div>
  </UCard>
</template> -->


<script setup>
const props = defineProps({
  filters: Object,
  categories: Array
})

const emit = defineEmits(['update:filters'])

const localFilters = ref({ ...props.filters })

// Debounce for search and price inputs
const debouncedEmit = debounce(() => {
  emit('update:filters', localFilters.value)
}, 300)

const clearFilters = () => {
  localFilters.value = {
    category: 'all',
    search: '',
    minPrice: null,
    maxPrice: null
  }
  emit('update:filters', localFilters.value)
}

// Simple debounce function
function debounce(func, wait) {
  let timeout
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout)
      func(...args)
    }
    clearTimeout(timeout)
    timeout = setTimeout(later, wait)
  }
}

watch(() => props.filters, (newFilters) => {
  localFilters.value = { ...newFilters }
})
</script>

<style scoped>
.filter-bar {
  display: flex;
  gap: 1rem;
  padding: 1rem;
  background: #f5f5f5;
  border-radius: 8px;
  margin-bottom: 2rem;
  flex-wrap: wrap;
}

.filter-section {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.filter-section label {
  font-weight: 600;
  font-size: 0.875rem;
}

.filter-section input, .filter-section select {
  padding: 0.5rem;
  border: 1px solid #ddd;
  border-radius: 4px;
}

.price-inputs {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.price-inputs input {
  width: 80px;
}

.clear-btn {
  align-self: end;
  padding: 0.5rem 1rem;
  background: #dc3545;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.clear-btn:hover {
  background: #c82333;
}
</style>