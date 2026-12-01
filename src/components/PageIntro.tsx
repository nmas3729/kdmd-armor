export default function PageIntro({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <section className="bg-navy pb-16 pt-36 text-white sm:pb-20 sm:pt-44">
      <div className="mx-auto max-w-[1440px] px-5 lg:px-10">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="editorial-heading mt-5 max-w-4xl text-5xl leading-[1.05] sm:text-6xl lg:text-7xl">{title}</h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-white/70">{description}</p>
      </div>
    </section>
  );
}
