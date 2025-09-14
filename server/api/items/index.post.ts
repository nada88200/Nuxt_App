import { prisma } from '../../prisma'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const newItem = await prisma.item.create({
    data: {
      title: body.title,
      description: body.description,
      category: body.category,
      price: Number(body.price)
    }
  })
  return newItem
})