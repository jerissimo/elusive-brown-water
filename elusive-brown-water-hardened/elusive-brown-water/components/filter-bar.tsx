'use client';

import { Search } from 'lucide-react';
import { Priority } from '@/lib/types';

type Props = {
  query: string;
  setQuery: (value: string) => void;
  priority: 'All' | Priority;
  setPriority: (value: 'All' | Priority) => void;
  status: 'All' | 'Wanted' | 'Found';
  setStatus: (value: 'All' | 'Wanted' | 'Found') => void;
};

const priorities: Array<'All' | Priority> = ['All', 'High', 'Medium', 'Low'];
const statuses: Array<'All' | 'Wanted' | 'Found'> = ['All', 'Wanted', 'Found'];

export function FilterBar({
  query,
  setQuery,
  priority,
  setPriority,
  status,
  setStatus
}: Props) {
  return (
    <section className="poster-frame mt-8 rounded-[24px] border-[5px] border-brandDark p-4 shadow-poster md:p-5">
      <div className="grid gap-4 lg:grid-cols-[1.3fr,0.7fr,0.7fr]">
        <label className="relative block">
          <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.3em] text-brandDark">
            Search the board
          </span>
          <Search className="pointer-events-none absolute left-3 top-[45px] size-4 text-brandDark" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search bottle name or note"
            className="w-full rounded-2xl border-4 border-brandDark bg-paper px-10 py-3 text-sm outline-none ring-0 transition focus:border-brand"
          />
        </label>

        <label className="block">
          <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.3em] text-brandDark">
            Priority
          </span>
          <select
            value={priority}
            onChange={(event) => setPriority(event.target.value as 'All' | Priority)}
            className="w-full rounded-2xl border-4 border-brandDark bg-paper px-4 py-3 text-sm outline-none focus:border-brand"
          >
            {priorities.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.3em] text-brandDark">
            Status
          </span>
          <select
            value={status}
            onChange={(event) => setStatus(event.target.value as 'All' | 'Wanted' | 'Found')}
            className="w-full rounded-2xl border-4 border-brandDark bg-paper px-4 py-3 text-sm outline-none focus:border-brand"
          >
            {statuses.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>
      </div>
    </section>
  );
}
