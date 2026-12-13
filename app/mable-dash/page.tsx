import type { Metadata } from 'next';
import MableDashGame from '@/components/MableDashGame';

export const metadata: Metadata = {
  title: "Mable's Sausage Dash",
  description:
    "A free browser game from The Plume of Feathers, Ickleford. Help Mable the pub dog grab sausages across the beer garden before the chef notices.",
  alternates: { canonical: '/mable-dash' },
  openGraph: {
    title: "Mable's Sausage Dash",
    description:
      "A free game from the Plume of Feathers, Ickleford. Help Mable grab sausages before the chef notices.",
    url: '/mable-dash',
  },
};

export default function MableDashPage() {
  return (
    <main className="fixed inset-0 overflow-hidden bg-wine-ink text-cream">
      <MableDashGame />
    </main>
  );
}
