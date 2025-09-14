export const useItems = () => {
  const filters = ref({
    category: 'all',
    search: '',
    minPrice: null,
    maxPrice: null
  })

  // Using $fetch for immediate operations
  const createItem = async (itemData) => {
    try {
      const newItem = await $fetch('/api/items', {
        method: 'POST',
        body: itemData
      })
      return newItem
    } catch (error) {
      throw error
    }
  }

  const updateItem = async (id, itemData) => {
    try {
      const updatedItem = await $fetch(`/api/items/${id}`, {
        method: 'PATCH',
        body: itemData
      })
      return updatedItem
    } catch (error) {
      throw error
    }
  }

  const deleteItem = async (id) => {
    try {
      const result = await $fetch(`/api/items/${id}`, {
        method: 'DELETE'
      })
      return result
    } catch (error) {
      throw error
    }
  }

  return {
    filters,
    createItem,
    updateItem,
    deleteItem
  }
}