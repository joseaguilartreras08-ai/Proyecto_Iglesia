import { EncabezadoPagina } from "@/components/secciones/comunes";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { crearMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";

export const metadata = crearMetadata({
  titulo: "Política de tratamiento de datos",
  descripcion: "Cómo trata C.I.L.M. Hechos tus datos personales, conforme a la Ley 1581 de 2012.",
  ruta: "/politica-de-datos",
});

/** RNF-06. Texto marcador: debe revisarlo quien corresponda antes de publicar. */
export default function PoliticaDeDatosPage() {
  return (
    <>
      <EncabezadoPagina antetitulo="Ley 1581 de 2012" titulo="Política de tratamiento de datos" />
      <Section>
        <Container angosto className="texto-lectura">
          <Badge tono="marcador">Texto de ejemplo, pendiente de revisión</Badge>
          <h2>Responsable del tratamiento</h2>
          <p>
            {siteConfig.nombreCompleto}. Dirección: [Dirección del responsable]. Identificación:
            [NIT]. Correo: {siteConfig.contacto.correo}. Teléfono: {siteConfig.contacto.telefono}.
          </p>
          <h2>Qué datos recogemos</h2>
          <p>
            Los que nos das en los formularios del sitio: nombre, correo, teléfono y el contenido de
            tu mensaje, petición de oración o solicitud.
          </p>
          <h2>Para qué los usamos</h2>
          <ul>
            <li>Responder tus mensajes y acompañarte en oración.</li>
            <li>Gestionar tu solicitud para servir como voluntario.</li>
            <li>Enviarte el boletín, si te suscribes.</li>
            <li>[Otras finalidades que defina la iglesia]</li>
          </ul>
          <h2>Peticiones de oración</h2>
          <p>
            Tratamos las peticiones de oración con confidencialidad. Si marcas tu petición como
            confidencial, solo la conoce el equipo pastoral.
          </p>
          <h2>Tus derechos</h2>
          <p>Como titular de los datos, conforme a la Ley 1581 de 2012, puedes:</p>
          <ul>
            <li>Conocer, actualizar y rectificar tus datos.</li>
            <li>Pedir prueba de la autorización que nos diste.</li>
            <li>Saber cómo hemos usado tus datos.</li>
            <li>Presentar quejas ante la Superintendencia de Industria y Comercio.</li>
            <li>Revocar la autorización o pedir que eliminemos tus datos.</li>
          </ul>
          <h2>Cómo ejercerlos</h2>
          <p>
            Escríbenos a {siteConfig.contacto.correo}. [Procedimiento y tiempos de respuesta por
            definir]
          </p>
          <h2>Vigencia</h2>
          <p>[Fecha de entrada en vigencia y periodo de conservación de los datos]</p>
        </Container>
      </Section>
    </>
  );
}
