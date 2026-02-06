// Crea un componente funzione Counter e crea una nuova variabile di stato chiamata counter inizializzata a 0. Il componente Counter dovrebbe renderizzare il valore di counter all'interno di un tag h2, e il valore di counter dovrebbe essere incrementato di 1 ogni volta che l'utente clicca su un pulsante. Suggerimento: usa l'hook useState;

// Quando si chiama la funzione "setter" per incrementare il contatore, il parametro dovrebbe essere una funzione o un valore immediato? Perché? Scrivi la risposta in un commento. Dovrebbe esser un valore immediato, che rappresenta il valore da cui parte il contatore, se però si vuole garantire l'incremento in base al valore corrente è uso comune passare una funzione di aggiornamento ((c) => c+1)

// Modifica il componente Counter in modo che il valore iniziale del contatore e l'incremento siano passati come props al componente;

// Estrai il tag h2 che mostra la variabile di stato counter in un nuovo componente chiamato CounterDisplay e renderizzalo all'interno del componente Counter, passandogli la variabile di stato count come prop;

// Aggiungi un pulsante per decrementare e un pulsante per resettare al componente Counter. Il pulsante per decrementare dovrebbe decrementare il contatore della quantità passata come prop, e il pulsante per resettare dovrebbe riportare il contatore al valore iniziale passato come prop.

import { useEffect, useState } from "react";
import { CounterDisplay } from "./CounterDisplay";
import { Clock } from "./Clock";

type ValoreIniziale = {
  start: number;
  increment: number;
  decrement: number;
};

export function Counter({ start, increment, decrement }: ValoreIniziale) {
  const [counter, setcontatore] = useState(start);

  useEffect(() => {
    console.log(`The Counter is now ${counter}`);
  }, [counter]);

  // Crea un componente Clock che renderizza l'ora corrente all'interno di un tag h2. Utilizza l'hook useEffect per aggiornare l'orario ogni secondo.

  function up() {
    setcontatore(counter + increment);
  }

  function down() {
    setcontatore(counter - decrement);
  }

  function reset() {
    setcontatore(start);
  }

  return (
    <div>
      <CounterDisplay count={counter} />
      <button onClick={up}>Incrementa</button>
      <button onClick={down}>Decrementa</button>
      <button onClick={reset}>Resetta</button>

      <Clock />
    </div>
  );
}

// Consigli soluzione

// Tipizzazione delle props:
// È consigliato utilizzare "interface" al posto di "type" per la dichiarazione delle props, in linea con le best practice TypeScript. Questo migliora la leggibilità e l'estendibilità del codice.
// Esempio: interface CounterProps { start: number; increment: number; decrement: number; }

// Nomenclatura delle variabili e delle funzioni:
// Il nome del setter dello stato (setcontatore) non è coerente con la convenzione inglese utilizzata per la variabile di stato (counter). Si raccomanda di usare setCounter sia per coerenza che per chiarezza.
// Aggiornamento dello stato con useState:
// Per garantire l’aggiornamento corretto del contatore anche in presenza di aggiornamenti asincroni, è preferibile utilizzare la funzione updater di useState. Questo vale sia nelle funzioni di incremento che di decremento:

// setCounter((prev) => prev + increment); setCounter((prev) => prev - decrement);

// Il commento inserito sul comportamento della funzione setter andrebbe chiarito meglio. Una formulazione consigliata:

// // È preferibile utilizzare la funzione updater (es. prev => prev + 1) quando si aggiorna lo stato basandosi sul valore precedente, // per assicurarsi che l'aggiornamento sia consistente anche in caso di aggiornamenti accodati da React. // Approfondimento: https://react.dev/reference/react/useState#updating-state-based-on-the-previous-state

// Gestione dei valori di incremento/decremento:
// Non viene gestito il caso in cui increment o decrement siano valori non validi (es. minori o uguali a zero). Si consiglia di aggiungere un controllo sulle props o valori di default:

// Esempio: const effectiveIncrement = increment > 0 ? increment : 1; const effectiveDecrement = decrement > 0 ? decrement : 1;

// Struttura del progetto:
// È consigliato rinominare il file in Counter.tsx: App.tsx solitamente funge da punto di ingresso dell'applicazione, mentre il componente Counter dovrebbe avere un file dedicato.
