"use client";

import { useInView } from "framer-motion";
import { useRef } from "react";
import { TIENDA_URL } from "../../lib/tienda";
import { Brillo, Libros, Objetos } from "./EstanteGiuliteca";

export default function Tienda() {
  const ref = useRef<HTMLElement>(null);
  const estanteRef = useRef<HTMLDivElement>(null);
  const llego = useInView(estanteRef, { once: true, amount: 0.25 });
  const visible = useInView(ref); // pausa los movimientos continuos fuera de pantalla

  return (
    <section
      id="tienda"
      ref={ref}
      aria-labelledby="tienda-titulo"
      data-llego={llego}
      data-visible={visible}
      className="estante relative overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-6 pt-20 md:px-8 lg:px-16 lg:pt-24">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2
              id="tienda-titulo"
              className="estante-titulo max-w-[15.5em] text-[2.1rem] sm:text-[2.6rem] lg:text-[2.75rem]"
            >
              Mi tienda tiene un poco de todo lo que me gusta compartir.
            </h2>
            <p className="mt-5 max-w-[34rem] text-xl font-medium leading-normal text-[#1c2c47] lg:text-[1.375rem]">
              Recursos didácticos, juegos, imprimibles y materiales para
              psicología y educación.
            </p>
          </div>

          <div className="relative flex shrink-0 flex-col items-start gap-3.5 self-start lg:items-center lg:self-center">
            <svg viewBox="0 0 350 180" aria-hidden="true" className="pointer-events-none absolute -inset-x-9 -top-12 hidden h-[180px] w-[calc(100%+4.5rem)] overflow-visible lg:block">
              <Brillo x={318} y={14} r={16} />
              <Brillo x={344} y={38} r={7} orden={2} />
              <Brillo x={8} y={112} r={11} orden={1} />
              <Brillo x={28} y={136} r={7} orden={3} />
            </svg>
            <a
              href={TIENDA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="estante-boton relative inline-flex items-center gap-3 rounded-xl px-7 py-4 text-lg font-semibold sm:text-xl"
            >
              Entrar a la Giuliteca
              <svg viewBox="0 0 24 24" aria-hidden="true" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 8h16l-1 11a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2L4 8Z" />
                <path className="estante-manija" d="M8.500 11V7a3.500 3.500 0 0 1 7 0v4" />
              </svg>
            </a>
            <a
              href={`${TIENDA_URL}/tienda`}
              target="_blank"
              rel="noopener noreferrer"
              className="relative inline-flex min-h-11 lg:min-h-9 items-center gap-2 rounded-full border border-white/40 bg-[#fbdc93] px-4 py-1.5 text-sm shadow-sm transition-colors hover:bg-[#fff0c4] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1c2c47]"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">
                <path d="M12 3l8 4.500v9L12 21l-8-4.500v-9L12 3ZM4 7.500l8 4.500 8-4.500M12 12v9" />
              </svg>
              Explorá el catálogo
            </a>
          </div>
        </div>
      </div>

      {/* Desde tablet: un estante. Mobile: dos, uno para los libros y otro para los objetos. */}
      <div ref={estanteRef} className="mt-12 lg:mt-10">
        <div className="relative z-10 mx-auto max-w-7xl px-4 md:flex md:items-end md:px-8 lg:px-16">
          <Libros className="estante-apoya block w-full overflow-visible md:w-auto md:min-w-0 md:flex-[762]" />
          <Tabla className="-mx-4 md:hidden" />
          <Objetos className="estante-apoya mx-auto mt-10 block w-[86%] max-w-[420px] overflow-visible md:mx-0 md:mt-0 md:w-auto md:min-w-0 md:max-w-none md:flex-[446]" />
        </div>
        <Tabla />
      </div>
    </section>
  );
}

function Tabla({ className = "" }: { className?: string }) {
  return <div aria-hidden="true" className={`estante-tabla ${className}`} />;
}
