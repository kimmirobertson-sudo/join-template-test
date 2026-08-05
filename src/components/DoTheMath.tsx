import { doTheMath } from "../data/content";
import { Button } from "./Button";
import { Reveal } from "./Reveal";
import bgTexture from "../assets/images/market-bg-texture.jpg";

const images = import.meta.glob<{ default: string }>("../assets/images/math-*.jpg", { eager: true });

function resolveImage(name: string) {
  return images[`../assets/images/${name}`]?.default ?? "";
}

export function DoTheMath() {
  return (
    <section id="do-the-math" className="relative overflow-hidden bg-brand-gold py-20 md:py-28">
      <img
        src={bgTexture}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover"
        loading="lazy"
      />

      <div className="relative mx-auto flex max-w-[1440px] flex-col items-center gap-14 px-6 md:gap-16 md:px-10 lg:px-16">
        <Reveal as="div" className="mx-auto max-w-2xl text-center">
          <p className="font-eyebrow text-base tracking-[0.08em] text-brand-black md:text-lg">
            {doTheMath.eyebrow.toUpperCase()}
          </p>
          <h2 className="mt-3 text-3xl font-black leading-tight text-brand-black sm:text-4xl md:text-5xl">
            {doTheMath.heading}
          </h2>
          <p className="mt-5 text-base leading-relaxed text-brand-black/85">
            {doTheMath.description.map((segment, index) => (
              <span key={index} className={segment.emphasis ? "font-black italic" : undefined}>
                {segment.text}
              </span>
            ))}
          </p>
        </Reveal>

        <div className="flex w-full max-w-4xl flex-col gap-10 md:gap-12">
          {doTheMath.cards.map((card, index) => (
            <Reveal
              key={card.image}
              delay={index * 120}
              as="article"
              className="flex flex-col gap-6 md:flex-row md:items-center md:gap-10"
            >
              <img
                src={resolveImage(card.image)}
                alt=""
                style={card.imagePosition ? { objectPosition: card.imagePosition } : undefined}
                className="aspect-[16/9] w-full shrink-0 rounded-[30px] object-cover shadow-[0px_3px_4px_0px_rgba(164,135,57,0.41)] md:w-[356px]"
                loading="lazy"
              />
              <div className="flex flex-col gap-4">
                <h3 className="text-2xl font-black uppercase leading-snug text-brand-black sm:text-[28px]">
                  {card.title.map((segment, i) => (
                    <span key={i} className={segment.emphasis ? "italic" : undefined}>
                      {segment.text}
                    </span>
                  ))}
                </h3>
                <p className="text-base leading-relaxed text-brand-black/75">{card.body}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Button href="#" variant="light">
          {doTheMath.cta}
        </Button>
      </div>
    </section>
  );
}
