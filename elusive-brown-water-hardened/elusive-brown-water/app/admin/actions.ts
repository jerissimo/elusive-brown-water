'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { slugify } from '@/lib/utils';
import { getPrimaryAdminEmail, isConfiguredAdminEmail, normalizeEmail } from '@/lib/admin';

const GENERIC_SIGNIN_MESSAGE = 'If that admin account is allowed, a sign-in link has been sent.';

async function requireAdmin() {
  const supabase = await createClient();
  const {
    data: { user }
  } = await supabase.auth.getUser();

  if (!user?.email || !isConfiguredAdminEmail(user.email)) {
    throw new Error('This account is not authorized.');
  }

  const { data: adminRow } = await supabase
    .from('admin_emails')
    .select('email')
    .eq('email', normalizeEmail(user.email))
    .maybeSingle();

  if (!adminRow) {
    throw new Error('This account is not authorized in the database.');
  }

  return { supabase, user };
}

export async function signInWithMagicLink() {
  const email = getPrimaryAdminEmail();
  const supabase = await createClient();

  if (!isConfiguredAdminEmail(email)) {
    redirect(`/admin?message=${encodeURIComponent(GENERIC_SIGNIN_MESSAGE)}`);
  }

  const { error } = await supabase.auth.signInWithOtp({
    email,
    options: {
      emailRedirectTo: `${process.env.NEXT_PUBLIC_SITE_URL}/auth/callback?next=/admin`,
      shouldCreateUser: false
    }
  });

  if (error) {
    redirect(`/admin?message=${encodeURIComponent(GENERIC_SIGNIN_MESSAGE)}`);
  }

  redirect(`/admin?message=${encodeURIComponent(GENERIC_SIGNIN_MESSAGE)}`);
}

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect('/admin');
}

export async function saveBottle(formData: FormData) {
  const { supabase } = await requireAdmin();

  const id = String(formData.get('id') || '');
  const payload = {
    name: String(formData.get('name') || '').trim(),
    slug: slugify(String(formData.get('name') || '')),
    msrp_min: Number(formData.get('msrp_min')) || null,
    msrp_max: Number(formData.get('msrp_max')) || null,
    priority: String(formData.get('priority') || 'Low'),
    max_buy_price: Number(formData.get('max_buy_price')) || null,
    notes: String(formData.get('notes') || '').trim() || null,
    image_url: String(formData.get('image_url') || '').trim() || null,
    found: formData.get('found') === 'on',
    found_price: Number(formData.get('found_price')) || null,
    found_location: String(formData.get('found_location') || '').trim() || null,
    found_notes: String(formData.get('found_notes') || '').trim() || null
  };

  const query = id
    ? supabase.from('bottles').update(payload).eq('id', id)
    : supabase.from('bottles').insert(payload);

  const { error } = await query;

  if (error) {
    throw new Error(error.message);
  }

  revalidatePath('/');
  revalidatePath('/admin');
}

export async function deleteBottle(formData: FormData) {
  const { supabase } = await requireAdmin();
  const id = String(formData.get('id') || '');

  const { error } = await supabase.from('bottles').delete().eq('id', id);

  if (error) {
    throw new Error(error.message);
  }

  revalidatePath('/');
  revalidatePath('/admin');
}
