import { supabase } from '../../../lib/supabase'
import type { DemoFormData } from '../../../type'

export async function saveLoginTest(
  userId: string,
  data: DemoFormData,
): Promise<void> {
  const { error } = await supabase
    .from('login_test')
    .insert({
      google_user_id: userId,
      email: data.email.trim(),
      demo_code: data.demoCode,
    })

  if (error) {
    throw error
  }
}

export async function hasCompletedLoginTest(
  userId: string,
): Promise<boolean> {
  const { data, error } = await supabase
    .from('login_test')
    .select('id')
    .eq('google_user_id', userId)
    .limit(1)

  if (error) {
    throw new Error(error.message)
  }

  return data.length > 0
}