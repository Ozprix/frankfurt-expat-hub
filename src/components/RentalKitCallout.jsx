import React from 'react';
import { ArrowRight } from '@/lib/icons';
import { rentalKitFor } from '@/utils/rentalKitLinks';

// Keep this contextual and secondary to the main free checklist.
export default function RentalKitCallout({ variant = 'general' }) {
  const { title, description, label, href } = rentalKitFor(variant);
  return (
    <aside aria-label={title} className="rounded-2xl border border-[#a8c9bd] bg-[#edf6f1] p-5 sm:p-6">
      <p className="text-xs font-black uppercase tracking-[0.14em] text-[#0f675b]">Free tool · no account needed</p>
      <h2 className="mt-2 text-xl font-black text-[#163d35]">{title}</h2>
      <p className="mt-2 text-sm leading-relaxed text-[#435c55]">{description}</p>
      <a href={href} className="mt-3 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-[#0f675b] underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">
        {label}<ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0" />
      </a>
    </aside>
  );
}
