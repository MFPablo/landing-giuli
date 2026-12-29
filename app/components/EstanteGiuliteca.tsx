import type { CSSProperties, ReactNode } from "react";

/**
 * Ilustración de la sección Tienda: los libros forman "Giuliteca" y al lado hay
 * objetos del consultorio. Los dos SVG comparten escala (1 unidad ≈ 1px en desktop)
 * y apoyan en y=698. Las animaciones viven en globals.css (.estante-*).
 */

const NOCHE = "#1c2c47";
const ROJO = "#d9532e";
const CREMA = "#fdf0d3";
const VERDE = "#2e7d74";
const AZUL = "#4a7fb8";
const ORO = "#eebd55";
const PISO = 698;

type Adorno = "marco" | "marcoPuntos" | "puntos" | "flores" | "lineas" | "cinta";

interface Libro {
  letra: string;
  x: number;
  ancho: number;
  alto: number;
  color: string;
  tinta: string;
  filete: string;
  base: number; // línea de base de la letra
  adorno: Adorno;
  canto?: string; // color del lateral visible, si el libro siguiente es más bajo
  inclinado?: boolean;
}

const libros: Libro[] = [
  { letra: "G", x: 72, ancho: 99, alto: 353, color: NOCHE, tinta: ORO, filete: ORO, base: 552, adorno: "marcoPuntos", canto: "#13203a" },
  { letra: "i", x: 171, ancho: 64, alto: 308, color: ROJO, tinta: CREMA, filete: CREMA, base: 575, adorno: "marco" },
  { letra: "u", x: 235, ancho: 88, alto: 376, color: CREMA, tinta: NOCHE, filete: NOCHE, base: 542, adorno: "cinta", canto: "#e3c793" },
  { letra: "l", x: 323, ancho: 60, alto: 333, color: VERDE, tinta: CREMA, filete: CREMA, base: 563, adorno: "lineas", canto: "#1f5c55" },
  { letra: "i", x: 383, ancho: 64, alto: 288, color: NOCHE, tinta: CREMA, filete: CREMA, base: 585, adorno: "marco" },
  { letra: "t", x: 447, ancho: 77, alto: 363, color: ROJO, tinta: CREMA, filete: CREMA, base: 547, adorno: "flores", canto: "#a93a1b" },
  { letra: "e", x: 524, ancho: 88, alto: 321, color: AZUL, tinta: CREMA, filete: CREMA, base: 570, adorno: "puntos" },
  { letra: "c", x: 612, ancho: 83, alto: 347, color: CREMA, tinta: ROJO, filete: ROJO, base: 557, adorno: "cinta" },
  { letra: "a", x: 721, ancho: 90, alto: 304, color: VERDE, tinta: ORO, filete: ORO, base: 578, adorno: "marcoPuntos", inclinado: true },
];

/** Marco con las esquinas mordidas hacia adentro. */
function marco(x: number, y: number, w: number, h: number, r = 9) {
  return `M${x + r} ${y}H${x + w - r}A${r} ${r} 0 0 0 ${x + w} ${y + r}V${y + h - r}A${r} ${r} 0 0 0 ${x + w - r} ${y + h}H${x + r}A${r} ${r} 0 0 0 ${x} ${y + h - r}V${y + r}A${r} ${r} 0 0 0 ${x + r} ${y}Z`;
}

function Flor({ x, y, abajo }: { x: number; y: number; abajo?: boolean }) {
  return (
    <g
      transform={`translate(${x} ${y}) scale(1 ${abajo ? -1 : 1})`}
      fill="none"
      stroke={ORO}
      strokeWidth="2.4"
      strokeLinecap="round"
    >
      {[1, -1].map((s) => (
        <g key={s} transform={`scale(${s} 1)`}>
          <path d="M0 16C4 4 16 0 25 3C31 6 29 14 23 13C19 12 20 8 23 8" />
          <path d="M3 10C8 14 12 18 20 19M9 5C9 0 12 -4 17 -5M26 4C29 0 30 -3 30 -7M22 16C27 18 29 22 29 27" />
        </g>
      ))}
      <path d="M0 16V26M0 6V-1" />
      <circle cx="0" cy="-5" r="1.6" fill={ORO} />
    </g>
  );
}

