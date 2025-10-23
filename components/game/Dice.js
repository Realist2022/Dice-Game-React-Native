import React, { useRef, useEffect, useState } from 'react';
import { Animated, Easing, Image, StyleSheet, View } from 'react-native';

// You can use your own dice images (dice1.png, dice2.png, ... dice6.png) in assets/dice/
const diceImages = [
  require('../../assets/dice/dice1.png'),
  require('../../assets/dice/dice2.png'),
  require('../../assets/dice/dice3.png'),
  require('../../assets/dice/dice4.png'),
  require('../../assets/dice/dice5.png'),
  require('../../assets/dice/dice6.png'),
];


const Dice = ({ number, rolling }) => {
  const shakeAnim = useRef(new Animated.Value(0)).current;
  const [displayNumber, setDisplayNumber] = useState(number);

  useEffect(() => {
    let interval;
    if (rolling) {
      // Cycle through dice faces quickly for spinning effect
      interval = setInterval(() => {
        setDisplayNumber(Math.floor(Math.random() * 6) + 1);
      }, 60);
      Animated.sequence([
        Animated.timing(shakeAnim, {
          toValue: 1,
          duration: 500,
          easing: Easing.bounce,
          useNativeDriver: true,
        }),
        Animated.timing(shakeAnim, {
          toValue: 0,
          duration: 200,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      setDisplayNumber(number);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [rolling, shakeAnim, number]);

  // Dramatic 3D effect: alternate rotation directions and add scale
  const rotateX = shakeAnim.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: ['0deg', '120deg', '-120deg'],
  });
  const rotateY = shakeAnim.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: ['0deg', '-120deg', '120deg'],
  });
  const scale = shakeAnim.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: [1, 1.4, 1],
  });

  return (
    <View style={styles.diceContainer}>
      <Animated.View
        style={{
          transform: [
            { rotateX },
            { rotateY },
            { scale },
          ],
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 12 },
          shadowOpacity: 0.5,
          shadowRadius: 18,
          elevation: 16,
        }}
      >
        <Image source={diceImages[displayNumber - 1]} style={styles.diceImage} />
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  diceContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  diceImage: {
    width: 80,
    height: 80,
    resizeMode: 'contain',
    margin: 16,
    borderRadius: 12,
    backgroundColor: '#fff',
    zIndex: 2,
  },
});

export default Dice;
