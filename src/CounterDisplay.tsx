// Estrai il tag h2 che mostra la variabile di stato counter in un nuovo componente chiamato CounterDisplay e renderizzalo all'interno del componente Counter, passandogli la variabile di stato count come prop;

type Count = {
  count: number;
};

export function CounterDisplay({ count }: Count) {
  return <h2>{count}</h2>;
}

// Consigli soluzione

// Tipizzazione della prop:
// Si consiglia di usare "interface" anche per la prop count.
// Esempio: interface CounterDisplayProps { count: number; }

// Implementazione della funzione corretta; nulla da modificare a livello logico.
// File: src/main.tsx

// L'importazione e il rendering del componente sono corretti.
// File: src/App.css e src/index.css

// Gli stili sono adeguati, nessuna modifica richiesta.
// Suggerimenti ulteriori:

// Assicurarsi che tutte le props siano documentate e, dove possibile, tipizzate in modo chiaro.
// Considerare l'aggiunta di test per i casi limite, se il progetto lo richiede.
