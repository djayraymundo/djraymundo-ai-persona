type Props = { title: string; intro?: string };

const SectionHeader = ({ title, intro }: Props) => (
  <div className="mb-12 max-w-2xl">
    <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
    {intro && <p className="mt-4 text-lg text-muted-foreground">{intro}</p>}
  </div>
);

export default SectionHeader;
