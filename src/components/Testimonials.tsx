import { testimonials } from "../data/content";
import { Reveal } from "./Reveal";
import heroBgTexture from "../assets/images/hero-bg-texture.jpg";

const avatars = import.meta.glob<{ default: string }>("../assets/images/avatar-*.jpg", { eager: true });

function resolveAvatar(name: string) {
  return avatars[`../assets/images/${name}`]?.default ?? "";
}

export function Testimonials() {
  return (
    <section id="testimonials" className="relative overflow-hidden bg-brand-black py-20 md:py-28">
      <img
        src={heroBgTexture}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover"
        loading="lazy"
      />

      <div className="relative mx-auto max-w-[1440px] px-6 md:px-10 lg:px-16">
        <Reveal as="div" className="mx-auto max-w-2xl text-center">
          <p className="font-eyebrow text-base tracking-[0.08em] text-brand-gold md:text-lg">
            {testimonials.eyebrow.toUpperCase()}
          </p>
          <h2 className="mt-3 text-3xl font-black leading-tight text-white sm:text-4xl md:text-5xl">
            {testimonials.heading}
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.items.map((item, index) => (
            <Reveal
              key={item.name}
              delay={(index % 3) * 100}
              as="figure"
              className="card-gradient flex flex-col gap-4 p-7 shadow-[0px_6px_20px_0px_rgba(0,0,0,0.8)] transition-transform duration-300 hover:-translate-y-1"
            >
              <span aria-hidden="true" className="text-3xl font-black text-brand-gold">
                “
              </span>
              <blockquote className="flex-1 text-sm leading-relaxed text-white/85">
                {item.quote}
              </blockquote>
              <figcaption className="flex items-center gap-3 pt-2">
                <img
                  src={resolveAvatar(item.avatar)}
                  alt=""
                  className="h-10 w-10 rounded-full object-cover"
                  loading="lazy"
                />
                <div>
                  <p className="text-sm font-bold text-white">{item.name}</p>
                  <p className="text-xs text-brand-gold">{item.tag}</p>
                </div>
              </figcaption>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
