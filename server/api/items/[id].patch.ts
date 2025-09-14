import { prisma } from '../../prisma'

export default defineEventHandler(async (event) => {
  const id = Number(getRouterParam(event, 'id'))
  const body = await readBody(event)

  // Only allow updatable fields
  const { title, description, category, price } = body

  const item = await prisma.item.update({
    where: { id },
    data: {
      title,
      description,
      category,
      price: Number(price),
      updatedAt: new Date()
    }
  })

  return item
})