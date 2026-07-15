import { View, Text, StyleSheet, Platform } from 'react-native';

export default function PokemonCard() {
  return (
    <View style={Styles.card}>
      <Text>Pokemon Card</Text>
    </View>
  );
}

const Styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    borderWidth: 2,
    padding: 16,
    margin: 16,
    ...Platform.select({
      ios: {
        shadowColor: '#333',
        shadowOffset: { width: 2, height: 2 },
        shadowOpacity: 0.3,
        shadowRadius: 4,
      },
      android: {
        elevation: 5,
      },
    }),
  }
})