type Props = { title: string; intro?: string };

const SectionHeader = ({ title, intro }: Props) => (
  <div className="mb-10 max-w-2xl">
    <h2 className="text-3xl font-extrabold leading-tight tracking-[-0.03em] sm:text-[2.6rem]">{title}</h2>
    {intro && <p className="mt-3 text-[17px] text-muted-foreground">{intro}</p>}
  </div>
);

export default SectionHeader;
