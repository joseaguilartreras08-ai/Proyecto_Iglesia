"use client";

import { useState } from "react";
import { Button } from "./Button";
import { Modal } from "./Modal";

export function ModalDemo() {
  const [abierto, setAbierto] = useState(false);
  return (
    <>
      <Button variante="secundario" onClick={() => setAbierto(true)}>
        Abrir modal
      </Button>
      <Modal abierto={abierto} onCerrar={() => setAbierto(false)} titulo="Modal de ejemplo">
        <p>Atrapa el foco, se cierra con Esc y devuelve el foco al botón que lo abrió.</p>
      </Modal>
    </>
  );
}
