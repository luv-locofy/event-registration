export function PromoBanner() {
  return (
    <div className="flex items-center justify-between bg-primary px-6 py-4 text-primary-foreground">
      <p data-qa="PB1" className="text-sm font-semibold">Early bird tickets are 20% off until Sunday</p>
      <button type="button" data-qa="PB2" className="rounded-full bg-background px-4 py-1.5 text-xs font-semibold text-foreground">Claim the discount</button>
    </div>
  );
}
