import React from 'react';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';

const sampleListings = [
  { id: 1, title: 'Cozy studio near downtown', description: 'Perfect for short stays — 1 bed, 1 bath', imageUrl: '/assets/images/placeholder-property.svg' },
  { id: 2, title: 'Bright apartment with balcony', description: '2 beds, great light, fast Wi-Fi' },
  { id: 3, title: 'Modern loft', description: 'Open plan, great for photoshoots' }
];

export default function Home() {
  return (
    <main className='p-6'>
      <header className='mb-6'>
        <h1 className='text-2xl font-bold'>ALX Listing App — Demo</h1>
        <p className='text-gray-600'>Examples of reusable Card + Button components</p>
      </header>

      <section className='mb-6'>
        <Button label='Top level button' onClick={() => alert('Top-level button clicked')} className='mr-2' />
      </section>

      <section className='grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'>
        {sampleListings.map((l) => (
          <Card
            key={String(l.id)}
            id={String(l.id)}
            title={l.title}
            description={l.description}
            imageUrl={l.imageUrl}
          />
        ))}
      </section>
    </main>
  );
}
