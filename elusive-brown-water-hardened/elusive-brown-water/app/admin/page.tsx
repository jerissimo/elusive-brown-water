import Link from 'next/link';
import { redirect } from 'next/navigation';
import { AdminPanel } from '@/components/admin-panel';
import { signInWithMagicLink, signOut } from './actions';
import { createClient } from '@/lib/supabase/server';
import { Bottle } from '@/lib/types';
import { getPrimaryAdminEmail, isConfiguredAdminEmail, normalizeEmail } from '@/lib/admin';

export const dynamic = 'force-dynamic';

export default async function AdminPage({
  searchParams
}: {
  searchParams: Promise<{ message?: string }>;
}) {
  const params = await searchParams;
  const supabase = await createClient();
  const {
    data: { user }
  } = await supabase.auth.getUser();

  if (user?.email && !isConfiguredAdminEmail(user.email)) {
    await supabase.auth.signOut();
    redirect('/admin?message=This account is not authorized.');
  }

  const { data: bottles } = await supabase.from('bottles').select('*').order('name');
  const { data: adminRow } = user?.email
    ? await supabase
        .from('admin_emails')
        .select('email')
        .eq('email', normalizeEmail(user.email))
        .maybeSingle()
    : { data: null };

  const isAdmin = Boolean(adminRow && user?.email && isConfiguredAdminEmail(user.email));
  const adminEmail = getPrimaryAdminEmail();

  return (
    <main className="min-h-screen px-4 py-6 md:px-8 md:py-10">
      <div className="mx-auto max-w-7xl">
        <div className="mb-6 flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-brandDark">Secure back office</p>
            <h1 className="font-display text-4xl font-black uppercase md:text-5xl">Elusive Brown Water Admin</h1>
          </div>
          <Link
            href="/"
            className="rounded-2xl border-4 border-brandDark bg-paper px-4 py-3 text-sm font-black uppercase tracking-[0.16em]"
          >
            Return to board
          </Link>
        </div>

        {params.message ? (
          <div className="poster-frame mb-6 rounded-[20px] border-[4px] border-brandDark px-4 py-3 text-sm shadow-poster">
            {params.message}
          </div>
        ) : null}

        {!user ? (
          <section className="poster-frame max-w-2xl rounded-[24px] border-[5px] border-brandDark p-6 shadow-poster">
            <h2 className="font-display text-3xl font-black uppercase">Admin sign-in</h2>
            <p className="mt-3 text-sm leading-6 text-brandDark">
              This back office only sends sign-in links to the approved admin email on file.
            </p>
            <div className="mt-5 rounded-2xl border-4 border-dashed border-brandDark bg-paper px-4 py-4">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-brandDark">Approved admin account</p>
              <p className="mt-2 break-all text-base font-bold">{adminEmail}</p>
            </div>
            <form action={signInWithMagicLink} className="mt-5 grid gap-4">
              <button className="rounded-2xl border-4 border-brandDark bg-brand px-5 py-3 text-sm font-black uppercase tracking-[0.16em] text-paper">
                Email sign-in link to admin
              </button>
            </form>
            <p className="mt-4 text-xs leading-5 text-brandDark">
              Unknown or unauthorized email addresses are not accepted here, and the form always returns a generic message.
            </p>
          </section>
        ) : !isAdmin ? (
          <section className="poster-frame max-w-2xl rounded-[24px] border-[5px] border-danger p-6 shadow-poster">
            <h2 className="font-display text-3xl font-black uppercase text-danger">Not authorized</h2>
            <p className="mt-3 text-sm leading-6 text-danger">
              This account is not allowed to manage the bottle board.
            </p>
            <form action={signOut} className="mt-4">
              <button className="rounded-2xl border-4 border-danger bg-red-50 px-5 py-3 text-sm font-black uppercase tracking-[0.16em] text-danger">
                Sign out
              </button>
            </form>
          </section>
        ) : (
          <AdminPanel bottles={(bottles ?? []) as Bottle[]} userEmail={user.email!} />
        )}
      </div>
    </main>
  );
}
