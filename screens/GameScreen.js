import { StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from 'react-native';
import { Accelerometer } from 'expo-sensors';
import Dice from "../components/game/Dice";
import Title from "../components/ui/Title";
import { useState, useEffect } from "react";
import NumberContainer from "../components/game/NumberContainer";
import PrimaryButton from "../components/ui/PrimaryButton";
import Card from "../components/ui/Card";
import InstructionText from "../components/ui/InstructionText";


function rollDice() {
  return Math.floor(Math.random() * 6) + 1;
}

const GameScreen = ({ userNumber, onGameOver }) => {
  // Shake detection state
  const [subscription, setSubscription] = useState(null);
  const [lastShake, setLastShake] = useState(Date.now());
  // Shake detection effect
  useEffect(() => {
    function handleAccelerometer({ x, y, z }) {
      const acceleration = Math.sqrt(x * x + y * y + z * z);
      if (acceleration > 1.7 && Date.now() - lastShake > 1200) {
        setLastShake(Date.now());
        if (!rolling) rollDiceHandler();
      }
    }
    Accelerometer.setUpdateInterval(100);
    const sub = Accelerometer.addListener(handleAccelerometer);
    setSubscription(sub);
    return () => {
      if (subscription) subscription.remove();
      sub.remove();
    };
  }, [rolling, lastShake]);
  const [rounds, setRounds] = useState(1);
  const [currentGuess, setCurrentGuess] = useState(rollDice());
  const [rolling, setRolling] = useState(false);

  useEffect(() => {
    setRounds(1);
    setCurrentGuess(rollDice());
  }, [userNumber]);

  useEffect(() => {
    if (currentGuess === userNumber) {
      onGameOver(rounds);
    }
  }, [currentGuess, userNumber, onGameOver, rounds]);

  function rollDiceHandler() {
    setRolling(true);
    setTimeout(() => {
      const newRoll = rollDice();
      setCurrentGuess(newRoll);
      setRounds((prev) => prev + 1);
      setRolling(false);
    }, 600);
  }

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View style={styles.screen}>
        <Title>Ultimate Dice Guessing Game</Title>
        <InstructionText>Opponent's Dice Roll</InstructionText>
        <Dice number={currentGuess} rolling={rolling} />
        <Card>
          <InstructionText>Press to roll the dice!</InstructionText>
          <View style={styles.buttonsContainer}>
            <PrimaryButton onPress={rollDiceHandler} disabled={rolling}>
              {rolling ? "Rolling..." : "Roll Dice"}
            </PrimaryButton>
          </View>
        </Card>
        <Text style={styles.roundsText}>Rolls: {rounds}</Text>
      </View>
    </SafeAreaView>
  );
};

export default GameScreen;

const styles = StyleSheet.create({
  higherLowerContainer: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  roundsText: {
    fontSize: 18,
    color: 'purple',
    marginTop: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  buttonsContainer: {
    flexDirection: "row",
    justifyContent: "space-evenly",
    alignItems: "center",
    flexWrap: "wrap",
    marginTop: 12,
    width: "100%",
    maxWidth: 320,
    alignSelf: 'center',
  },
  screen: {
    flex: 1,
    padding: 24,
    alignItems: "center",
    justifyContent: "center",
  },
});
