export interface note {
  title: string
  category: string
  path: string
}

export const notes: note[] = [
  {
    title: '01-Fastify',
    category: 'Patterns',
    path: '/notes/Patterns/Fastify'
  },
  {
    title: '02-Prisma Schema速查',
    category: 'Patterns',
    path: '/notes/Patterns/Prisma'
  },  
  {
    title: '03-Prisma Client速查',
    category: 'Patterns',
    path: '/notes/Patterns/PrismaClient'
  },
  {
    title: '03-Typebox',
    category: 'Patterns',
    path: '/notes/Patterns/Typebox',
  },
  {
    title: '04-Vue3',
    category: 'Patterns',
    path: '/notes/Patterns/Vue3'
  },
  {
    title: 'How use Components fully',
    category: 'Postmortems',
    path: '/nodes/Postmortems/useComponentsfull'
  }
]