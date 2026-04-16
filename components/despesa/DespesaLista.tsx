import { FlatList } from 'react-native';

import { Despesa } from '@/constants/despesas';

import { DespesaItem } from './DespesaItem';

type DespesaListaProps = {
  despesas: Despesa[];
};

export function DespesaLista({ despesas }: DespesaListaProps) {
  return (
    <FlatList
      data={despesas}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => <DespesaItem despesa={item} />}
    />
  );
}
