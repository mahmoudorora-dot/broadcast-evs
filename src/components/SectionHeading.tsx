const SectionHeading = ({ number, label, title, description }: { number: string; label: string; title: string; description?: string }) => (
  <div className="mb-10 max-w-3xl">
    <p className="section-label"><span className="text-muted-foreground">{number} /</span> {label}</p>
    <h2 className="section-title">{title}</h2>
    {description && <p className="mt-4 text-muted-foreground leading-relaxed">{description}</p>}
  </div>
);
export default SectionHeading;
