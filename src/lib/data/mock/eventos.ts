import type { Evento } from "@/lib/types";

const DIA = 24 * 60 * 60 * 1000;

const parrafosEjemplo =
  "[Descripción del evento: qué va a pasar, a quién está dirigido y qué debe traer quien asiste.]\n\n[Segundo párrafo con detalles prácticos, como inscripción o costo si aplica.]";

/**
 * Medianoche UTC del día + 19:00 en Bogotá (UTC-5) = día siguiente a las 00:00 UTC.
 * Las fechas se calculan a partir de hoy para que siempre haya próximos y pasados
 * mientras el sitio funciona con datos de ejemplo.
 */
function fechaEn(dias: number, ahora: Date): string {
  const base = Date.UTC(ahora.getUTCFullYear(), ahora.getUTCMonth(), ahora.getUTCDate());
  return new Date(base + dias * DIA + DIA).toISOString();
}

function finDe(inicio: string, horas: number): string {
  return new Date(new Date(inicio).getTime() + horas * 60 * 60 * 1000).toISOString();
}

/** Eventos reales de la marca (manuales de identidad) + ejemplos para la demo. */
export function crearEventosMock(ahora: Date): Evento[] {
  const mujeresInicio = fechaEn(42, ahora);
  const avivaInicio = fechaEn(96, ahora);
  const ejemploInicio = fechaEn(150, ahora);
  const pasadoInicio = fechaEn(-30, ahora);

  return [
    {
      id: "evento-mujeres-corona",
      slug: "mujeres-corona",
      titulo: "Mujeres Corona",
      resumen:
        "Encuentro cristiano anual de mujeres: identidad, pertenencia y edificación espiritual. Las joyas del Rey.",
      descripcion:
        "Mujeres Corona es el encuentro cristiano anual de mujeres de Iglesia Hechos. Un espacio para compartir la Palabra de Dios, fortalecer la fe y promover la edificación espiritual, con una identidad femenina, cercana, delicada y firme que comunica dignidad, amor, esperanza y valor en Dios.\n\nFundamento bíblico: «Y serás corona de gloria en la mano de Jehová, y diadema de reino en la mano del Dios tuyo.» (Isaías 62:3)\n\nPromesa de marca: Las joyas del Rey, una expresión de pertenencia y del valor que cada mujer encuentra en Dios.",
      inicio: mujeresInicio,
      fin: finDe(mujeresInicio, 4),
      sedeId: "sede-principal",
      imagen: {
        url: "/img/eventos/mujeres-corona.webp",
        alt: "Logotipo de Mujeres Corona, con el eslogan Las joyas del Rey",
        width: 1600,
        height: 900,
      },
      destacado: true,
    },
    {
      id: "evento-aviva-2027",
      slug: "aviva-2027",
      titulo: "AVIVA 2027",
      resumen: "Enciende el don que hay en tí. Encuentro de la iglesia para despertar los dones.",
      descripcion:
        "AVIVA 2027 es el encuentro de Iglesia Hechos bajo el eslogan «Enciende el don que hay en tí»: un tiempo para despertar los dones espirituales y activar el servicio de cada persona en el cuerpo de Cristo.\n\n[Fechas, horarios y valor de la inscripción por confirmar con el equipo organizador.]",
      inicio: avivaInicio,
      fin: finDe(avivaInicio, 6),
      sedeId: "sede-principal",
      imagen: {
        url: "/img/eventos/aviva-2027.webp",
        alt: "Logotipo de AVIVA 2027 con el eslogan Enciende el don que hay en tí",
        width: 1600,
        height: 900,
      },
    },
    {
      id: "evento-ejemplo-1",
      slug: "evento-de-ejemplo-1",
      titulo: "[Evento de ejemplo]",
      resumen: "[Resumen del evento en una o dos líneas.]",
      descripcion: parrafosEjemplo,
      inicio: ejemploInicio,
      fin: finDe(ejemploInicio, 2),
      sedeId: "sede-2",
      imagen: {
        url: "/placeholders/evento-1.svg",
        alt: "Imagen pendiente del evento de ejemplo",
        width: 1200,
        height: 750,
      },
    },
    {
      id: "evento-ejemplo-pasado",
      slug: "evento-de-ejemplo-pasado",
      titulo: "[Evento pasado de ejemplo]",
      resumen: "[Resumen del evento en una o dos líneas.]",
      descripcion: parrafosEjemplo,
      inicio: pasadoInicio,
      fin: finDe(pasadoInicio, 2),
      sedeId: "sede-principal",
      imagen: {
        url: "/placeholders/evento-2.svg",
        alt: "Imagen pendiente del evento pasado de ejemplo",
        width: 1200,
        height: 750,
      },
    },
  ];
}
