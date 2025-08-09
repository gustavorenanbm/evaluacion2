import { TouchableOpacity, Text, StyleSheet, ViewStyle } from 'react-native';

type Props = {
  label: string;
  onPress: () => void;
  style?: ViewStyle;
};

const BotonPrimario= ({ label, onPress, style }: Props) => {
  return (
    <TouchableOpacity 
    style={[styles.btn, style]} 
    onPress={onPress} 
    activeOpacity={0.8}>
      <Text style={styles.txt}>{label}</Text>
    </TouchableOpacity>
  );
}
export default BotonPrimario;


const styles = StyleSheet.create({
  btn: {
    backgroundColor: '#2c7be5',
    paddingVertical: 16,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 2,
  },
  txt: { color: '#fff', fontWeight: '600', fontSize: 16 },
});
