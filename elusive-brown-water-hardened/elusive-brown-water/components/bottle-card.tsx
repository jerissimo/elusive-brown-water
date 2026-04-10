import Image from 'next/image';
import { AlertTriangle, BadgeDollarSign, CheckCircle2, MapPin, ShieldAlert } from 'lucide-react';
import { Bottle } from '@/lib/types';
import { cn, formatCurrency, formatPriceRange } from '@/lib/utils';

const priorityClasses: Record<Bottle['priority'], string> = {
  High: 'border-danger bg-red-100 text-danger',
  Medium: 'border-amber-700 bg-amber-100 text-amber-900',
  Low: 'border-stone-600 bg-stone-100 text-stone-800'
};

export function BottleCard({ bottle }: { bottle: Bottle }) {
  return (
    <article className="poster-frame overflow-hidden rounded-[24px] border-[5px] border-brandDark shadow-poster transition duration-200 hover:-translate-y-1">
      <div className="relative aspect-[4/5] border-b-[5px] border-brandDark bg-paperDark">
        {bottle.image_url ? (
          <Image
            src={bottle.image_url}
            alt={bottle.name}
            fill
            className="object-cover sepia-[0.18] contrast-110"
            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
          />
        ) : (
          <div className="flex h-full items-center justify-center bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.35),transparent_40%),linear-gradient(180deg,#e4c89b_0%,#d1b082_100%)] px-8 text-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.35em] text-brandDark">Photo Wanted</p>
              <p className="mt-3 font-display text-3xl font-black uppercase text-brandDark">
                {bottle.name}
              </p>
            </div>
          </div>
        )}

        <span className="absolute left-3 top-3 rounded-full border-2 border-brandDark bg-paper px-3 py-1 text-[11px] font-black uppercase tracking-[0.2em]">
          {bottle.found ? 'Found' : 'Wanted'}
        </span>
      </div>

      <div className="space-y-4 p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="font-display text-2xl font-black uppercase leading-tight">{bottle.name}</h3>
            <p className="mt-2 text-xs font-semibold uppercase tracking-[0.28em] text-brandDark">
              Suggested shelf range: {formatPriceRange(bottle.msrp_min, bottle.msrp_max)}
            </p>
          </div>
          <span
            className={cn(
              'shrink-0 rounded-full border-2 px-3 py-1 text-[11px] font-black uppercase tracking-[0.18em]',
              priorityClasses[bottle.priority]
            )}
          >
            {bottle.priority}
          </span>
        </div>

        <div className="rounded-2xl border-2 border-dashed border-brand bg-[#f3e3c2] p-4">
          <div className="flex items-center justify-between gap-4 text-sm">
            <span className="flex items-center gap-2 font-semibold uppercase tracking-[0.16em] text-brandDark">
              <BadgeDollarSign className="size-4" /> MSRP
            </span>
            <strong className="text-2xl">{formatPriceRange(bottle.msrp_min, bottle.msrp_max)}</strong>
          </div>
          <div className="mt-3 flex items-center justify-between gap-4 text-sm">
            <span className="flex items-center gap-2 font-semibold uppercase tracking-[0.16em] text-brandDark">
              <ShieldAlert className="size-4" /> Max buy
            </span>
            <strong className="text-xl">{formatCurrency(bottle.max_buy_price)}</strong>
          </div>
        </div>

        {bottle.notes ? (
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brandDark">Trail note</p>
            <p className="mt-2 text-sm leading-6">{bottle.notes}</p>
          </div>
        ) : null}

        {bottle.found ? (
          <div className="rounded-2xl border-2 border-success bg-green-50 p-4 text-sm text-success">
            <div className="flex items-center gap-2 font-semibold uppercase tracking-[0.16em]">
              <CheckCircle2 className="size-4" /> Bottle spotted
            </div>
            <div className="mt-2 space-y-1">
              {bottle.found_price != null ? <p>Seen for {formatCurrency(bottle.found_price)}</p> : null}
              {bottle.found_location ? (
                <p className="flex items-center gap-2">
                  <MapPin className="size-4" /> {bottle.found_location}
                </p>
              ) : null}
              {bottle.found_notes ? <p>{bottle.found_notes}</p> : null}
            </div>
          </div>
        ) : (
          <div className="rounded-2xl border-2 border-danger bg-red-50 p-4 text-sm text-danger">
            <div className="flex items-center gap-2 font-semibold uppercase tracking-[0.16em]">
              <AlertTriangle className="size-4" /> Still on the loose
            </div>
            <p className="mt-2">No confirmed sighting logged yet.</p>
          </div>
        )}
      </div>
    </article>
  );
}