function Detalle({ l, y }: { l: Libro; y: number }) {
  const { x, ancho: w } = l;
  const cx = x + w / 2;

  switch (l.adorno) {
    case "marco":
    case "marcoPuntos": {
      const m = l.adorno === "marco" ? 8 : 9;
      const arriba = y + 44;
      const alto = PISO - 42 - arriba;
      return (
        <>
          <path d={marco(x + m, arriba, w - m * 2, alto)} fill="none" stroke={l.filete} strokeWidth="2" opacity="0.85" />
          {l.adorno === "marcoPuntos" &&
            [x + m + 3, x + w - m - 3].flatMap((px) =>
              [arriba + 3, arriba + alto - 3].map((py) => (
                <circle key={`${px}-${py}`} cx={px} cy={py} r="2.6" fill={l.filete} />
              ))
            )}
        </>
      );
    }
    case "puntos":
      return (
        <>
          {[y + 47, PISO - 45].flatMap((py) =>
            [-28, -14, 0, 14, 28].map((dx) => (
              <circle key={`${py}${dx}`} cx={cx + dx} cy={py} r="3.6" fill={ORO} />
            ))
          )}
        </>
      );
    case "flores":
      return (
        <>
          <Flor x={cx} y={y + 54} />
          <Flor x={cx} y={PISO - 50} abajo />
        </>
      );
    case "lineas":
      return (
        <path
          d={`M${x + 7} ${y + 43}H${x + w - 7}M${x + 7} ${y + 50}H${x + w - 7}M${x + 7} ${PISO - 49}H${x + w - 7}M${x + 7} ${PISO - 42}H${x + w - 7}`}
          stroke={ORO}
          strokeWidth="2"
        />
      );
    case "cinta":
      return (
        <>
          <path d={`M${x + 18} ${y + 2}Q${x + 20} ${y - 6} ${x + 30} ${y - 6}H${x + 52}Q${x + 44} ${y - 4} ${x + 42} ${y + 4}Z`} fill="#a93a1b" />
          <path d={`M${x + 18} ${y + 4}Q${x + 20} ${y - 6} ${x + 32} ${y - 6}Q${x + 41} ${y - 5} ${x + 41} ${y + 6}V${y + 70}L${x + 29.5} ${y + 58}L${x + 18} ${y + 70}Z`} fill={ROJO} />
        </>
      );
  }
}

export function Libros({ className }: { className?: string }) {
  return (
    <svg viewBox="62 306 762 406" role="img" aria-label="Giuliteca" className={className}>
      <defs>
        {/* Volumen del lomo: luz a la izquierda, sombra a la derecha */}
        <linearGradient id="est-lomo">
          <stop offset="0" stopColor="#000" stopOpacity="0.2" />
          <stop offset="0.09" stopColor="#fff" stopOpacity="0.16" />
          <stop offset="0.35" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.8" stopColor="#3a1c00" stopOpacity="0.05" />
          <stop offset="1" stopColor="#3a1c00" stopOpacity="0.32" />
        </linearGradient>
        <linearGradient id="est-pared">
          <stop offset="0" stopColor="#8a5200" stopOpacity="0.24" />
          <stop offset="1" stopColor="#8a5200" stopOpacity="0" />
        </linearGradient>
        <pattern id="est-grano" width="160" height="160" patternUnits="userSpaceOnUse">
          <image href="/tienda/grano.png" width="160" height="160" />
        </pattern>
      </defs>

      {/* Sombras sobre la pared */}
      <path d="M695 356L728 392V698H695Z" fill="url(#est-pared)" />
      <path d="M784 390L842 440L858 690H812Z" fill="url(#est-pared)" />

      {libros.map((l, i) => {
        const y = PISO - l.alto;
        return (
          <g
            key={i}
            className="estante-libro"
            style={{ "--orden": i } as CSSProperties}
          >
            <g transform={l.inclinado ? `rotate(-5 ${l.x} ${PISO})` : undefined}>
              {l.canto && (
                <path d={`M${l.x + l.ancho - 6} ${y}L${l.x + l.ancho + 30} ${y + 20}V${PISO}H${l.x + l.ancho - 6}Z`} fill={l.canto} />
              )}
              <rect x={l.x} y={y} width={l.ancho} height={l.alto} rx="6" fill={l.color} />
              <path
                d={`M${l.x} ${y + 21}h${l.ancho}M${l.x} ${y + 30}h${l.ancho}M${l.x} ${PISO - 30}h${l.ancho}M${l.x} ${PISO - 21}h${l.ancho}`}
                stroke={l.filete}
                strokeWidth="3"
              />
              <Detalle l={l} y={y} />
              <text
                x={l.x + l.ancho / 2}
                y={l.base}
                textAnchor="middle"
                fontSize="78"
                fill={l.tinta}
                style={{ fontFamily: "var(--font-chango), Georgia, serif" }}
              >
                {l.letra}
              </text>
              <rect x={l.x} y={y} width={l.ancho} height={l.alto} rx="6" fill="url(#est-lomo)" />
              <rect x={l.x} y={y} width={l.ancho} height={l.alto} rx="6" fill="url(#est-grano)" />
            </g>
          </g>
        );
      })}
    </svg>
  );
}

