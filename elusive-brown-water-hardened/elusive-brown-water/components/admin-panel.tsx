'use client';

import { useMemo, useState } from 'react';
import { Bottle, Priority } from '@/lib/types';
import { deleteBottle, saveBottle, signOut } from '@/app/admin/actions';

type DraftBottle = Omit<Bottle, 'id'> & { id?: string };

const emptyDraft: DraftBottle = {
  name: '',
  msrp_min: null,
  msrp_max: null,
  priority: 'Low',
  max_buy_price: null,
  notes: '',
  image_url: '',
  found: false,
  found_price: null,
  found_location: '',
  found_notes: '',
  slug: ''
};

export function AdminPanel({ bottles, userEmail }: { bottles: Bottle[]; userEmail: string }) {
  const [selectedId, setSelectedId] = useState<string | 'new'>(bottles[0]?.id ?? 'new');

  const draft = useMemo(() => {
    if (selectedId === 'new') return emptyDraft;
    return bottles.find((item) => item.id === selectedId) ?? emptyDraft;
  }, [bottles, selectedId]);

  return (
    <div className="grid gap-6 xl:grid-cols-[0.9fr,1.1fr]">
      <aside className="poster-frame rounded-[24px] border-[5px] border-brandDark p-4 shadow-poster">
        <div className="flex items-center justify-between gap-3 border-b-2 border-dashed border-brand pb-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-brandDark">Admin board</p>
            <h2 className="font-display text-3xl font-black uppercase">Bottle roster</h2>
            <p className="mt-2 text-sm text-brandDark">Signed in as {userEmail}</p>
          </div>
          <form action={signOut}>
            <button className="rounded-2xl border-4 border-brandDark bg-brand px-4 py-2 text-sm font-bold uppercase tracking-[0.18em] text-paper">
              Sign out
            </button>
          </form>
        </div>

        <button
          type="button"
          onClick={() => setSelectedId('new')}
          className="mt-4 w-full rounded-2xl border-4 border-brandDark bg-paperDark px-4 py-3 text-sm font-black uppercase tracking-[0.16em]"
        >
          Add new bottle
        </button>

        <div className="mt-4 space-y-3">
          {bottles.map((bottle) => (
            <button
              key={bottle.id}
              type="button"
              onClick={() => setSelectedId(bottle.id)}
              className={`w-full rounded-2xl border-4 px-4 py-3 text-left transition ${
                selectedId === bottle.id
                  ? 'border-brandDark bg-paperDark'
                  : 'border-[#b99569] bg-paper hover:border-brand'
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <strong className="font-display text-lg uppercase">{bottle.name}</strong>
                <span className="rounded-full border-2 border-brandDark px-2 py-1 text-[11px] font-bold uppercase tracking-[0.16em]">
                  {bottle.priority}
                </span>
              </div>
              <p className="mt-1 text-sm text-brandDark">Max buy ${bottle.max_buy_price ?? '—'}</p>
            </button>
          ))}
        </div>
      </aside>

      <section className="poster-frame rounded-[24px] border-[5px] border-brandDark p-4 shadow-poster md:p-6">
        <div className="border-b-2 border-dashed border-brand pb-4">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-brandDark">Editing desk</p>
          <h2 className="font-display text-3xl font-black uppercase">
            {selectedId === 'new' ? 'Add bottle' : 'Edit bottle'}
          </h2>
        </div>

        <form key={selectedId} action={saveBottle} className="mt-5 grid gap-4">
          <input type="hidden" name="id" defaultValue={selectedId === 'new' ? '' : draft.id} />
          <div className="grid gap-4 md:grid-cols-2">
            <Field label="Bottle name" name="name" defaultValue={draft.name} required />
            <SelectField label="Priority" name="priority" defaultValue={draft.priority} options={['Low', 'Medium', 'High']} />
            <Field label="MSRP min" name="msrp_min" type="number" defaultValue={draft.msrp_min ?? ''} />
            <Field label="MSRP max" name="msrp_max" type="number" defaultValue={draft.msrp_max ?? ''} />
            <Field label="Max buy price" name="max_buy_price" type="number" defaultValue={draft.max_buy_price ?? ''} />
            <Field label="Image URL" name="image_url" defaultValue={draft.image_url ?? ''} />
          </div>

          <TextareaField label="Bottle notes" name="notes" defaultValue={draft.notes ?? ''} />

          <label className="flex items-center gap-3 rounded-2xl border-4 border-brandDark bg-paper px-4 py-3">
            <input type="checkbox" name="found" defaultChecked={draft.found} className="size-4" />
            <span className="text-sm font-semibold uppercase tracking-[0.16em]">Bottle has been found</span>
          </label>

          <div className="grid gap-4 md:grid-cols-2">
            <Field label="Found price" name="found_price" type="number" defaultValue={draft.found_price ?? ''} />
            <Field label="Found location" name="found_location" defaultValue={draft.found_location ?? ''} />
          </div>
          <TextareaField label="Found notes" name="found_notes" defaultValue={draft.found_notes ?? ''} />

          <div className="flex flex-wrap gap-3 pt-2">
            <button className="rounded-2xl border-4 border-brandDark bg-brand px-5 py-3 text-sm font-black uppercase tracking-[0.16em] text-paper">
              Save bottle
            </button>
          </div>
        </form>

        {selectedId !== 'new' ? (
          <form action={deleteBottle} className="mt-3">
            <input type="hidden" name="id" value={draft.id} />
            <button className="rounded-2xl border-4 border-danger bg-red-50 px-5 py-3 text-sm font-black uppercase tracking-[0.16em] text-danger">
              Delete bottle
            </button>
          </form>
        ) : null}
      </section>
    </div>
  );
}

function Field({ label, name, defaultValue, type = 'text', required = false }: {
  label: string;
  name: string;
  defaultValue?: string | number;
  type?: string;
  required?: boolean;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.28em] text-brandDark">{label}</span>
      <input
        name={name}
        type={type}
        defaultValue={defaultValue}
        required={required}
        className="w-full rounded-2xl border-4 border-brandDark bg-paper px-4 py-3 text-sm outline-none focus:border-brand"
      />
    </label>
  );
}

function TextareaField({ label, name, defaultValue }: { label: string; name: string; defaultValue?: string }) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.28em] text-brandDark">{label}</span>
      <textarea
        name={name}
        defaultValue={defaultValue}
        rows={4}
        className="w-full rounded-2xl border-4 border-brandDark bg-paper px-4 py-3 text-sm outline-none focus:border-brand"
      />
    </label>
  );
}

function SelectField({
  label,
  name,
  defaultValue,
  options
}: {
  label: string;
  name: string;
  defaultValue: Priority;
  options: Priority[];
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.28em] text-brandDark">{label}</span>
      <select
        name={name}
        defaultValue={defaultValue}
        className="w-full rounded-2xl border-4 border-brandDark bg-paper px-4 py-3 text-sm outline-none focus:border-brand"
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  );
}
