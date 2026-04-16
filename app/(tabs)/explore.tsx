import { DespesaSaida } from '@/components/despesa/DespesaSaida';
import { DESPESAS_EXEMPLO } from '@/constants/despesas';

export default function TodasDespesasScreen() {
  return <DespesaSaida despesas={DESPESAS_EXEMPLO} periodo="Período total" />;
}
