import type { User } from '@supabase/supabase-js'
import { supabase } from '../../../lib/supabase'

function getMetadataText(
  user: User,
  key: string,
): string | null {
  const value = user.user_metadata?.[key]

  return typeof value === 'string' && value.length > 0
    ? value
    : null
}

export async function saveGoogleProfile(user: User): Promise<void> {
  const fullName =
    getMetadataText(user, 'full_name') ??
    getMetadataText(user, 'name')

  const avatarUrl =
    getMetadataText(user, 'avatar_url') ??
    getMetadataText(user, 'picture')

  const locale = getMetadataText(user, 'locale')

  const googleIdentity = user.identities?.find(
    (identity) => identity.provider === 'google',
  )

  const googleId =
    getMetadataText(user, 'sub') ??
    googleIdentity?.id ??
    null

  const { error } = await supabase
    .from('profiles')
    .upsert(
      {
        id: user.id,
        google_id: googleId,
        email: user.email ?? '',
        full_name: fullName,
        avatar_url: avatarUrl,
        locale,
        updated_at: new Date().toISOString(),
      },
      {
        onConflict: 'id',
      },
    )

  if (error) {
    throw error
  }
}