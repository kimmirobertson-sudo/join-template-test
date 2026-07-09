import { localMarket } from "../data/content";
import { Reveal } from "./Reveal";
import marketPhoto from "../assets/images/market-photo.jpg";
import marketBgTexture from "../assets/images/market-bg-texture.jpg";

export function LocalMarketAdvantage() {
  return (
    <section id="local-market" className="relative overflow-hidden bg-brand-gold py-20 md:py-28">
      <img
        src={marketBgTexture}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover"
        loading="lazy"
      />

      <div className="relative mx-auto max-w-[1440px] px-6 md:px-10 lg:px-16">
        <div className="flex flex-col gap-12 md:flex-row md:items-start md:gap-10 lg:gap-16">
          <Reveal as="div" className="flex flex-col gap-7 md:w-3/5">
            <p className="font-eyebrow text-sm tracking-[0.08em] text-brand-black md:text-base">
              {localMarket.eyebrow.toUpperCase()}
            </p>
            <h2 className="max-w-xl text-3xl font-black leading-tight text-brand-black sm:text-4xl md:text-5xl">
              {localMarket.heading}
            </h2>

            <div className="flex gap-6 sm:gap-8">
              {localMarket.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="flex aspect-square w-36 shrink-0 flex-col items-center justify-center rounded-full border-4 border-white bg-transparent p-2 text-center sm:w-44"
                >
                  <p className="text-4xl font-black text-brand-black sm:text-[45px]">{stat.value}</p>
                  <p className="mt-1.5 max-w-[100px] text-[11px] font-bold uppercase tracking-wide text-brand-black/70 sm:text-xs">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            <p className="max-w-xl text-base leading-relaxed text-brand-black/85">
              {localMarket.description}
            </p>

            <div className="flex flex-col gap-3">
              <p className="font-eyebrow text-sm tracking-[0.08em] text-brand-black/70 md:text-base">SERVING</p>
              <div className="flex flex-wrap gap-2.5">
                {localMarket.serviceAreas.map((area) => (
                  <span
                    key={area}
                    className="rounded-full bg-white px-4 py-2 text-sm font-black text-[#A48739] shadow-[0px_3px_8px_0px_rgba(164,135,57,0.34)]"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>

            <p className="text-sm text-brand-black/60">
              <span className="font-black">{localMarket.awards}</span>{" "}
              <span className="font-light italic">{localMarket.awardsSource}</span>
            </p>
          </Reveal>

          <Reveal delay={150} as="div" className="md:w-2/5">
            <img
              src={marketPhoto}
              alt="Downtown Toronto skyline overlooking Lake Ontario"
              className="aspect-[4/5] w-full rounded-2xl object-cover shadow-[0px_8px_40px_0px_rgba(107,89,48,0.4)]"
              loading="lazy"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
