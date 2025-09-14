import { prisma } from '../../prisma'

export default defineEventHandler(async (event) => {
  const query = getQuery(event)
  const where: any = {}

  if (query.category && query.category !== 'all') {
    where.category = query.category
  }
  if (query.search) {
    const searchTerm = query.search.toString()
    where.OR = [
      { title: { contains: searchTerm } },
      { description: { contains: searchTerm } }
    ]
    // Remove mode: "insensitive"
  }
  if (query.minPrice) {
    where.price = { gte: Number(query.minPrice) }
  }
  if (query.maxPrice) {
    where.price = { ...(where.price || {}), lte: Number(query.maxPrice) }
  }

  const items = await prisma.item.findMany({ where, orderBy: { id: 'desc' } })
  const total = await prisma.item.count({ where })

  return {
    items,
    total,
    categories: ['all', 'electronics', 'books', 'clothing', 'home']
  }
})