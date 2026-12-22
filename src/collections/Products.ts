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

export const Products: CollectionConfig = {
  slug: 'products',
  labels: {
    singular: 'Produk',
    plural: 'Produk',
  },
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'category', 'order', 'published'],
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
      label: 'Nama produk',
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
      name: 'category',
      label: 'Lini produk',
      type: 'relationship',
      relationTo: 'product-categories',
      required: true,
    },
    {
      name: 'shortDescription',
      label: 'Deskripsi singkat',
      type: 'textarea',
      required: true,
      maxLength: 5000,
    },
    {
      name: 'description',
      label: 'Deskripsi lengkap',
      type: 'textarea',
      required: false,
      maxLength: 10000,
    },
    {
      name: 'image',
      label: 'Foto produk',
      type: 'upload',
      relationTo: 'media',
      required: false,
    },
    {
      name: 'specs',
      label: 'Spesifikasi',
      type: 'array',
      maxRows: 50,
      fields: [
        {
          name: 'label',
          label: 'Label',
          type: 'text',
          required: true,
          maxLength: 500,
        },
        {
          name: 'value',
          label: 'Nilai',
          type: 'text',
          required: true,
          maxLength: 1000,
        },
      ],
    },
    {
      name: 'brochure',
      label: 'Brosur PDF',
      type: 'upload',
      relationTo: 'media',
      required: false,
    },
    {
      name: 'order',
      label: 'Urutan',
      type: 'number',
      defaultValue: 0,
    },
    {
      name: 'published',
      label: 'Dipublikasikan',
      type: 'checkbox',
      defaultValue: true,
    },
  ],
}
