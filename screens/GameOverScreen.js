import { StyleSheet, Text, View, Image } from 'react-native'
import { SafeAreaView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const GameOverScreens = ({ userNumber, roundsNumber, onStartNewGame }) => {
  return (
    <SafeAreaView style={styles.gradient}>
      <LinearGradient colors={["#1e3a5f", "#14b8a6"]} style={styles.rootContainer}>
        <View style={styles.imageWrapper}>
          <Image source={require('../assets/gameOver.png')} style={styles.image} />
        </View>
        <Text style={styles.title}>Congratulations!</Text>
        <Text style={styles.info}>You won the game!</Text>
        <Text style={styles.info}>Number was: <Text style={styles.number}>{userNumber}</Text></Text>
        <Text style={styles.info}>Rounds taken: <Text style={styles.rounds}>{roundsNumber}</Text></Text>
        <Text style={styles.button} onPress={onStartNewGame}>Start New Game</Text>
      </LinearGradient>
    </SafeAreaView>
  )
}

export default GameOverScreens
// ...existing code...

const styles = StyleSheet.create({
    gradient: {
     flex: 1,
    },
  imageWrapper: {
    width: 140,
    height: 140,
    borderRadius: 70,
    overflow: 'hidden',
    marginBottom: 20,
     backgroundColor: '#f3f4f6',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 10,
  },
  image: {
    width: 140,
    height: 140,
    borderRadius: 70,
  },
  rootContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 24,
    paddingHorizontal: 16,
    backgroundColor: 'transparent',
    borderRadius: 32,
    margin: 16,
    borderWidth: 3,
    borderColor: '#ffd700',
    maxWidth: 400,
    width: '90%',
    alignSelf: 'center',
  },
  title: {
     fontSize: 32,
     fontWeight: 'bold',
     color: '#ffd700',
     marginBottom: 8,
     textShadowColor: '#1e3a5f',
     textShadowOffset: { width: 2, height: 2 },
     textShadowRadius: 4,
  },
  info: {
     fontSize: 20,
     marginBottom: 6,
     color: '#f3f4f6',
     textAlign: 'center',
  },
  number: {
     fontWeight: 'bold',
     color: '#14b8a6',
     fontSize: 22,
  },
  rounds: {
     fontWeight: 'bold',
     color: '#ffd700',
     fontSize: 22,
  },
  button: {
     marginTop: 24,
     fontSize: 20,
     color: '#1e3a5f',
     backgroundColor: '#ffd700',
     paddingVertical: 14,
     paddingHorizontal: 36,
     borderRadius: 24,
     overflow: 'hidden',
     fontWeight: 'bold',
     elevation: 2,
     textAlign: 'center',
  },
})