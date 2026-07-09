import { leadership } from "../data/content";
import { Reveal } from "./Reveal";
import leadershipPhoto from "../assets/images/leadership-photo.jpg";

export function LocalLeadership() {
  return (
    <section id="leadership" className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-16">
        <Reveal as="h2" className="mb-12 text-3xl font-black leading-tight text-brand-black sm:text-4xl md:mb-16 md:text-5xl">
          {leadership.heading}
        </Reveal>

        <div className="flex flex-col items-center gap-10 text-center md:flex-row md:items-start md:gap-12 md:text-left lg:gap-16">
          <Reveal as="div" className="shrink-0">
            <img
              src={leadershipPhoto}
              alt={`${leadership.name}, ${leadership.title}`}
              className="h-44 w-44 rounded-full border-4 border-brand-gold object-cover shadow-[0px_10px_24px_0px_rgba(0,0,0,0.15)] sm:h-56 sm:w-56 lg:h-64 lg:w-64"
              loading="lazy"
            />
          </Reveal>

          <Reveal delay={150} as="div" className="flex max-w-2xl flex-col gap-4">
            <div>
              <h3 className="text-2xl font-black text-brand-black">{leadership.name}</h3>
              <p className="font-eyebrow text-base tracking-wide text-brand-gold">{leadership.title}</p>
            </div>

            <p className="text-lg font-bold leading-snug text-brand-black/85">
              “{leadership.welcomeNote}”
            </p>

            <p className="text-[15px] leading-relaxed text-brand-black/70">{leadership.bio}</p>

            <p className="font-bold uppercase text-brand-gold">{leadership.teamStats}</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
