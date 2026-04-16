import { DespesaSaida } from '@/components/despesa/DespesaSaida';
import { DESPESAS_EXEMPLO } from '@/constants/despesas';

function getDateMinusDays(data: Date, dias: number) {
  const novaData = new Date(data);
  novaData.setDate(novaData.getDate() - dias);
  return novaData;
}

export default function DespesasRecentesScreen() {
  const hoje = new Date();
  const dataLimite = getDateMinusDays(hoje, 7);

  const despesasRecentes = DESPESAS_EXEMPLO.filter((despesa) => {
    return despesa.data >= dataLimite && despesa.data <= hoje;
  });

  return <DespesaSaida despesas={despesasRecentes} periodo="Últimos 7 dias" />;
}
