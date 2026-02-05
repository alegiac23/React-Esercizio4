// Estrai il tag h2 che mostra la variabile di stato counter in un nuovo componente chiamato CounterDisplay e renderizzalo all'interno del componente Counter, passandogli la variabile di stato count come prop;

type Count = {
  count: number;
};

export function CounterDisplay({ count }: Count) {
  return <h2>{count}</h2>;
}
