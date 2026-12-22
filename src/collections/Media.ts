import { revalidateTag } from 'next/cache'
import type { CollectionAfterChangeHook, CollectionConfig } from 'payload'

const revalidateSiteContent: CollectionAfterChangeHook = ({ doc, req }) => {
  if (req.context?.disableRevalidate) {
    return doc
  }

  try {
    revalidateTag('site-content', { expire: 0 })
  } catch {
    // Invoked outside a Next.js request lifecycle (e.g. CLI scripts).
  }

  return doc
}

export const Media: CollectionConfig = {
  slug: 'media',
  access: {
    read: () => true,
    create: ({ req: { user } }) => Boolean(user),
    update: ({ req: { user } }) => Boolean(user),
    delete: ({ req: { user } }) => Boolean(user),
  },
  hooks: {
    afterChange: [revalidateSiteContent],
  },
  fields: [
    {
      name: 'alt',
      type: 'text',
    },
  ],
  upload: {
    staticDir: 'media',
    mimeTypes: ['image/*', 'application/pdf'],
    imageSizes: [
      {
        name: 'card',
        width: 800,
      },
      {
        name: 'wide',
        width: 1600,
      },
      {
        name: 'hero',
        width: 1920,
      },
    ],
  },
}
