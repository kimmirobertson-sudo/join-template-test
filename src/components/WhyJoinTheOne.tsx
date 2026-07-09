import { whyJoin } from "../data/content";
import { Button } from "./Button";
import { Reveal } from "./Reveal";

const images = import.meta.glob<{ default: string }>("../assets/images/pillar-*.jpg", { eager: true });

function resolveImage(name: string) {
  return images[`../assets/images/${name}`]?.default ?? "";
}

export function WhyJoinTheOne() {
  return (
    <section id="why-join" className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-16">
        <Reveal as="div" className="mx-auto max-w-2xl text-center">
          <p className="font-eyebrow text-base tracking-[0.08em] text-brand-gold md:text-lg">
            {whyJoin.eyebrow.toUpperCase()}
          </p>
          <h2 className="mt-3 text-3xl font-black leading-tight text-brand-black sm:text-4xl md:text-5xl">
            {whyJoin.heading}
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-12 md:grid-cols-3 md:gap-8 lg:gap-12">
          {whyJoin.pillars.map((pillar, index) => (
            <Reveal key={pillar.title} delay={index * 120} as="article" className="flex flex-col gap-5">
              <div className="overflow-hidden rounded-2xl">
                <img
                  src={resolveImage(pillar.image)}
                  alt=""
                  className="aspect-[4/3] w-full object-cover transition-transform duration-500 ease-brand hover:scale-105"
                  loading="lazy"
                />
              </div>
              <h3 className="text-2xl font-black leading-snug text-brand-black">{pillar.title}</h3>
              <p className="text-[15px] leading-relaxed text-brand-black/70">{pillar.body}</p>
              {pillar.cta && (
                <Button href="#" className="mt-auto self-start px-6 py-3 text-sm">
                  {pillar.cta}
                </Button>
              )}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
