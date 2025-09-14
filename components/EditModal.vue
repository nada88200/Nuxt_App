<template>
  <div class="modal-overlay" @click="closeModal">
    <div class="modal-content" @click.stop>
      <div class="modal-header">
        <h2>Edit Item</h2>
        <button @click="closeModal" class="close-btn" aria-label="Close modal">
          ✕
        </button>
      </div>
      
      <div class="modal-body">
        <ItemForm 
          :initial-data="item"
          :is-editing="true"
          :loading="loading"
          @submit="handleSubmit"
          @cancel="closeModal"
        />
      </div>
    </div>
  </div>
</template>


<script setup>
const props = defineProps({
  item: {
    type: Object,
    required: true
  },
  loading: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['close', 'submit'])

const closeModal = () => {
  emit('close')
}

const handleSubmit = (formData) => {
  emit('submit', formData)
}

// Close modal on Escape key
onMounted(() => {
  const handleEscape = (event) => {
    if (event.key === 'Escape') {
      closeModal()
    }
  }
  
  document.addEventListener('keydown', handleEscape)
  
  onUnmounted(() => {
    document.removeEventListener('keydown', handleEscape)
  })
})

// Prevent body scroll when modal is open
onMounted(() => {
  document.body.style.overflow = 'hidden'
})

onUnmounted(() => {
  document.body.style.overflow = ''
})
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  animation: fadeInOverlay 0.3s ease-out;
}

@keyframes fadeInOverlay {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

.modal-content {
  background: white;
  border-radius: 12px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
  max-width: 90vw;
  max-height: 90vh;
  width: 600px;
  overflow: hidden;
  animation: slideInModal 0.3s ease-out;
}

@keyframes slideInModal {
  from {
    opacity: 0;
    transform: scale(0.9) translateY(-20px);
  }
  to {
    opacity: 1;
    transform: scale(1) translateY(0);
  }
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.5rem 2rem 1rem 2rem;
  border-bottom: 1px solid #eee;
}

.modal-header h2 {
  margin: 0;
  color: #333;
  font-size: 1.5rem;
}

.close-btn {
  background: none;
  border: none;
  font-size: 1.5rem;
  color: #999;
  cursor: pointer;
  padding: 0.25rem;
  border-radius: 4px;
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s;
}

.close-btn:hover {
  background: #f5f5f5;
  color: #666;
}

.close-btn:focus {
  outline: 2px solid #007bff;
  outline-offset: 2px;
}

.modal-body {
  padding: 0;
  overflow-y: auto;
  max-height: calc(90vh - 80px);
}

.modal-body :deep(.item-form) {
  box-shadow: none;
  border-radius: 0;
  margin: 0;
}

.modal-body :deep(.item-form h2) {
  display: none; /* Hide form title since we have modal title */
}

/* Mobile responsive */
@media (max-width: 768px) {
  .modal-content {
    width: 95vw;
    margin: 1rem;
  }
  
  .modal-header {
    padding: 1rem 1.5rem 0.75rem 1.5rem;
  }
  
  .modal-header h2 {
    font-size: 1.25rem;
  }
}
</style>