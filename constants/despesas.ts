export type Despesa = {
  id: string;
  descricao: string;
  valor: number;
  data: Date;
};

export const DESPESAS_EXEMPLO: Despesa[] = [
  {
    id: 'd1',
    descricao: 'Mercado da semana',
    valor: 128.9,
    data: new Date(2026, 3, 14),
  },
  {
    id: 'd2',
    descricao: 'Combustível',
    valor: 80,
    data: new Date(2026, 3, 12),
  },
  {
    id: 'd3',
    descricao: 'Conta de internet',
    valor: 99.9,
    data: new Date(2026, 3, 10),
  },
  {
    id: 'd4',
    descricao: 'Cinema',
    valor: 42.5,
    data: new Date(2026, 3, 4),
  },
  {
    id: 'd5',
    descricao: 'Farmácia',
    valor: 37.45,
    data: new Date(2026, 3, 1),
  },
  {
    id: 'd6',
    descricao: 'Assinatura de música',
    valor: 21.9,
    data: new Date(2026, 3, 20),
  },
];
