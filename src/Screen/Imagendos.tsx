import { View, Image, StyleSheet } from 'react-native';

const Imagendos = () => {
  return (
    <View style={styles.container}>
      <Image
        style={styles.img}
        resizeMode="cover"
        source={{ uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRIn7Wf4X8BbZ1lAaxfOD1L541AyhZmngGzfg&s' }}
      />
    </View>
  );
};

export default Imagendos;


const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#fff', justifyContent: 'center' },
  img: { width: '100%', height: 280, borderRadius: 12 },
});
