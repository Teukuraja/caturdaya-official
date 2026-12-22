import { revalidateTag } from 'next/cache'
import type { Field, GlobalAfterChangeHook, GlobalConfig } from 'payload'

export const globalAccess: NonNullable<GlobalConfig['access']> = {
  read: () => true,
  update: ({ req: { user } }) => Boolean(user),
}

export const revalidateSiteContent: GlobalAfterChangeHook = ({ doc, req }) => {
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

export const globalHooks: NonNullable<GlobalConfig['hooks']> = {
  afterChange: [revalidateSiteContent],
}

export function globalLivePreview(
  pathname: `/${string}`,
): NonNullable<NonNullable<GlobalConfig['admin']>['livePreview']> {
  return {
    url: ({ req }) => {
      const baseUrl =
        process.env.NEXT_PUBLIC_SERVER_URL?.trim() ||
        (req.origin && req.origin !== 'null' ? req.origin : 'http://localhost:3000')
      return `${baseUrl.replace(/\/+$/, '')}${pathname}`
    },
  }
}

export function textField(name: string, label: string): Field {
  return {
    name,
    label,
    type: 'text',
    required: true,
    maxLength: 5000,
  }
}

export function textareaField(name: string, label: string): Field {
  return {
    name,
    label,
    type: 'textarea',
    required: true,
    maxLength: 5000,
  }
}

export function mediaField(name: string, label: string): Field {
  return {
    name,
    label,
    type: 'upload',
    relationTo: 'media',
    required: true,
  }
}
