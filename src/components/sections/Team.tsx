"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";

import Container from "@/src/components/ui/Container";

const BOOKING_URL = "https://sites.appbarber.com.br/ousebarbearialt-0vas";

const professionals = [
  { name: "Matheus", years: 9, image: "/images/professionals/matheus.webp" },
  { name: "Rafael", years: 7, image: "/images/professionals/rafael.webp" },
  { name: "Davyd", years: 7, image: "/images/professionals/davyd.webp" },
];

export default function Team() {
  const list = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);

  // Entrada suave dos cards. Sem JS ou com movimento reduzido, eles já ficam visíveis.
  useEffect(() => {
    const ul = list.current;
    if (!ul || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const cards = Array.from(ul.querySelectorAll<HTMLElement>("article"));
    cards.forEach((card) => (card.style.opacity = "0"));

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        cards.forEach((card, i) => {
          card.style.opacity = "";
          card.animate(
            [
              { opacity: 0, transform: "translateY(40px)" },
              { opacity: 1, transform: "translateY(0)" },
            ],
            { duration: 800, delay: i * 140, easing: "cubic-bezier(.2,.7,.2,1)", fill: "backwards" },
          );
        });
      },
      { threshold: 0.2 },
    );
    observer.observe(ul);

    return () => {
      observer.disconnect();
      cards.forEach((card) => (card.style.opacity = ""));
    };
  }, []);

  // Descobre qual card está no centro durante a rolagem no celular
  const handleScroll = () => {
    const ul = list.current;
    if (!ul) return;
    const center = ul.getBoundingClientRect().left + ul.clientWidth / 2;
    const distances = Array.from(ul.children, (item) => {
      const box = item.getBoundingClientRect();
      return Math.abs(box.left + box.width / 2 - center);
    });
    setActive(distances.indexOf(Math.min(...distances)));
  };

  const goTo = (index: number) => {
    const ul = list.current;
    const item = ul?.children[index];
    if (!ul || !item) return;
    const box = item.getBoundingClientRect();
    const offset = box.left - ul.getBoundingClientRect().left - (ul.clientWidth - box.width) / 2;
    ul.scrollBy({ left: offset, behavior: "smooth" });
  };

  return (
    <section id="profissionais" className="overflow-hidden bg-[#141414] py-16 text-[#deded9] sm:py-20 lg:py-24">
      <Container>
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-7 bg-[#8a8a87]" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#c5c5c1]">
                Nossa equipe
              </span>
            </div>
            <h2 className="font-display mt-5 text-[clamp(2.5rem,5vw,4.5rem)] font-extrabold leading-none tracking-[-0.05em]">
              Quem cuida
              <br />
              <span className="font-medium text-[#c5c5c1]">do seu estilo.</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-7 text-[#c5c5c1] sm:text-right">
            Profissionais preparados para oferecer um atendimento personalizado em cada detalhe.
          </p>
        </div>

        <ul
          ref={list}
          onScroll={handleScroll}
          className="no-scrollbar -mx-4 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 md:mx-0 md:mt-14 md:grid md:grid-cols-3 md:gap-5 md:overflow-visible md:px-0 md:pb-10"
        >
          {professionals.map((person, index) => (
            <li key={person.name} className={`w-[82%] shrink-0 snap-center sm:w-[55%] md:w-auto ${index === 1 ? "md:translate-y-10" : ""}`}>
              <article className="group relative aspect-[3/4] overflow-hidden rounded-[4px] bg-[#1c1c1c]">
                <Image
                  src={person.image}
                  alt={`${person.name}, barbeiro da Silva's Barbearia`}
                  fill
                  quality={75}
                  sizes="(max-width: 767px) 85vw, 33vw"
                  className="object-cover object-top grayscale-[0.35] contrast-[1.08] transition duration-700 ease-out group-hover:scale-[1.04] group-hover:grayscale-0"
                />
                <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,#0c0c0c_0%,rgba(12,12,12,0.75)_22%,transparent_52%)]" />
                <div className="pointer-events-none absolute inset-3 border border-white/15 transition-colors duration-500 group-hover:border-white/45" />

                <div className="absolute inset-x-0 bottom-0 p-6">
                  <h3 className="font-display text-4xl font-extrabold tracking-[-0.04em]">{person.name}</h3>
                  <p className="mt-1 text-sm text-[#c5c5c1]">{person.years} anos de barbearia</p>

                  <a
                    href={BOOKING_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Agendar horário com ${person.name}`}
                    style={{ color: "#deded9" }}
                    className="mt-5 flex min-h-12 items-center justify-between border-t border-white/25 text-xs font-bold uppercase tracking-[0.16em]"
                  >
                    Agendar horário
                    <span className="flex h-10 w-10 items-center justify-center bg-[#deded9] text-[#0c0c0c] transition-transform duration-300 group-hover:-translate-y-1">
                      <ArrowUpRight size={18} />
                    </span>
                  </a>
                </div>
              </article>
            </li>
          ))}
        </ul>

        <div className="mt-6 flex gap-2 md:hidden">
          {professionals.map((person, index) => (
            <button
              key={person.name}
              type="button"
              onClick={() => goTo(index)}
              aria-label={`Ver ${person.name}`}
              aria-current={active === index}
              className="flex h-8 items-center"
            >
              <span className={`block h-0.5 transition-all duration-300 ${active === index ? "w-10 bg-[#deded9]" : "w-5 bg-white/25"}`} />
            </button>
          ))}
        </div>
      </Container>
    </section>
  );
}