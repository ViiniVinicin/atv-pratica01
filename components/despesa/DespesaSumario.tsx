import { StyleSheet, Text, View } from 'react-native';

import { Despesa } from '@/constants/despesas';

type DespesaSumarioProps = {
  despesas: Despesa[];
  periodo: string;
};

export function DespesaSumario({ despesas, periodo }: DespesaSumarioProps) {
  const somaDespesas = despesas.reduce((acumulador, despesa) => {
    return acumulador + despesa.valor;
  }, 0);

  return (
    <View style={styles.container}>
      <Text style={styles.periodo}>{periodo}</Text>
      <Text style={styles.valor}>R$ {somaDespesas.toFixed(2)}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#ddd6fe',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    marginBottom: 12,
  },
  periodo: {
    color: '#4c1d95',
    fontSize: 16,
    fontWeight: '700',
  },
  valor: {
    color: '#312e81',
    fontSize: 16,
    fontWeight: '800',
  },
});
