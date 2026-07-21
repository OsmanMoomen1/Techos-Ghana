import { cn } from "@/lib/utils";

export function PageHeader({
  eyebrow,
  title,
  description,
  className,
  backgroundImage,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  className?: string;
  backgroundImage?: string;
}) {
  return (
    <section className={cn("relative isolate overflow-hidden text-white", className)}>
      {backgroundImage ? (
        <>
          <img
            src={backgroundImage}
            alt=""
            className="absolute inset-0 -z-10 h-full w-full object-cover"
          />
          <div className="absolute inset-0 -z-10 bg-brand-navy/70" />
        </>
      ) : (
        <div className="absolute inset-0 -z-10 bg-gradient-hero" />
      )}
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        {eyebrow && (
          <span className="inline-block border-l-2 border-white/70 pl-3 text-xs font-semibold uppercase tracking-[0.2em]">
            {eyebrow}
          </span>
        )}
        <h1 className="mt-4 max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl">
          {title}
        </h1>
        {description && (
          <p className="mt-4 max-w-2xl text-lg text-white/85">{description}</p>
        )}
      </div>
    </section>
  );
}
