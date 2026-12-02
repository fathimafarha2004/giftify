import React from 'react';
import { GiftFinderContent } from '../components/GiftFinderModal';

export default function GiftFinderPage() {
  return (
    <section className="section-sm">
      <div className="container max-w-5xl">
        <div className="card p-6 sm:p-10">
          <GiftFinderContent />
        </div>
      </div>
    </section>
  );
}
