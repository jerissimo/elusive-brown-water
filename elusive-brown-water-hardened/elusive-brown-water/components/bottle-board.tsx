'use client';

import { useMemo, useState } from 'react';
import { Bottle, Priority } from '@/lib/types';
import { BottleCard } from './bottle-card';
import { FilterBar } from './filter-bar';

export function BottleBoard({ bottles }: { bottles: Bottle[] }) {
  const [query, setQuery] = useState('');
  const [priority, setPriority] = useState<'All' | Priority>('All');
  const [status, setStatus] = useState<'All' | 'Wanted' | 'Found'>('All');

  const filtered = useMemo(() => {
    const priorityRank = { High: 0, Medium: 1, Low: 2 } as const;

    return bottles
      .filter((bottle) => {
        const matchesQuery =
          bottle.name.toLowerCase().includes(query.toLowerCase()) ||
          bottle.notes?.toLowerCase().includes(query.toLowerCase()) ||
          false;
        const matchesPriority = priority === 'All' || bottle.priority === priority;
        const matchesStatus =
          status === 'All' || (status === 'Found' ? bottle.found : !bottle.found);

        return matchesQuery && matchesPriority && matchesStatus;
      })
      .sort((a, b) => {
        const priorityDiff = priorityRank[a.priority] - priorityRank[b.priority];
        if (priorityDiff !== 0) return priorityDiff;
        return a.name.localeCompare(b.name);
      });
  }, [bottles, priority, query, status]);

  return (
    <>
      <FilterBar
        query={query}
        setQuery={setQuery}
        priority={priority}
        setPriority={setPriority}
        status={status}
        setStatus={setStatus}
      />

      <div className="mt-4 flex items-center justify-between gap-4 px-1 text-sm text-brandDark">
        <p>
          Showing <strong>{filtered.length}</strong> bottle{filtered.length === 1 ? '' : 's'}
        </p>
        <p>
          High priority: <strong>{bottles.filter((item) => item.priority === 'High').length}</strong>
        </p>
      </div>

      <section className="mt-6 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((bottle) => (
          <BottleCard key={bottle.id} bottle={bottle} />
        ))}
      </section>

      {!filtered.length ? (
        <section className="poster-frame mt-8 rounded-[24px] border-[5px] border-brandDark p-8 text-center shadow-poster">
          <h3 className="font-display text-3xl font-black uppercase">No matches found</h3>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-brandDark">
            Try a broader search, switch the priority filter, or reset the found status.
          </p>
        </section>
      ) : null}
    </>
  );
}
