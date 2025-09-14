<template>
  <div class="item-card">
    <div class="item-header">
      <h3>{{ item.title }}</h3>
      <span class="category">{{ item.category }}</span>
    </div>
    
    <p class="description">{{ item.description }}</p>
    
    <div class="item-footer">
      <span class="price">${{ item.price.toFixed(2) }}</span>
      <div class="actions">
        <button @click="$emit('edit', item)" class="edit-btn">Edit</button>
        <button @click="$emit('delete', item.id)" class="delete-btn">Delete</button>
      </div>
    </div>
    
    <div class="item-meta">
      <small>Created: {{ formatDate(item.createdAt) }}</small>
      <small v-if="item.updatedAt">Updated: {{ formatDate(item.updatedAt) }}</small>
    </div>
  </div>
</template>

<!-- <template>
  <UCard class="hover:shadow-lg transition">
    <template #header>
      <div class="flex justify-between items-start">
        <h3 class="text-lg font-semibold">{{ item.title }}</h3>
        <UBadge color="primary" variant="soft" class="capitalize">
          {{ item.category }}
        </UBadge>
      </div>
    </template>

    <p class="text-gray-600 mb-3">{{ item.description }}</p>

    <div class="flex justify-between items-center">
      <span class="text-green-600 font-bold text-lg">
        ${{ item.price.toFixed(2) }}
      </span>
      <div class="flex gap-2">
        <UButton size="sm" color="cyan" @click="$emit('edit', item)">Edit</UButton>
        <UButton size="sm" color="red" variant="soft" @click="$emit('delete', item.id)">Delete</UButton>
      </div>
    </div>

    <template #footer>
      <div class="flex justify-between text-xs text-gray-500">
        <span>Created: {{ formatDate(item.createdAt) }}</span>
        <span v-if="item.updatedAt">Updated: {{ formatDate(item.updatedAt) }}</span>
      </div>
    </template>
  </UCard>
</template> -->




<script setup>
defineProps({
  item: Object
})

defineEmits(['edit', 'delete'])

const formatDate = (dateString) => {
  return new Date(dateString).toLocaleDateString()
}
</script>

<style scoped>
.item-card {
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 1rem;
  background: white;
  transition: transform 0.2s, box-shadow 0.2s;
}

.item-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(0,0,0,0.1);
}

.item-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 0.5rem;
}

.item-header h3 {
  margin: 0;
  color: #333;
}

.category {
  background: #007bff;
  color: white;
  padding: 0.25rem 0.5rem;
  border-radius: 12px;
  font-size: 0.75rem;
  text-transform: capitalize;
}

.description {
  color: #666;
  margin: 0.5rem 0;
  line-height: 1.4;
}

.item-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin: 1rem 0 0.5rem 0;
}

.price {
  font-size: 1.25rem;
  font-weight: 700;
  color: #28a745;
}

.actions {
  display: flex;
  gap: 0.5rem;
}

.edit-btn, .delete-btn {
  padding: 0.375rem 0.75rem;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 0.875rem;
  transition: background-color 0.2s;
}

.edit-btn {
  background: #17a2b8;
  color: white;
}

.edit-btn:hover {
  background: #138496;
}

.delete-btn {
  background: #dc3545;
  color: white;
}

.delete-btn:hover {
  background: #c82333;
}

.item-meta {
  display: flex;
  justify-content: space-between;
  border-top: 1px solid #eee;
  padding-top: 0.5rem;
  color: #888;
  font-size: 0.75rem;
}
</style>