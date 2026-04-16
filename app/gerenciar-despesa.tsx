import DateTimePicker, {
  DateTimePickerEvent,
} from '@react-native-community/datetimepicker';
import { useState } from 'react';
import {
  Alert,
  Button,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

function getDataFormatada(data: Date) {
  const dia = String(data.getDate()).padStart(2, '0');
  const mes = String(data.getMonth() + 1).padStart(2, '0');
  const ano = data.getFullYear();

  return `${dia}/${mes}/${ano}`;
}

export default function GerenciarDespesaScreen() {
  const [data, setData] = useState(new Date());
  const [valor, setValor] = useState('');
  const [descricao, setDescricao] = useState('');
  const [showPicker, setShowPicker] = useState(false);

  function handleSalvar() {
    Alert.alert(
      'Despesa pronta para cadastro',
      `Descrição: ${descricao || 'Sem descrição'}\nValor: R$ ${valor || '0,00'}\nData: ${getDataFormatada(data)}`
    );
  }

  function handleDateChange(event: DateTimePickerEvent, selectedDate?: Date) {
    if (Platform.OS === 'android') {
      setShowPicker(false);
    }

    if (event.type === 'set' && selectedDate) {
      setData(selectedDate);
    }
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.inputGroup}>
        <Text style={styles.label}>Valor da despesa</Text>
        <TextInput
          keyboardType="decimal-pad"
          value={valor}
          onChangeText={setValor}
          placeholder="0,00"
          style={styles.input}
        />
      </View>

      <View style={styles.inputGroup}>
        <Text style={styles.label}>Data da despesa</Text>
        <Pressable style={styles.dateInput} onPress={() => setShowPicker(true)}>
          <Text style={styles.dateInputText}>{getDataFormatada(data)}</Text>
        </Pressable>
        {showPicker && (
          <DateTimePicker value={data} mode="date" display="default" onChange={handleDateChange} />
        )}
      </View>

      <View style={styles.inputGroup}>
        <Text style={styles.label}>Descrição</Text>
        <TextInput
          value={descricao}
          onChangeText={setDescricao}
          placeholder="Informe a descrição da despesa"
          multiline
          style={[styles.input, styles.descriptionInput]}
        />
      </View>

      <Button title="Salvar despesa" onPress={handleSalvar} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    gap: 16,
  },
  inputGroup: {
    gap: 8,
  },
  label: {
    fontSize: 16,
    fontWeight: '700',
    color: '#312e81',
  },
  input: {
    borderWidth: 1,
    borderColor: '#c7d2fe',
    borderRadius: 12,
    backgroundColor: '#eef2ff',
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
    color: '#1f2937',
  },
  dateInput: {
    borderWidth: 1,
    borderColor: '#c7d2fe',
    borderRadius: 12,
    backgroundColor: '#eef2ff',
    paddingHorizontal: 14,
    paddingVertical: 14,
  },
  dateInputText: {
    fontSize: 16,
    color: '#1f2937',
  },
  descriptionInput: {
    minHeight: 120,
    textAlignVertical: 'top',
  },
});
