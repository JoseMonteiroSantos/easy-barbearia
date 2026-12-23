"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, CalendarDays, MapPin } from "lucide-react";

import { Razor, Trimmer } from "./HeroTools.";

const BOOKING_URL = "https://sites.appbarber.com.br/ousebarbearialt-0vas";

const GRAIN =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

function Logo({ alt = "" }: { alt?: string }) {
  return (
    <Image
      src="/images/logo-white.png"
      alt={alt}
      width={1254}
      height={1254}
      sizes="(min-width: 1024px) 720px, 85vw"
      loading="eager"
      className="h-full w-full select-none object-contain"
    />
  );
}

type HeroProps = {
  /** Foto ou vídeo real, no futuro. Ex.: <Image fill src="..." alt="" className="object-cover" /> */
  media?: ReactNode;
};

export default function Hero({ media }: HeroProps) {
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const el = root.current;
    if (!el) return;

    const q = gsap.utils.selector(el);
    const mm = gsap.matchMedia();

    mm.add(
      {
        motion: "(prefers-reduced-motion: no-preference)",
        cinema: "(min-width: 1024px) and (min-height: 620px)",
      },
      (context) => {
        const { motion, cinema } = context.conditions as {
          motion: boolean;
          cinema: boolean;
        };
        // Sem animação: a marcação padrão já mostra a logo completa, sem ferramentas.
        if (!motion) return;

        // Entrada
        gsap
          .timeline({ defaults: { ease: "power3.out" } })
          .from(q(".js-bg"), { autoAlpha: 0, duration: 1.6 })
          .from(q(".js-light"), { autoAlpha: 0, scaleY: 0.3, transformOrigin: "50% 0%", duration: 1.6 }, 0.2)
          .from(q(".js-logo"), { autoAlpha: 0, scale: 1.18, duration: 1.8, ease: "expo.out" }, 0.2)
          .from(q(".js-line"), { yPercent: 115, duration: 1, stagger: 0.14 }, 0.4)
          .from(q(".js-fade"), { autoAlpha: 0, y: 18, duration: 0.7, stagger: 0.1 }, 0.9);

        // Golpe em X: ferramentas e máscaras saem do mesmo valor, por isso ficam sincronizadas
        const [top] = q(".js-top");
        const [bottom] = q(".js-bottom");
        const [a] = q(".js-trimmer");
        const [b] = q(".js-razor");
        const p = { t: -60 };
        const render = () => {
          const k = p.t * 2;
          gsap.set(top, { clipPath: `polygon(0% 0%, ${k}% 0%, 0% ${k}%)` });
          gsap.set(bottom, { clipPath: `polygon(100% 0%, ${100 - k}% 0%, 100% ${k}%)` });
          gsap.set(a, { xPercent: p.t, yPercent: p.t });
          gsap.set(b, { xPercent: -p.t, yPercent: p.t });
        };
        render();
        gsap.set(q(".js-ghost"), { opacity: 0.18 });
        gsap.set([a, b], { autoAlpha: 0 });

        const reveal = gsap.timeline({
          delay: cinema ? 0 : 0.9,
          scrollTrigger: cinema
            ? { trigger: q(".js-stage")[0], start: "top top", end: "+=180%", pin: true, scrub: 0.6, anticipatePin: 1 }
            : undefined,
        });
        const move = (t: number, duration: number, ease: string, at?: number | string) =>
          reveal.to(p, { t, duration, ease, onUpdate: render }, at);

        // Armar o golpe
        reveal.to([a, b], { autoAlpha: 1, duration: 0.3 }, 0);
        move(0, 0.8, "power3.out", 0);
        move(-14, 0.5, "sine.inOut");
        // Primeiro golpe até o cruzamento
        reveal.to(q(".js-trail"), { opacity: 1, duration: 0.2 }, ">");
        move(50, 0.8, "expo.in", "<");
        reveal
          // Impacto
          .addLabel("hit")
          .fromTo(q(".js-flash"), { opacity: 0, scale: 0.2 }, { opacity: 1, scale: 1, duration: 0.15, immediateRender: false }, "hit")
          .to(q(".js-flash"), { opacity: 0, scale: 1.5, duration: 0.7, ease: "power2.out" }, "hit+=0.15")
          .fromTo(q(".js-slash"), { scaleX: 0, opacity: 1 }, { scaleX: 1, duration: 0.35, ease: "expo.out" }, "hit")
          .to(q(".js-slash"), { opacity: 0, duration: 0.8 }, "hit+=0.5")
          .to(q(".js-mark"), { keyframes: { x: [0, -14, 11, -7, 4, 0], y: [0, 8, -7, 4, -2, 0] }, duration: 0.5 }, "hit");
        // O corte atravessa e revela a logo inteira
        move(150, 1, "power2.inOut", "hit+=0.3");
        reveal
          .to([a, b], { autoAlpha: 0, duration: 0.5 }, "<0.4")
          .to(q(".js-trail"), { opacity: 0, duration: 0.4 }, "<0.3")
          .to(q(".js-ghost"), { opacity: 0, duration: 0.3 })
          // Final: ferramentas saem de cena e só a logo fica em destaque
          .addLabel("lock")
          .to(q(".js-mark"), { scale: 1.12, duration: 1.2, ease: "power2.inOut" }, "lock")
          .fromTo(q(".js-halo"), { opacity: 0.15 }, { opacity: 1, duration: 1.2 }, "lock")
          .fromTo(q(".js-rule"), { scaleX: 0 }, { scaleX: 1, duration: 1.2 }, "lock")
          .fromTo(q(".js-sweep"), { xPercent: -70 }, { xPercent: 70, duration: reveal.duration() }, 0)
          .to({}, { duration: 0.4 });

        if (!cinema) reveal.timeScale(1.4);
      },
      el,
    );

    return () => mm.revert();
  }, []);

  return (
    <section ref={root} id="inicio" aria-labelledby="hero-title" className="relative overflow-hidden bg-[#0c0c0c] text-[#deded9]">
      <div className="js-stage relative flex min-h-svh flex-col overflow-hidden bg-[#0c0c0c] pt-[76px] lg:pt-[86px]">
        {/* Ambiente */}
        <div aria-hidden="true" className="js-bg pointer-events-none absolute inset-0">
          {media && <div className="absolute inset-0 opacity-25 grayscale">{media}</div>}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_72%_40%,#1c1c1c_0%,#141414_35%,#0c0c0c_72%)]" style={{ opacity: media ? 0.82 : 1 }} />
          <div className="js-light absolute -top-10 left-[25%] h-full w-[95%] bg-[conic-gradient(from_155deg_at_50%_0%,transparent_0deg,rgba(222,222,217,0.11)_25deg,transparent_50deg)] blur-2xl lg:left-[38%] lg:w-[68%]" />
          <div className="js-sweep absolute inset-0 bg-[linear-gradient(105deg,transparent_42%,rgba(197,197,193,0.07)_50%,transparent_58%)]" />
          <div className="absolute inset-x-0 bottom-0 h-1/3 bg-[linear-gradient(to_top,#0c0c0c,transparent)]" />
          <div className="absolute inset-0 opacity-[0.07] mix-blend-screen" style={{ backgroundImage: GRAIN }} />
        </div>

        <div className="site-container relative grid flex-1 content-center items-center gap-6 py-8 lg:grid-cols-12 lg:gap-4">
          {/* Logo protagonista */}
          <div className="relative flex justify-center lg:order-2 lg:col-span-7 lg:justify-end">
            <div className="js-logo relative aspect-square w-[min(86vw,44svh,430px)] lg:w-[min(100%,calc(100svh-170px),720px)]">
              <div className="js-mark absolute inset-0">
                <div aria-hidden="true" className="js-halo absolute inset-[4%] rounded-full bg-[radial-gradient(circle,rgba(197,197,193,0.14),transparent_68%)]" />
                <div aria-hidden="true" className="js-ghost absolute inset-0 opacity-0">
                  <Logo />
                </div>
                <div className="js-top absolute inset-0 [clip-path:inset(0_0_50%_0)]">
                  <Logo alt="Silva's Barbearia" />
                </div>
                <div aria-hidden="true" className="js-bottom absolute inset-0 [clip-path:inset(50%_0_0_0)]">
                  <Logo />
                </div>
              </div>

              <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-10">
                <div className="absolute inset-0 rotate-45"><span className="js-slash absolute left-[-10%] top-1/2 h-0.5 w-[120%] scale-x-0 bg-[linear-gradient(to_right,transparent,#ffffff,transparent)] shadow-[0_0_20px_4px_rgba(222,222,217,0.5)]" /></div>
                <div className="absolute inset-0 -rotate-45"><span className="js-slash absolute left-[-10%] top-1/2 h-0.5 w-[120%] scale-x-0 bg-[linear-gradient(to_right,transparent,#ffffff,transparent)] shadow-[0_0_20px_4px_rgba(222,222,217,0.5)]" /></div>
                <span className="js-flash absolute inset-[15%] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.75),transparent_65%)] opacity-0 mix-blend-screen" />
              </div>
              <div aria-hidden="true" className="js-trimmer pointer-events-none invisible absolute inset-0 z-20 opacity-0">
                <div className="absolute left-0 top-0 w-[54%] -translate-x-1/2 -translate-y-1/2">
                  <div className="js-tool relative rotate-45 drop-shadow-[0_24px_24px_rgba(0,0,0,0.8)]">
                    <span className="js-trail absolute right-[70%] top-[32%] h-[36%] w-full bg-[linear-gradient(to_right,transparent,rgba(222,222,217,0.7))] opacity-0 blur-md" />
                    <div className="relative">
                      <Trimmer />
                    </div>
                  </div>
                </div>
              </div>
              <div aria-hidden="true" className="js-razor pointer-events-none invisible absolute inset-0 z-20 opacity-0">
                <div className="absolute left-full top-0 w-[54%] -translate-x-1/2 -translate-y-1/2">
                  <div className="js-tool relative -rotate-45 drop-shadow-[0_24px_24px_rgba(0,0,0,0.8)]">
                    <span className="js-trail absolute left-[70%] top-[32%] h-[36%] w-full bg-[linear-gradient(to_left,transparent,rgba(222,222,217,0.7))] opacity-0 blur-md" />
                    <div className="relative">
                      <Razor />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Mensagem */}
          <div className="relative z-10 text-center lg:order-1 lg:col-span-5 lg:self-end lg:pb-[4vh] lg:text-left">
            <h1 id="hero-title" className="font-display text-[clamp(2.4rem,11vw,3.6rem)] font-extrabold leading-[0.98] tracking-[-0.05em] lg:text-[clamp(3rem,min(5.6vw,10vh),5.6rem)]">
              <span className="block overflow-hidden pb-[0.06em]">
                <span className="js-line block">Mais que um corte.</span>
              </span>
              <span className="block overflow-hidden pb-[0.1em]">
                <span className="js-line block font-medium text-[#c5c5c1]">Uma identidade.</span>
              </span>
            </h1>

            <p className="js-fade mx-auto mt-4 max-w-sm text-base leading-7 text-[#c5c5c1] lg:mx-0">
              Precisão, estilo e personalidade em cada detalhe.
            </p>

            <div className="js-fade mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start">
              <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" style={{ color: "#0c0c0c" }} className="inline-flex min-h-13 items-center justify-center gap-2 bg-[#deded9] px-6 text-xs font-bold tracking-[0.1em] transition-colors hover:bg-white">
                <CalendarDays size={17} />
                AGENDAR HORÁRIO
              </a>
              <a href="#servicos" style={{ color: "#deded9" }} className="inline-flex min-h-13 items-center justify-center gap-2 border border-white/25 px-6 text-xs font-bold tracking-[0.1em] transition-colors hover:border-[#deded9] hover:bg-white/10">
                CONHECER SERVIÇOS
                <ArrowDown size={16} />
              </a>
            </div>
          </div>
        </div>

        {/* Base */}
        <div className="site-container js-fade relative pb-5">
          <div aria-hidden="true" className="js-rule h-px origin-left bg-[linear-gradient(to_right,#c5c5c1,rgba(197,197,193,0.1))]" />
          <p className="mt-4 flex items-center justify-center gap-2 text-xs text-[#c5c5c1] lg:justify-start">
            <MapPin size={14} />
            Castelo — Belo Horizonte, MG
          </p>
        </div>
      </div>
    </section>
  );
}