import { StyleSheet, Text, View } from 'react-native'
import Colors from '../../constants/colors'

const InstructionText = ({ children, style }) => {
  return (
    <View>
      <Text style={[styles.instructionText, style]}>{children}</Text>
    </View>
  )
}

export default InstructionText

const styles = StyleSheet.create({
  instructionText: {
    fontSize: 22,
    color: Colors.primary500,
    textAlign: 'center',
    fontFamily: 'open-sans',
    fontWeight: 'bold',
    marginVertical: 8,
    textShadowColor: Colors.accent500,
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
    borderBottomWidth: 2,
    borderBottomColor: Colors.accent500,
    paddingBottom: 4,
  },
})