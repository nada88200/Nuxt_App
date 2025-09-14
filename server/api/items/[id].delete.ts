import { prisma } from '../../prisma'

export default defineEventHandler(async (event) => {
  const id = Number(getRouterParam(event, 'id'))

  const deletedItem = await prisma.item.delete({
    where: { id }
  })

  return { success: true, deletedItem }
})