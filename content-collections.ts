import { defineCollection, defineConfig } from '@content-collections/core'
import { z } from 'zod'

const games = defineCollection({
  name: 'games',
  directory: 'content/games',
  include: '**/*.md',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    genre: z.string(),
    status: z.enum(['En desarrollo', 'Concepto', 'Prototipo', 'Completo']),
    tags: z.array(z.string()),
    image: z.string().optional(),
    year: z.string().optional(),
    content: z.string(),
  }),
})

const characters = defineCollection({
  name: 'characters',
  directory: 'content/characters',
  include: '**/*.md',
  schema: z.object({
    name: z.string(),
    role: z.string(),
    game: z.string(),
    description: z.string(),
    tags: z.array(z.string()),
    image: z.string().optional(),
    content: z.string(),
  }),
})

const scenography = defineCollection({
  name: 'scenography',
  directory: 'content/scenography',
  include: '**/*.md',
  schema: z.object({
    title: z.string(),
    location: z.string(),
    game: z.string(),
    description: z.string(),
    tags: z.array(z.string()),
    image: z.string().optional(),
    content: z.string(),
  }),
})

const blog = defineCollection({
  name: 'blog',
  directory: 'content/blog',
  include: '**/*.md',
  schema: z.object({
    title: z.string(),
    date: z.string(),
    summary: z.string(),
    tags: z.array(z.string()),
    author: z.string(),
    content: z.string(),
  }),
})

export default defineConfig({
  collections: [games, characters, scenography, blog],
})
