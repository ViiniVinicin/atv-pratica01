import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Despesa } from '@/constants/despesas';

type DespesaItemProps = {
  despesa: Despesa;
};

function getDataFormatada(data: Date) {
  const dia = String(data.getDate()).padStart(2, '0');
  const mes = String(data.getMonth() + 1).padStart(2, '0');
  const ano = data.getFullYear();

  return `${dia}/${mes}/${ano}`;
}

export function DespesaItem({ despesa }: DespesaItemProps) {
  return (
    <Pressable style={({ pressed }) => [styles.container, pressed && styles.pressed]}>
      <View>
        <Text style={styles.descricao}>{despesa.descricao}</Text>
        <Text style={styles.data}>{getDataFormatada(despesa.data)}</Text>
      </View>
      <View style={styles.valorContainer}>
        <Text style={styles.valor}>R$ {despesa.valor.toFixed(2)}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#7c3aed',
    borderRadius: 12,
    padding: 14,
    marginVertical: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#000000',
    shadowOpacity: 0.15,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  pressed: {
    opacity: 0.85,
  },
  descricao: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 4,
  },
  data: {
    color: '#ede9fe',
    fontSize: 12,
  },
  valorContainer: {
    minWidth: 96,
    backgroundColor: '#ffffff',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    alignItems: 'center',
  },
  valor: {
    color: '#5b21b6',
    fontSize: 14,
    fontWeight: '700',
  },
});
