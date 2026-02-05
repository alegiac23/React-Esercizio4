// Crea un componente funzione Counter e crea una nuova variabile di stato chiamata counter inizializzata a 0. Il componente Counter dovrebbe renderizzare il valore di counter all'interno di un tag h2, e il valore di counter dovrebbe essere incrementato di 1 ogni volta che l'utente clicca su un pulsante. Suggerimento: usa l'hook useState;

// Quando si chiama la funzione "setter" per incrementare il contatore, il parametro dovrebbe essere una funzione o un valore immediato? Perché? Scrivi la risposta in un commento. Dovrebbe esser un valore immediato, che rappresenta il valore da cui parte il contatore, se però si vuole garantire l'incremento in base al valore corrente è uso comune passare una funzione di aggiornamento ((c) => c+1)

// Modifica il componente Counter in modo che il valore iniziale del contatore e l'incremento siano passati come props al componente;

// Estrai il tag h2 che mostra la variabile di stato counter in un nuovo componente chiamato CounterDisplay e renderizzalo all'interno del componente Counter, passandogli la variabile di stato count come prop;

// Aggiungi un pulsante per decrementare e un pulsante per resettare al componente Counter. Il pulsante per decrementare dovrebbe decrementare il contatore della quantità passata come prop, e il pulsante per resettare dovrebbe riportare il contatore al valore iniziale passato come prop.

import { useState } from "react";
import { CounterDisplay } from "./CounterDisplay";

type ValoreIniziale = {
  start: number;
  increment: number;
  decrement: number;
};

export function Counter({ start, increment, decrement }: ValoreIniziale) {
  const [counter, setcontatore] = useState(start);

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
    </div>
  );
}
