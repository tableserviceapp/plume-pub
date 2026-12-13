import type { Metadata } from 'next';
import Hero from '@/components/Hero';
import TickerStrip from '@/components/TickerStrip';
import Menu from '@/components/Menu';
import WhatsOn from '@/components/WhatsOn';
import AskMable from '@/components/AskMable';
import OurStory from '@/components/OurStory';
import OnTap from '@/components/OnTap';
import Garden from '@/components/Garden';
import BookTable from '@/components/BookTable';
import FindUs from '@/components/FindUs';

export const metadata: Metadata = {
  alternates: { canonical: '/' },
};

export default function Home() {
  return (
    <main>
      <Hero />
      <TickerStrip />
      <Menu />
      <WhatsOn />
      <AskMable />
      <OurStory />
      <OnTap />
      <Garden />
      <BookTable />
      <FindUs />
    </main>
  );
}
