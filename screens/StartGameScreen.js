import { StyleSheet, View, TextInput, Alert,KeyboardAvoidingView, ScrollView } from "react-native";
import Colors from "../constants/colors";
import { TouchableWithoutFeedback, Keyboard } from 'react-native';
import { SafeAreaView } from 'react-native';
import PrimaryButton from "../components/ui/PrimaryButton";
import { useState } from "react";
import Title from "../components/ui/Title";
import Card from "../components/ui/Card";
import InstructionText from "../components/ui/InstructionText";


const StartGameScreen = ({ onPickNumber }) => {
  const [enteredNumber, setEnteredNumber] = useState("");

  const numberInputHandler = (enteredText) => {
    setEnteredNumber(enteredText);
  };

  function confirmInputHandler() {
    const chosenNumber = parseInt(enteredNumber);

    if (isNaN(chosenNumber) || chosenNumber <= 0 || chosenNumber > 6) {
      // show some error
      Alert.alert(
        "Invalid number!",
        "Number has to be a number between 1 and 6.",
        [
          {
            text: "Okay",
            style: "destructive",
            onPress: setEnteredNumber,
            resetInputHandler: resetInputHandler,
          },
        ]
      );
      return;
    }
    onPickNumber(chosenNumber);
  }

  function resetInputHandler() {
    setEnteredNumber("");
  }

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
      <SafeAreaView style={{ flex: 1 }}>
        <KeyboardAvoidingView style={[styles.rootContainer, { flex: 1, justifyContent: 'center', alignItems: 'center' }]} behavior="padding">
          <View style={{ width: '100%', alignItems: 'center' }}>
            <Title>Dice Hustle</Title>
            <Card>
              <View style={styles.centeredInstructionContainer}>
                <InstructionText>Guess Dice Number from 1 to 6, Then Roll!</InstructionText>
                <TextInput
                  style={styles.inputNumber}
                  keyboardType="number-pad"
                  onChangeText={numberInputHandler}
                  value={enteredNumber}
                />
              </View>
              <View style={styles.buttonsContainer}>
                <PrimaryButton onPress={confirmInputHandler}>Roll</PrimaryButton>
                <PrimaryButton onPress={resetInputHandler}>Reset</PrimaryButton>
              </View>
            </Card>
          </View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </TouchableWithoutFeedback>
  );
};

export default StartGameScreen;

const styles = StyleSheet.create({
  inputNumber: {
    height: 50,
    width: 180,
    borderColor: "yellow",
    borderWidth: 2,
    marginBottom: 12,
    textAlign: "center",
    fontSize: 20,
    fontWeight: "bold",
    backgroundColor: Colors.accent500,
    borderRadius: 8,
  },
  centeredInstructionContainer: {
    alignItems: "center",
    justifyContent: "center",
    width: "100%",
    marginBottom: 12,
    borderBlockColor: 'yellow',
    borderBlockWidth: 2,
  },
  inputContainer: {
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Colors.accent500,
    paddingBlock: 36,
    padding: 12,
    borderRadius: 8,

    elevation: 4,
    shadowColor: "black",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 6,
  },

  buttonsContainer: {
    flexDirection: "row",
    gap: 20,
    marginTop: 12,
    width: "100%",
    justifyContent: 'center',
  },

});
