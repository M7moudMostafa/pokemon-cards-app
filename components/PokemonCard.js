import { View, Text, StyleSheet, Platform, Image } from 'react-native';

const getTypeDetails = (type) => {
  switch(type.toLowerCase()) {
    case 'electric':
      return { borderColor: '#FFD700', emojie: '⚡' };
    case 'fire':
      return { borderColor: '#FF4500', emojie: '🔥 ' };
    case 'water':
      return { borderColor: '#1E90FF', emojie: '💧' };
    case 'grass':
      return { borderColor: '#32CD32', emojie: '🌿' };
    default:
      return { borderColor: '#000', emojie: '' };
  }
}

export default function PokemonCard({
  name,
  image,
  type,
  hp,
  moves,
  weaknesses
}) {
  const { borderColor, emojie } = getTypeDetails(type);
  return (
    <View style={Styles.card}>
      <View style={Styles.nameContainer}>
        <Text style={Styles.name}>{name}</Text>
        <Text style={Styles.hp}>❤️ {hp}</Text>
      </View>
      <Image source={image} style={Styles.image} accessibilityLabel={`${name} pokemon`} resizeMode="contain" />
      <View style={Styles.typeContainer}>
        <View style={[Styles.badge, { borderColor }]}>
          <Text style={Styles.emoji}>{emojie}</Text>
          <Text style={Styles.type}>{type}</Text>
        </View>
      </View>
      <View style={Styles.movesContainer}>
        <Text style={Styles.moves}>Moves: {moves.join(', ')}</Text>
      </View>
      <View style={Styles.weaknessesContainer}>
        <Text style={Styles.weaknesses}>Weaknesses: {weaknesses.join(', ')}</Text>
      </View>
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
  },
  nameContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 32,
  },
  name: {
    fontSize: 28,
    fontWeight: 'bold',
  },
  hp: {
    fontSize: 22,
  },
  image: {
    width: "100%",
    height: 200,
    marginBottom: 16,
  },
  typeContainer: {
    alignItems: 'center',
    marginBottom: 40
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 20,
    borderWidth: 4,
  },
  emoji: {
    fontSize: 30,
    marginRight: 12,
  },
  type: {
    fontSize: 22,
    fontWeight: 'bold',
  },
  movesContainer: {
    marginBottom: 16,
  },
  moves: {
    fontSize: 22,
    fontWeight: 'bold',
  },
  weaknessesContainer: {
    marginBottom: 8,
  },
  weaknesses: {
    fontSize: 22,
    fontWeight: 'bold',
  },
})