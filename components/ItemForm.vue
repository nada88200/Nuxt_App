<template>
  <form @submit.prevent="handleSubmit" class="item-form">
    <h2>{{ isEditing ? 'Edit Item' : 'Add New Item' }}</h2>
    
    <div class="form-group">
      <label for="title">Title *</label>
      <input 
        id="title"
        v-model="form.title" 
        type="text" 
        required
        placeholder="Enter item title"
      >
    </div>
    
    <div class="form-group">
      <label for="description">Description *</label>
      <textarea 
        id="description"
        v-model="form.description" 
        required
        placeholder="Enter item description"
        rows="3"
      ></textarea>
    </div>
    
    <div class="form-row">
      <div class="form-group">
        <label for="category">Category *</label>
        <select id="category" v-model="form.category" required>
          <option value="">Select a category</option>
          <option value="electronics">Electronics</option>
          <option value="books">Books</option>
          <option value="clothing">Clothing</option>
          <option value="home">Home</option>
        </select>
      </div>
      
      <div class="form-group">
        <label for="price">Price *</label>
        <input 
          id="price"
          v-model.number="form.price" 
          type="number" 
          step="0.01"
          min="0"
          required
          placeholder="0.00"
        >
      </div>
    </div>
    
    <div class="form-actions">
      <button type="button" @click="$emit('cancel')" class="cancel-btn">
        Cancel
      </button>
      <button type="submit" :disabled="loading" class="submit-btn">
        {{ loading ? 'Saving...' : (isEditing ? 'Update' : 'Add') }} Item
      </button>
    </div>
  </form>
</template>

<!-- <template>
  <UCard class="max-w-2xl mx-auto p-6 bg-white shadow-md rounded-lg">
    <template #header>
      <h2 class="text-xl font-semibold text-gray-800  mb-4">
        {{ isEditing ? 'Edit Item' : 'Add New Item' }}
      </h2>
    </template>

    <UForm @submit.prevent="handleSubmit" class="space-y-5">
      <UInput
        v-model="form.title"
        label="Title *"
        placeholder="Enter item title"
        required
      />

      <UTextarea
        v-model="form.description"
        label="Description *"
        placeholder="Enter item description"
        rows="3"
        required
      />

      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <USelect
          v-model="form.category"
          label="Category *"
          :options="[
            { label: 'Electronics', value: 'electronics' },
            { label: 'Books', value: 'books' },
            { label: 'Clothing', value: 'clothing' },
            { label: 'Home', value: 'home' }
          ]"
          placeholder="Select a category"
          required
        />

        <UInput
          v-model.number="form.price"
          label="Price *"
          type="number"
          step="0.01"
          min="0"
          placeholder="0.00"
          required
        />
      </div>

      <div class="flex justify-end gap-3 pt-4">
        <UButton variant="soft" color="gray" @click="$emit('cancel')">
          Cancel
        </UButton>
        <UButton type="submit" :loading="loading" color="primary">
          {{ isEditing ? 'Update' : 'Add' }} Item
        </UButton>
      </div>
    </UForm>
  </UCard>
</template> -->

<script setup>
const props = defineProps({
  initialData: {
    type: Object,
    default: () => ({})
  },
  isEditing: {
    type: Boolean,
    default: false
  },
  loading: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['submit', 'cancel'])

const form = ref({
  title: '',
  description: '',
  category: '',
  price: 0,
  ...props.initialData
})

const handleSubmit = () => {
  emit('submit', { ...form.value })
}

watch(() => props.initialData, (newData) => {
  form.value = { ...form.value, ...newData }
}, { immediate: true })
</script>

<style scoped>
.item-form {
  max-width: 600px;
  margin: 0 auto;
  background: white;
  padding: 2rem;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

.item-form h2 {
  margin-bottom: 1.5rem;
  color: #333;
}

.form-group {
  margin-bottom: 1rem;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
}

.form-group label {
  display: block;
  margin-bottom: 0.5rem;
  font-weight: 600;
  color: #555;
}

.form-group input,
.form-group select,
.form-group textarea {
  width: 100%;
  padding: 0.75rem;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 1rem;
  transition: border-color 0.2s;
}

.form-group input:focus,
.form-group select:focus,
.form-group textarea:focus {
  outline: none;
  border-color: #007bff;
}

.form-actions {
  display: flex;
  gap: 1rem;
  justify-content: flex-end;
  margin-top: 2rem;
}

.cancel-btn,
.submit-btn {
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 1rem;
  transition: background-color 0.2s;
}

.cancel-btn {
  background: #6c757d;
  color: white;
}

.cancel-btn:hover {
  background: #5a6268;
}

.submit-btn {
  background: #007bff;
  color: white;
}

.submit-btn:hover:not(:disabled) {
  background: #0056b3;
}

.submit-btn:disabled {
  background: #ccc;
  cursor: not-allowed;
}
</style>