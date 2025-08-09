import { View, Text, TextInput, StyleSheet } from 'react-native';

type Props = {
  label: string;
  value: string;
  onChangeText: (t: string) => void;
};

const NumeroInput = ({ label, value, onChangeText }: Props) => {
  return (
    <View style={styles.wrap}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        style={styles.input}
        value={value}
        onChangeText={onChangeText}
        placeholder="0"
        keyboardType="numeric"
      />
    </View>
  );
};

export default NumeroInput;

const styles = StyleSheet.create({
  wrap: { width: '100%', marginBottom: 14 },
  label: { marginBottom: 6, fontWeight: '600', color: '#222' },
  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#d7d7d7',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 12,
    fontSize: 16,
  },
});
