import { StyleSheet, Text, View } from "react-native";
import { LinearGradient } from 'expo-linear-gradient';
import Colors from "../../constants/colors";

const Card = ({ children }) => {
  return (
    <LinearGradient colors={Colors.gradient} style={styles.card}>
      {children}
    </LinearGradient>
  );
};

export default Card;

const styles = StyleSheet.create({
  card: {
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    flexWrap: "wrap",
    padding: 16,
    borderColor: '#ffd700',
    borderWidth: 2,
    marginBottom: 12,
    borderRadius: 16,
    width: '80%',
    alignSelf: 'center',
  },
});
