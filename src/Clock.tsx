// Crea un componente Clock che renderizza l'ora corrente all'interno di un tag h2. Utilizza l'hook useEffect per aggiornare l'orario ogni secondo.

import { useEffect, useState } from "react";

export function Clock() {
  const [orario, setOrario] = useState(new Date().toLocaleTimeString());

  useEffect(() => {
    const timer = setInterval(() => {
      setOrario(new Date().toLocaleTimeString());
    }, 1000);

    return () => {
      clearInterval(timer);
    };
  }, []);

  return <h2>Ora Attuale: {orario}</h2>;
}
