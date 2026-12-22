import { revalidatePath, revalidateTag } from 'next/cache'
import type {
  CollectionAfterChangeHook,
  CollectionAfterDeleteHook,
  CollectionBeforeValidateHook,
  CollectionConfig,
} from 'payload'

function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

const populateSlug: CollectionBeforeValidateHook = ({ data }) => {
  if (!data) return data
  const rawSlug = typeof data.slug === 'string' ? data.slug.trim() : ''
  if (rawSlug) {
    data.slug = slugify(rawSlug)
  } else if (typeof data.name === 'string' && data.name.trim()) {
    data.slug = slugify(data.name)
  }
  return data
}

const revalidateProductsAfterChange: CollectionAfterChangeHook = ({ doc, req }) => {
  if (req.context?.disableRevalidate) {
    return doc
  }

  try {
    revalidateTag('site-content', { expire: 0 })
    revalidatePath('/products')
  } catch {
    // Invoked outside a Next.js request lifecycle (e.g. CLI scripts).
  }

  return doc
}

const revalidateProductsAfterDelete: CollectionAfterDeleteHook = ({ doc, req }) => {
  if (req.context?.disableRevalidate) {
    return doc
  }

  try {
    revalidateTag('site-content', { expire: 0 })
    revalidatePath('/products')
  } catch {
    // Invoked outside a Next.js request lifecycle (e.g. CLI scripts).
  }

  return doc
}

export const ProductCategories: CollectionConfig = {
  slug: 'product-categories',
  labels: {
    singular: 'Lini Produk',
    plural: 'Lini Produk',
  },
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'slug', 'order', 'active'],
    group: 'Katalog',
  },
  access: {
    read: () => true,
    create: ({ req: { user } }) => Boolean(user),
    update: ({ req: { user } }) => Boolean(user),
    delete: ({ req: { user } }) => Boolean(user),
  },
  hooks: {
    beforeValidate: [populateSlug],
    afterChange: [revalidateProductsAfterChange],
    afterDelete: [revalidateProductsAfterDelete],
  },
  fields: [
    {
      name: 'name',
      label: 'Nama lini produk',
      type: 'text',
      required: true,
      maxLength: 5000,
    },
    {
      name: 'slug',
      label: 'Slug URL',
      type: 'text',
      required: true,
      unique: true,
      index: true,
      maxLength: 500,
    },
    {
      name: 'description',
      label: 'Deskripsi',
      type: 'textarea',
      required: false,
      maxLength: 5000,
    },
    {
      name: 'order',
      label: 'Urutan',
      type: 'number',
      defaultValue: 0,
    },
    {
      name: 'active',
      label: 'Aktif',
      type: 'checkbox',
      defaultValue: true,
    },
  ],
}
