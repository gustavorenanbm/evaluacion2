import { View, Image, StyleSheet } from 'react-native';

const Imagenuno = () => {
  return (
    <View style={styles.container}>
      <Image
        style={styles.img}
        resizeMode="cover"
        source={{ uri: 'https://cdn-icons-png.flaticon.com/512/3577/3577429.png' }}
      />
    </View>
  );
}
export default Imagenuno;
const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#fff', justifyContent: 'center' },
  img: { width: '100%', height: 280, borderRadius: 12 },
});
