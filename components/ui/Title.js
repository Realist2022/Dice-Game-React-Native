import { Text, StyleSheet, View } from "react-native";
import React from "react";
import Colors from "../../constants/colors";

const Title = ({ children }) => {
  return (
    <View style={styles.titleContainer}>
      <Text style={styles.title}>{children}</Text>
    </View>
  );
};

export default Title;

const styles = StyleSheet.create({
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "yellow",
    borderWidth: 2,
    borderColor: "yellow",
    padding: 12,
    textAlign: "center",
    borderRadius: 8,
    marginBottom: 24,
    backgroundColor: Colors.primary500,
  },
  titleContainer: {
    width: '80%',
  },
});
