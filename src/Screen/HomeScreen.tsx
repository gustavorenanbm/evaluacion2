import { View, StyleSheet } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../Navegacion/Stack';
import BotonPrimario from '../Componentes/BotonPrimario';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

const HomeScreen = ({ navigation }: Props) => {
  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <BotonPrimario 
          label="Imagen 1" 
          onPress={() => navigation.navigate('Imagenuno')} 
          style={styles.btn} 
        />
        <BotonPrimario 
          label="Imagen 2" 
          onPress={() => navigation.navigate('Imagendos')} 
          style={styles.btn} 
        />
      </View>
      <View style={styles.row}>
        <BotonPrimario 
          label=">=" 
          onPress={() => navigation.navigate('Mayor')} 
          style={styles.btn} 
        />
        <BotonPrimario 
          label="<=" 
          onPress={() => navigation.navigate('Menor')} 
          style={styles.btn} 
        />
      </View>
    </View>
  );
};

export default HomeScreen;


const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: 'center', backgroundColor: '#f4f6f9' },
  row: { flexDirection: 'row', gap: 16, marginBottom: 16, justifyContent: 'center' },
  btn: { flex: 1, minWidth: 140 },
});
