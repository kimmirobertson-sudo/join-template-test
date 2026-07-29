import { resources } from "../data/content";
import { Button } from "./Button";
import { Reveal } from "./Reveal";

const images = import.meta.glob<{ default: string }>("../assets/images/resource-*.jpg", { eager: true });

function resolveImage(name: string) {
  return images[`../assets/images/${name}`]?.default ?? "";
}

export function ResourcesMomentum() {
  return (
    <section className="bg-white pt-20 pb-10 md:pt-28 md:pb-14">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-16">
        <Reveal as="h2" className="mx-auto mb-12 text-center text-3xl font-black leading-tight text-brand-black sm:text-4xl md:mb-16 md:text-5xl">
          {resources.eyebrow}
        </Reveal>

        <div className="grid gap-8 md:grid-cols-2">
          {resources.cards.map((card, index) => (
            <Reveal
              key={card.title}
              delay={index * 120}
              as="article"
              className="flex flex-col gap-5 rounded-[20px] bg-white p-8 shadow-[0px_10px_34px_0px_rgba(0,0,0,0.11)]"
            >
              <img
                src={resolveImage(card.image)}
                alt=""
                className="aspect-[16/9] w-full rounded-2xl object-cover"
                loading="lazy"
              />
              <h3 className="text-2xl font-black leading-snug text-brand-black">{card.title}</h3>
              <p className="text-[15px] leading-relaxed text-brand-black/75">{card.body}</p>
              <Button href={card.href} className="mt-auto self-start">
                {card.cta}
              </Button>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
