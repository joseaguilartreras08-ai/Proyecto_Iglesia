import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/lib/site-config";
import { Marca } from "./Marca";
import { MobileMenu } from "./MobileMenu";
import { NavEscritorio } from "./NavEscritorio";

export function Header() {
  return (
    <header className="tema-oscuro sticky top-0 z-30 border-b border-oro/30 bg-negro">
      <Container className="flex h-16 items-center justify-between gap-2 xl:h-18">
        <Marca />
        <div className="flex items-center gap-1 sm:gap-3">
          <NavEscritorio />
          {/* RF-23: siempre visible, también en móvil. */}
          {siteConfig.modulos.enVivo && (
            <Button href="/en-vivo" variante="en-vivo" tamano="sm" className="whitespace-nowrap">
              EN VIVO
            </Button>
          )}
          <MobileMenu />
        </div>
      </Container>
    </header>
  );
}
