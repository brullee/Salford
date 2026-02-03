import { View, StyleSheet, Image, Dimensions } from 'react-native';

export default function Splash() {
  const { width, height } = Dimensions.get('window');

  return (
    <View style={[styles.container, { width, height }]}>

      <Image
        source={require('../src/assets/Salford.png')}
        style={{
          width: width * 0.60,
          resizeMode: 'contain',
          marginBottom: 100
        }}
      />

      <View style={{
        position: 'absolute',
        width: width * 1.1,
        height: width * 1.1,
        borderRadius: (width * 1.1) / 2,
        backgroundColor: 'rgba(8,126,139,0.7)',
        bottom: -140,
      }} />

      <View style={{
        position: 'absolute',
        width: width,
        height: width,
        borderRadius: width / 2,
        backgroundColor: 'rgba(8,126,139,0.8)',
        bottom: -140,
      }} />

      <View style={{
        position: 'absolute',
        width: width * 0.75,
        height: width * 0.75,
        borderRadius: (width * 0.75) / 2,
        backgroundColor: 'rgba(8,126,139,1)',
        bottom: -100,
        left: width * 0.125
      }} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#ffffff',
    justifyContent: 'center',
    alignItems: 'center',
    flex: 1
  }
});
