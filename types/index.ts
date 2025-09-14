export interface Item {
  id: number
  title: string
  description: string
  category: string
  price: number
  createdAt: string
  updatedAt?: string
}

export interface ApiResponse {
  items: Item[]
  total: number
  categories: string[]
}

export interface FilterOptions {
  category: string
  search: string
  minPrice: number | null
  maxPrice: number | null
}