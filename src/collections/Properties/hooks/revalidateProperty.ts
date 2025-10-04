import type { CollectionAfterChangeHook, CollectionAfterDeleteHook } from 'payload'

import { revalidatePath, revalidateTag } from 'next/cache'

import type { Property } from '../../../payload-types'

export const revalidateProperty: CollectionAfterChangeHook<Property> = ({
  doc,
  previousDoc,
  req: { payload, context },
}) => {
  if (!context.disableRevalidate) {
    if (doc._status === 'published') {
      const path = `/properties/${doc.slug}`

      payload.logger.info(`Revalidating property at path: ${path}`)

      revalidatePath(path)
      revalidateTag(`property_${doc.id}`)
      revalidatePath('/properties')
      revalidateTag('properties')
    }

    // If the property was previously published, we need to revalidate the old path
    if (previousDoc?._status === 'published' && doc._status !== 'published') {
      const oldPath = `/properties/${previousDoc.slug}`

      payload.logger.info(`Revalidating old property path: ${oldPath}`)

      revalidatePath(oldPath)
      revalidateTag(`property_${previousDoc.id}`)
    }
  }

  return doc
}

export const revalidateDelete: CollectionAfterDeleteHook<Property> = ({
  doc,
  req: { context },
}) => {
  if (!context.disableRevalidate) {
    const path = `/properties/${doc?.slug}`

    revalidatePath(path)
    revalidateTag(`property_${doc?.id}`)
    revalidatePath('/properties')
    revalidateTag('properties')
  }

  return doc
}
