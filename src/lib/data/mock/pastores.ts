import type { Pastor } from "@/lib/types";

const resena = "[Reseña corta: quién es, su llamado y su trayectoria en la iglesia.]";

export const pastoresMock: Pastor[] = [1, 2, 3].map((n) => ({
  id: `pastor-${n}`,
  nombre: `[Nombre del pastor ${n}]`,
  cargo: "[Cargo]",
  resena,
  foto: {
    url: `/placeholders/pastor-${n}.svg`,
    alt: `Foto pendiente del pastor ${n}`,
    width: 800,
    height: 1000,
  },
}));
