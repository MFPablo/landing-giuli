export type EstadoEvento = "proximo" | "activo" | "pasado";

export interface Evento {
  slug: string;
  titulo: string;
  descripcion: string;
  fecha: string; // ISO: "2026-05-16"
  hora?: string; // "10:00", hora de Argentina — opcional si aún no está definida
  duracionMin?: number; // sin duración (o sin hora) el evento vale hasta el final del día
  imagen: string;
  link?: string; // URL de inscripción
}

/** Evento con su estado ya calculado, listo para pasar a componentes. */
export type EventoConEstado = Evento & { estado: EstadoEvento };

export const eventos: Evento[] = [
  {
    slug: "webinar-sibshops",
    titulo: "¿Estamos mirando a todos? — El lugar silencioso de los hermanos",
    descripcion:
      "Webinar gratuito y online · 12 de diciembre, 10 h (Argentina). Un encuentro para ampliar la mirada y cuidar el bienestar de toda la familia.",
    fecha: "2026-12-12",
    hora: "10:00",
    duracionMin: 60,
    imagen: "/eventos/webinar-sibshops.jpg",
    link: "https://forms.gle/Zc9TCYfWy4atotms6",
  },
  {
    slug: "taller-hermanos-4-a-7",
    titulo: "Taller para hermanos — De niños y niñas con discapacidad, de 4 a 7 años",
    descripcion:
      "Taller presencial Sibshops en Villa Urquiza · 23 de enero, de 11 a 13 h. Un espacio recreativo entre pares para hermanos y hermanas de 4 a 7 años.",
    fecha: "2027-01-23",
    hora: "11:00",
    duracionMin: 120,
    imagen: "/eventos/taller-hermanos-4-a-7-23-enero.jpg",
    link: "https://store.tedi.ar/producto/cmxmiirpt000kw4o83ylbs1kt",
  },
  {
    slug: "taller-hermanos-8-a-13",
    titulo: "Taller para hermanos — De niños y niñas con discapacidad, de 8 a 13 años",
    descripcion:
      "Taller presencial Sibshops en Villa Urquiza · 23 de enero, de 14 a 16 h. Un espacio recreativo entre pares para hermanos y hermanas de 8 a 13 años.",
    fecha: "2027-01-23",
    hora: "14:00",
    duracionMin: 120,
    imagen: "/eventos/taller-hermanos-8-a-13-23-enero.jpg",
    link: "https://store.tedi.ar/producto/cmxe71yri0039ieua3ceebn88",
  },
  {
    slug: "sostener-a-quien-sostiene",
    titulo: "Sostener a quien sostiene — Un lugar de encuentro para cuidadores",
    descripcion:
      "Encuentro presencial en Villa Urquiza · Martes 9 de marzo, de 19 a 20:30 h. Un espacio entre pares para cuidadores de personas con discapacidad.",
    fecha: "2027-03-09",
    hora: "19:00",
    duracionMin: 90,
    imagen: "/eventos/sostener-a-quien-sostiene.jpg",
    link: "https://store.tedi.ar/producto/cmxe7its3005hieuazhb3n5uc",
  },
  {
    slug: "ateneo-clinico-salud-mental-lsa",
    titulo: "Ateneo Clínico 2026 — Salud Mental y LSA",
    descripcion:
      "Clínica de niños: ¿los mapadres entran a la sesión? Virtual. Actividad gratuita para miembros de la Fundación.",
    fecha: "2026-09-12",
    hora: "12:00",
    imagen:
      "https://res.cloudinary.com/djbd7h9mr/image/upload/v1787328789/nuevo_ateneo.jpg",
    link: "https://psicolsa.com.ar/formacion/ateneos-clinicos/",
  },
  {
    slug: "jornada-salud-mental-lsa",
    titulo: "2° Jornada de Salud Mental en LSA",
    descripcion:
      "Sordera e hipoacusia, desafíos de la práctica. Presencial: Casa Hogar, Gascón 1155, CABA.",
    fecha: "2026-10-24",
    imagen:
      "https://res.cloudinary.com/djbd7h9mr/image/upload/v1787328789/nueva_jornada.jpg",
  },
  {
    slug: "evaluacion-autismo-sordera",
    titulo: "Evaluación de Autismo en la Sordera",
    descripcion: "Jornada de capacitación.",
    fecha: "2026-05-16",
    hora: "10:00",
    imagen:
      "https://res.cloudinary.com/dzje6hbhy/image/upload/v1776701731/WhatsApp_Image_2026-04-20_at_12.34.43_z5gktx.jpg",
  },
];

// El estado sale de la fecha: nunca se carga a mano. Argentina es UTC-3 todo el año.
const inicioMs = (e: Evento) =>
  Date.parse(`${e.fecha}T${e.hora ?? "00:00"}:00-03:00`);

const finMs = (e: Evento) =>
  e.hora && e.duracionMin
    ? inicioMs(e) + e.duracionMin * 60_000
    : Date.parse(`${e.fecha}T00:00:00-03:00`) + 24 * 60 * 60_000;

export function estadoEvento(e: Evento, now = Date.now()): EstadoEvento {
  if (now >= finMs(e)) return "pasado";
  return now >= inicioMs(e) ? "activo" : "proximo";
}

const conEstado = (now: number): EventoConEstado[] =>
  eventos.map((e) => ({ ...e, estado: estadoEvento(e, now) }));

/** Próximos y en curso, el más cercano primero. */
export function eventosProximos(now = Date.now()): EventoConEstado[] {
  return conEstado(now)
    .filter((e) => e.estado !== "pasado")
    .sort((a, b) => inicioMs(a) - inicioMs(b));
}

/** Finalizados, el más reciente primero. */
export function eventosPasados(now = Date.now()): EventoConEstado[] {
  return conEstado(now)
    .filter((e) => e.estado === "pasado")
    .sort((a, b) => inicioMs(b) - inicioMs(a));
}

export function getEventoBySlug(slug: string): Evento | undefined {
  return eventos.find((e) => e.slug === slug);
}

export function formatFecha(fechaISO: string): string {
  const [year, month, day] = fechaISO.split("-").map(Number);
  const date = new Date(year, month - 1, day);
  return date.toLocaleDateString("es-AR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

/** Día + mes abreviado para el medallón de fecha de las cards. */
export function fechaCorta(fechaISO: string): { dia: string; mes: string } {
  const [year, month, day] = fechaISO.split("-").map(Number);
  const date = new Date(year, month - 1, day);
  const mes = date
    .toLocaleDateString("es-AR", { month: "short" })
    .replace(".", "")
    .toUpperCase();
  return { dia: String(day), mes };
}
