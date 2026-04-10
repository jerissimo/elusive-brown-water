import { HeroBanner } from '@/components/hero-banner';
import { BottleBoard } from '@/components/bottle-board';
import { createClient } from '@/lib/supabase/server';
import { Bottle } from '@/lib/types';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('bottles')
    .select('*')
    .order('name');

  const bottles = (data ?? []) as Bottle[];

  return (
    <main className="min-h-screen px-4 py-6 md:px-8 md:py-10">
      <div className="mx-auto max-w-7xl">
        <HeroBanner />

        {error ? (
          <section className="poster-frame mt-8 rounded-[24px] border-[5px] border-danger p-6 shadow-poster">
            <h2 className="font-display text-3xl font-black uppercase text-danger">Board not loaded</h2>
            <p className="mt-3 text-sm leading-6 text-danger">
              The frontend is running, but the bottles table could not be read. Finish the Supabase
              setup in the README, run the SQL migration, and redeploy.
            </p>
          </section>
        ) : (
          <BottleBoard bottles={bottles} />
        )}
      </div>
    </main>
  );
}