/** Hoja con cortes, dibujada hacia arriba desde el tallo (0,0). */
function Hoja({ x, y, giro, escala = 1, clara }: { x: number; y: number; giro: number; escala?: number; clara?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${giro}) scale(${escala})`}>
      <path d="M0 0C12 -6 24 -16 27 -30L15 -33L29 -42C31 -52 29 -60 26 -66L14 -64L23 -74C17 -88 8 -98 0 -108C-8 -98 -18 -86 -23 -72L-13 -66L-27 -62C-30 -54 -30 -46 -28 -38L-15 -36L-26 -28C-23 -15 -12 -6 0 0Z" fill={clara ? "#4f9a72" : "#357d62"} />
      <path d="M0 0C12 -6 24 -16 27 -30L15 -33L29 -42C31 -52 29 -60 26 -66L14 -64L23 -74C17 -88 8 -98 0 -108Z" fill="#17503f" opacity="0.38" />
      <path d="M0 0V-98M0 -22L17 -34M0 -22L-17 -34M0 -46L18 -58M0 -46L-18 -58M0 -68L12 -79M0 -68L-12 -79" stroke="#a9d3a5" strokeWidth="1.6" strokeLinecap="round" opacity="0.6" fill="none" />
    </g>
  );
}

function HojaSuelta({ x, y, giro, color, orden }: { x: number; y: number; giro: number; color: string; orden: number }) {
  return (
    <g className="estante-flota" style={{ "--orden": orden } as CSSProperties}>
      <g transform={`translate(${x} ${y}) rotate(${giro})`}>
        <path d="M-17 0C-9 -11 7 -11 17 0C7 11 -9 11 -17 0Z" fill={color} />
        <path d="M-22 0H12" stroke="#5c3a10" strokeOpacity="0.45" strokeWidth="1.4" />
      </g>
    </g>
  );
}

export function Brillo({ x = 0, y = 0, r = 12, color = "#fff4cf", orden = 0 }: { x?: number; y?: number; r?: number; color?: string; orden?: number }) {
  const c = r * 0.17;
  return (
    <path
      className="estante-brillo"
      style={{ "--orden": orden } as CSSProperties}
      d={`M${x} ${y - r}Q${x + c} ${y - c} ${x + r} ${y}Q${x + c} ${y + c} ${x} ${y + r}Q${x - c} ${y + c} ${x - r} ${y}Q${x - c} ${y - c} ${x} ${y - r}Z`}
      fill={color}
    />
  );
}

function Pieza({ orden, children }: { orden: number; children: ReactNode }) {
  return (
    <g className="estante-libro" style={{ "--orden": orden } as CSSProperties}>
      {children}
    </g>
  );
}

export function Objetos({ className }: { className?: string }) {
  return (
    <svg viewBox="804 306 446 406" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id="est-cilindro">
          <stop offset="0" stopColor="#fff" stopOpacity="0.05" />
          <stop offset="0.22" stopColor="#fff" stopOpacity="0.2" />
          <stop offset="0.55" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#2a0f00" stopOpacity="0.36" />
        </linearGradient>
        <radialGradient id="est-apoyo">
          <stop offset="0" stopColor="#2b1204" stopOpacity="0.55" />
          <stop offset="1" stopColor="#2b1204" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Sombras de apoyo */}
      <ellipse cx="920" cy="694" rx="86" ry="11" fill="url(#est-apoyo)" />
      <ellipse cx="1058" cy="696" rx="72" ry="10" fill="url(#est-apoyo)" />
      <ellipse cx="1190" cy="697" rx="74" ry="10" fill="url(#est-apoyo)" />

      {/* Planta */}
      <Pieza orden={9}>
        <g className="estante-planta">
          <path d="M912 582C908 540 900 520 893 498M914 582C916 535 928 505 936 478M908 582C896 548 878 520 858 508M918 582C930 545 948 520 966 508M906 582C894 562 880 554 868 552M920 582C932 560 946 552 958 548" stroke="#3f8a5f" strokeWidth="5" strokeLinecap="round" fill="none" />
          <Hoja x={896} y={508} giro={-22} escala={0.92} clara />
          <Hoja x={934} y={486} giro={20} escala={0.9} />
          <Hoja x={870} y={520} giro={-62} escala={0.62} />
          <Hoja x={954} y={518} giro={64} escala={0.62} clara />
          <Hoja x={878} y={556} giro={-104} escala={0.52} clara />
          <Hoja x={948} y={552} giro={100} escala={0.52} />
          <Hoja x={914} y={540} giro={2} escala={0.5} clara />
        </g>
        <ellipse cx="912" cy="579" rx="54" ry="9" fill="#4a2413" />
        <path d="M862 604H962L948 688Q947 695 938 695H886Q877 695 876 688Z" fill="#cf5430" />
        <path d="M853 578Q912 596 971 578V601Q971 607 964 608Q912 616 860 608Q853 607 853 601Z" fill="#e0683f" />
        <path d="M863 608Q912 617 961 608L959 620Q912 628 865 620Z" fill="#7d2a10" opacity="0.35" />
        <path d="M853 578Q912 596 971 578V601Q971 607 964 608L948 688Q947 695 938 695H886Q877 695 876 688L860 608Q853 607 853 601Z" fill="url(#est-cilindro)" />
      </Pieza>

      {/* Taza */}
      <Pieza orden={10}>
        <path className="estante-vapor" d="M1036 580C1020 556 1048 546 1040 516C1062 540 1040 556 1050 580Z" fill="#fff4d6" opacity="0.8" />
        <path className="estante-vapor" style={{ "--orden": 2 } as CSSProperties} d="M1053 578C1044 560 1062 550 1056 530C1072 548 1056 560 1063 578Z" fill="#fff4d6" opacity="0.6" />
        <path d="M1080 617H1092A23 24 0 0 1 1092 665H1078" fill="none" stroke="#15233c" strokeWidth="12" />
        <path d="M1080 614H1092A26 27 0 0 1 1112 625" fill="none" stroke="#3b5075" strokeWidth="3" strokeLinecap="round" />
        <path d="M1005 602V680Q1005 697 1024 697H1065Q1084 697 1084 680V602Z" fill={NOCHE} />
        <path d="M1005 602V680Q1005 697 1024 697H1065Q1084 697 1084 680V602Z" fill="url(#est-cilindro)" />
        <ellipse cx="1044.500" cy="602" rx="39.500" ry="10" fill="#33486c" />
        <ellipse cx="1044.500" cy="603" rx="34" ry="7.500" fill="#5b2e17" />
        <path d="M1014 602Q1030 596 1052 597" stroke="#a5683f" strokeWidth="2" fill="none" strokeLinecap="round" />
      </Pieza>

      {/* Mazo de cartas */}
      <Pieza orden={11}>
        <path d="M903 672L958 686L1026 662V681L960 712L904 697Z" fill="#f7e6c4" />
        <path d="M960 690L1026 664V681L960 712Z" fill="#dcc193" />
        <path d="M904 679L959 694L1026 669M904 685L959 700L1026 674M904 691L959 706L1026 679" stroke="#b9945c" strokeWidth="1.3" fill="none" />
        <path d="M909 668L962 653Q966 652 970 653L1022 660Q1029 662 1023 665L964 688Q960 690 955 688L908 675Q901 672 909 668Z" fill={CREMA} />
        <path d="M918 670L965 658L1012 664L959 684Z" fill={VERDE} />
        <g transform="translate(965 670.500) rotate(-4) scale(1 0.55)">
          <circle cx="-13" cy="-11" r="6" fill="#e9a552" />
          <circle cx="13" cy="-11" r="6" fill="#e9a552" />
          <circle r="16" fill="#f1b665" />
          <ellipse cy="6" rx="8" ry="6" fill="#fdf0d3" />
          <circle cx="-6" cy="-3" r="2" fill="#3a1f0d" />
          <circle cx="6" cy="-3" r="2" fill="#3a1f0d" />
          <ellipse cy="3" rx="3" ry="2" fill="#3a1f0d" />
        </g>
      </Pieza>

      {/* Bloques */}
      <Pieza orden={12}>
        <path d="M1134 630L1144 625H1237L1228 630Z" fill="#7aa8d8" />
        <path d="M1228 630L1237 625V692L1228 697Z" fill="#2f5d92" />
        <path d="M1134 630H1228V697H1206V676A25 27 0 0 0 1156 676V697H1134Z" fill={AZUL} />
        <path d="M1156 676A25 27 0 0 1 1206 676V697H1198V679A21 24 0 0 0 1160 664Z" fill="#2f5d92" />
      </Pieza>
      <Pieza orden={13}>
        <path d="M1213 566L1222 562V624L1213 629Z" fill="#c99b5d" />
        <path d="M1146 566H1213V629H1146Z" fill="#efcf97" />
        <path d="M1150 578Q1175 573 1209 579M1149 616Q1180 611 1210 618M1150 606Q1156 604 1160 605" stroke="#cfa467" strokeWidth="1.6" fill="none" />
        <circle cx="1179" cy="597" r="17" fill={VERDE} />
        <path d="M1179 580A17 17 0 0 1 1179 614A22 22 0 0 0 1179 580Z" fill="#fbe3b4" />
      </Pieza>
      <Pieza orden={14}>
        <path d="M1184 498L1231 560L1220 566Z" fill="#a93a1b" />
        <path d="M1184 498L1220 566H1137Z" fill="#df6038" strokeLinejoin="round" />
      </Pieza>

      {/* Avión de papel */}
      <g className="estante-avion">
        <path d="M1079 501C1104 502 1134 490 1130 464C1126 440 1100 446 1108 464C1116 480 1146 468 1164 448" fill="none" stroke="#fff4d6" strokeWidth="2.4" strokeDasharray="7 6" strokeLinecap="round" />
        <path d="M1150 414L1216 398L1174 424Z" fill="#fffaf0" />
        <path d="M1174 424L1216 398L1198 445L1182 431Z" fill="#f6e3bb" />
        <path d="M1174 424L1216 398L1182 431L1176 444Z" fill="#cda869" />
      </g>

      <HojaSuelta x={832} y={374} giro={-38} color="#e08a35" orden={1} />
      <HojaSuelta x={1063} y={386} giro={48} color="#6f9f5b" orden={2} />
      <Brillo x={1036} y={428} r={16} color="#e39a35" orden={1} />
      <Brillo x={1103} y={549} r={9} orden={2} />
      <Brillo x={1243} y={506} r={13} orden={3} />
      <circle cx="1246" cy="588" r="3.500" fill="#e39a35" />
    </svg>
  );
}
