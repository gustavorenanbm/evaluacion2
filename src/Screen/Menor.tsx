import { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import NumeroInput from '../Componentes/NumeroInput';
import BotonPrimario from '../Componentes/BotonPrimario';

export default function Menor() {
  const [a, setA] = useState('');
  const [b, setB] = useState('');
  const [msg, setMsg] = useState('');

  const comparar = () => {
    const n1 = Number(a);
    const n2 = Number(b);
    if (Number.isNaN(n1) || Number.isNaN(n2)) {
      setMsg('Ingresa números válidos');
      return;
    }
    if (n1 < n2) setMsg(`${n1} es menor que ${n2}`);
    else if (n1 === n2) setMsg(`${n1} y ${n2} son iguales`);
    else setMsg(`${n1} no es menor o igual que ${n2}`);
  };

  return (
    <View style={styles.container}>
      <NumeroInput label="Número 1" value={a} onChangeText={setA} />
      <NumeroInput label="Número 2" value={b} onChangeText={setB} />
      <BotonPrimario label="<=" onPress={comparar} />
      <Text style={styles.result}>{msg}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fefefe' },
  result: { marginTop: 18, fontSize: 16, fontWeight: '600', color: '#333' },
});
