/**
 * Developer-only page for checking design tokens by eye.
 * Open /dev/tokens while running `pnpm dev`. Shows a 404 in production.
 */
import { notFound } from 'next/navigation';
import { colors } from '@/config/tokens';

export default function TokensPage() {
  if (process.env.NODE_ENV === 'production') notFound();

  return (
    <main className='mx-auto max-w-[390px] space-y-6 p-4'>
      <h1 className='text-title font-semibold'>Design tokens</h1>

      <section className='space-y-2'>
        <h2 className='text-heading font-semibold'>Colour</h2>
        <ul className='grid grid-cols-3 gap-2'>
          {Object.entries(colors).map(([name, hex]) => (
            <li
              key={name}
              className='rounded-card border border-line bg-card p-2'>
              <div
                className='h-10 rounded-button border border-line'
                style={{ backgroundColor: hex }}
              />
              <p className='mt-1 text-caption font-semibold'>{name}</p>
              <p className='text-caption text-muted'>{hex}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className='space-y-2'>
        <h2 className='text-heading font-semibold'>Type</h2>
        <p className='text-title font-semibold'>Title 24/32 semibold</p>
        <p className='text-heading font-semibold'>Heading 18/24 semibold</p>
        <p className='text-body'>Body 16/24 regular</p>
        <p className='text-caption'>Caption 13/20 regular</p>
        <p className='text-amount font-bold'>Ksh 12,500</p>
      </section>

      <section className='space-y-3'>
        <h2 className='text-heading font-semibold'>Shape and depth</h2>
        <div className='rounded-card bg-card p-4 shadow-raised'>
          Card: radius 12, raised shadow
        </div>
        <button
          type='button'
          className='min-h-touch w-full rounded-button bg-primary font-semibold text-white'>
          Button: radius 10, 48 px high
        </button>
        <div className='rounded-sheet bg-card p-4 shadow-overlay'>
          Sheet: radius 20, overlay shadow
        </div>
      </section>
    </main>
  );
}
