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

        // Revelação: cada ferramenta se move junto com a borda da máscara
        gsap.set(q(".js-top"), { clipPath: "inset(0% 100% 50% 0%)" });
        gsap.set(q(".js-bottom"), { clipPath: "inset(50% 0% 0% 100%)" });
        gsap.set(q(".js-ghost"), { opacity: 0.22 });
        gsap.set(q(".js-trimmer"), { xPercent: -170, autoAlpha: 1 });
        gsap.set(q(".js-razor"), { xPercent: 220, autoAlpha: 1 });

        const reveal = gsap.timeline({
          defaults: { ease: "none" },
          delay: cinema ? 0 : 0.9,
          scrollTrigger: cinema
            ? {
                trigger: q(".js-stage")[0],
                start: "top top",
                end: "+=220%",
                pin: true,
                scrub: 0.8,
                anticipatePin: 1,
              }
            : undefined,
        });

        reveal
          // 1ª passagem: máquina, da esquerda para a direita
          .to(q(".js-trimmer"), { xPercent: 0, duration: 1, ease: "power1.out" }, 0)
          .to(q(".js-cut-a"), { opacity: 1, duration: 0.2 }, 0.9)
          .to(q(".js-trimmer"), { xPercent: 100, duration: 2 }, 1)
          .to(q(".js-top"), { clipPath: "inset(0% 0% 50% 0%)", duration: 2 }, 1)
          .to(q(".js-cut-a"), { opacity: 0, duration: 0.2 }, 3)
          .to(q(".js-trimmer"), { xPercent: 240, duration: 0.9, ease: "power1.in" }, 3)
          // 2ª passagem: navalha, da direita para a esquerda
          .to(q(".js-razor"), { xPercent: 100, duration: 1, ease: "power1.out" }, 2.4)
          .to(q(".js-cut-b"), { opacity: 1, duration: 0.2 }, 3.3)
          .to(q(".js-razor"), { xPercent: 0, duration: 2 }, 3.4)
          .to(q(".js-bottom"), { clipPath: "inset(50% 0% 0% 0%)", duration: 2 }, 3.4)
          .to(q(".js-cut-b"), { opacity: 0, duration: 0.2 }, 5.4)
          .to(q(".js-razor"), { xPercent: -240, duration: 0.9, ease: "power1.in" }, 5.4)
          // Luz acompanha e a composição se resolve
          .fromTo(q(".js-sweep"), { xPercent: -70 }, { xPercent: 70, duration: 5.4 }, 0)
          .to(q(".js-ghost"), { opacity: 0, duration: 0.5 }, 5.4)
          .to(q(".js-mark"), { scale: 1.07, duration: 1.2, ease: "power2.inOut" }, 5.6)
          .fromTo(q(".js-halo"), { opacity: 0.15 }, { opacity: 1, duration: 1.2 }, 5.6)
          .fromTo(q(".js-rule"), { scaleX: 0 }, { scaleX: 1, duration: 1.2 }, 5.8)
          .to({}, { duration: 0.6 });

        // No celular e em telas baixas: toca uma vez, mais rápido, sem prender a rolagem
        if (!cinema) reveal.timeScale(2);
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

              {/* A borda esquerda de cada trilho coincide com a borda da máscara */}
              <div aria-hidden="true" className="js-trimmer pointer-events-none invisible absolute inset-0 z-20 opacity-0">
                <span className="js-cut-a absolute left-0 top-[3%] h-[47%] w-px bg-[linear-gradient(transparent,#deded9,transparent)] opacity-0 shadow-[0_0_18px_3px_rgba(222,222,217,0.45)]" />
                <div className="absolute left-0 top-[27%] w-[46%] -translate-x-full -translate-y-1/2 -rotate-3 drop-shadow-[0_24px_24px_rgba(0,0,0,0.8)]">
                  <Trimmer />
                </div>
              </div>
              <div aria-hidden="true" className="js-razor pointer-events-none invisible absolute inset-0 z-20 opacity-0">
                <span className="js-cut-b absolute left-0 top-1/2 h-[47%] w-px bg-[linear-gradient(transparent,#deded9,transparent)] opacity-0 shadow-[0_0_18px_3px_rgba(222,222,217,0.45)]" />
                <div className="absolute left-0 top-[72%] w-[50%] -translate-y-1/2 rotate-6 drop-shadow-[0_24px_24px_rgba(0,0,0,0.8)]">
                  <Razor />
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