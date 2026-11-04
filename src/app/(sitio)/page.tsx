import {
  AccesosRapidos,
  BoletinPortada,
  EresNuevo,
  HeroPortada,
  LlamadosAccion,
  NuestrasSedes,
  ProximosEventos,
  ProximosServicios,
  TestimonioDestacado,
  UltimoMensaje,
} from "@/components/secciones/portada";
import {
  getAhora,
  getEventos,
  getPredicadores,
  getSedes,
  getTestimonios,
  getUltimaEnsenanza,
} from "@/lib/data";

export default async function InicioPage() {
  const ahora = await getAhora();
  const [sedes, eventos, ultima, predicadores, testimonios] = await Promise.all([
    getSedes(),
    getEventos({ desde: new Date(ahora), limite: 3 }),
    getUltimaEnsenanza(),
    getPredicadores(),
    getTestimonios(),
  ]);
  const destacado = testimonios[0];

  return (
    <>
      <HeroPortada />
      <AccesosRapidos />
      <ProximosServicios sedes={sedes} />
      <ProximosEventos eventos={eventos} sedes={sedes} />
      {ultima && (
        <UltimoMensaje
          ensenanza={ultima}
          predicador={predicadores.find((p) => p.id === ultima.predicadorId)}
        />
      )}
      <EresNuevo />
      <LlamadosAccion />
      <NuestrasSedes sedes={sedes} />
      {destacado && <TestimonioDestacado testimonio={destacado} />}
      <BoletinPortada />
    </>
  );
}
