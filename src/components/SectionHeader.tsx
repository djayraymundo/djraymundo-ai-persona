type Props = { index: string; label: string; title: string; intro?: string };

const SectionHeader = ({ index, label, title, intro }: Props) => (
  <div className="mb-12 max-w-2xl">
    <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
      <span className="text-primary">{index}</span> / {label}
    </p>
    <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
    {intro && <p className="mt-4 text-lg text-muted-foreground">{intro}</p>}
  </div>
);

export default SectionHeader;
