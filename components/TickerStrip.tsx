const items = [
  'Home-cooked food',
  'Bingo & disco bingo',
  'Interactive darts',
  'Live music',
  'Real ale',
  'Dog friendly',
];

export default function TickerStrip() {
  return (
    <div className="bg-gold text-wine">
      <div className="wrap flex flex-wrap justify-between gap-x-8 gap-y-3 py-4 text-sm font-semibold uppercase tracking-[0.06em]">
        {items.map((i) => (
          <span key={i}>{i}</span>
        ))}
      </div>
    </div>
  );
}
