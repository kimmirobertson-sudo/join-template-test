import { hero, officeInfo } from "../data/content";
import { Button } from "./Button";
import { Reveal } from "./Reveal";
import heroPhoto from "../assets/images/hero-team-photo.jpg";
import heroBgTexture from "../assets/images/hero-bg-texture.jpg";
import oneLogo from "../assets/images/one-logo.svg";

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden rounded-b-[50px] bg-brand-black py-20 md:py-28"
    >
      <img
        src={heroBgTexture}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover"
        loading="eager"
      />

      <div className="relative mx-auto flex max-w-[1440px] flex-col items-center gap-12 px-6 md:flex-row md:items-center md:gap-10 md:px-10 lg:gap-20 lg:px-16">
        <Reveal className="flex flex-col items-start gap-6 text-left md:w-1/2" as="div">
          <p className="font-eyebrow text-base tracking-[0.08em] text-brand-gold md:text-lg">
            {hero.eyebrow.toUpperCase()}
          </p>

          <h1 className="flex flex-nowrap items-center gap-3 text-4xl font-black uppercase leading-tight text-white sm:gap-4 sm:text-6xl lg:text-7xl xl:text-[76px]">
            <span className="shrink-0 whitespace-nowrap">{hero.headlineStart}</span>
            <img src={oneLogo} alt="ONE" className="h-[0.8em] w-auto shrink-0 aspect-[183/63]" />
          </h1>

          <p className="max-w-xl text-lg font-bold leading-snug text-white sm:text-xl">
            {hero.subhead}
          </p>

          <p className="max-w-xl text-base leading-relaxed text-white/75">
            {hero.bodyIntro.map((segment, index) => (
              <span key={index} className={segment.emphasis ? "font-black" : undefined}>
                {segment.text}
              </span>
            ))}
          </p>

          <p className="max-w-xl text-base font-black italic leading-relaxed text-white/75">{hero.bodyClosing}</p>

          <div className="flex flex-col items-start gap-4 pt-2">
            <Button href={officeInfo.joinFormUrl}>{hero.cta}</Button>
          </div>
        </Reveal>

        <Reveal delay={150} className="flex w-full justify-center md:w-1/2" as="div">
          <div className="relative aspect-square w-64 max-w-full sm:w-80 md:w-72 lg:w-[420px]">
            <img
              src={heroPhoto}
              alt="The Realty ONE Group Insight team celebrating together"
              className="h-full w-full rounded-full border-4 border-brand-gold object-cover shadow-[0px_12px_36px_0px_rgba(0,0,0,0.75)]"
              width={420}
              height={420}
              loading="eager"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
