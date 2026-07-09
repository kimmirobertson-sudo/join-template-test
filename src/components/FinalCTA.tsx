import { finalCta, officeInfo } from "../data/content";
import { Button } from "./Button";
import { Reveal } from "./Reveal";
import bgImage from "../assets/images/final-cta-bg.jpg";

export function FinalCTA() {
  return (
    <section className="relative overflow-hidden bg-brand-black py-24 md:py-32">
      <img
        src={bgImage}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover"
        loading="lazy"
      />
      <Reveal
        as="div"
        className="relative mx-auto flex max-w-2xl flex-col items-center gap-6 px-6 text-center"
      >
        <h2 className="text-3xl font-black leading-tight text-white sm:text-4xl md:text-5xl">
          {finalCta.headlineStart}
          <span className="text-brand-gold">{finalCta.headlineEmphasis}</span>
        </h2>
        <p className="text-base leading-relaxed text-white/85 md:text-lg">{finalCta.body}</p>
        <Button href={officeInfo.joinFormUrl} className="mt-2">
          {finalCta.cta}
        </Button>
      </Reveal>
    </section>
  );
}
