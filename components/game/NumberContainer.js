import { View, Text, StyleSheet } from 'react-native'
import React, { Children } from 'react'
import Colors from '../../constants/colors'

const NumberContainer = ({ children }) => {
  return (
    <View style={styles.container}>
      <Text>{children}</Text>
    </View>
  )
}

export default NumberContainer

const styles = StyleSheet.create({
    container: {
        borderWidth: 4,
        borderColor: Colors.accent500,
        margin: 24,
        padding: 30,
        borderRadius: 8,
        alignItems: 'center',
        justifyContent: 'center',
        },
    });