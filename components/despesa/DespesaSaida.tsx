import { StyleSheet, View } from 'react-native';

import { Despesa } from '@/constants/despesas';

import { DespesaLista } from './DespesaLista';
import { DespesaSumario } from './DespesaSumario';

type DespesaSaidaProps = {
  despesas: Despesa[];
  periodo: string;
};

export function DespesaSaida({ despesas, periodo }: DespesaSaidaProps) {
  return (
    <View style={styles.container}>
      <DespesaSumario despesas={despesas} periodo={periodo} />
      <DespesaLista despesas={despesas} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f3ff',
    padding: 16,
  },
});
