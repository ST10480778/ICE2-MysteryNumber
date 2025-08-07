import { useState } from 'react';
import {
  StyleSheet,
  TouchableHighlight,
  Text,
  View,
  TextInput,
  Alert,
  BackHandler
} from 'react-native';

export default function App() {
  const [userInput, setUserInput] = useState('');
  const [targetNumber, setTargetNumber] = useState(Math.floor(Math.random() * 100) + 1);
  const [guessCount, setGuessCount] = useState(0);

  const handleGuess = () => {
    const guess = parseInt(userInput);
    if (isNaN(guess) || guess < 1 || guess > 50) {
      Alert.alert('Invalid input', 'Please enter a number between 1 and 100');
      return;
    }

    setGuessCount(prev => prev + 1);

    if (guess < targetNumber) {
      Alert.alert('Too Low!', ` Guess count: ${guessCount + 1}`);
    } else if (guess > targetNumber) {
      Alert.alert('Too High!', ` Guess count: ${guessCount + 1}`);
    } else {
      Alert.alert(
        'Correct!',
        ` You guessed it in ${guessCount + 1} tries! Starting a new game.`,
        [{ text: 'OK', onPress: () => resetGame() }]
      );
    }
  };

  const resetGame = () => {
    setTargetNumber(Math.floor(Math.random() * 50) + 1);
    setGuessCount(0);
    setUserInput('');
  };

  const handleExit = () => {
    BackHandler.exitApp();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Guess the Number</Text>

      <TextInput
        style={styles.inputBox}
        placeholder="Enter a number (1 - 100)"
        keyboardType="numeric"
        value={userInput}
        onChangeText={text => setUserInput(text)}
      />

      <View style={styles.row}>
        <TouchableHighlight style={styles.tile} onPress={handleGuess}>
          <Text>Guess</Text>
        </TouchableHighlight>
        <TouchableHighlight style={styles.tile} onPress={() => setUserInput('')}>
          <Text>Clear</Text>
        </TouchableHighlight>
        <TouchableHighlight style={styles.tile} onPress={handleExit}>
          <Text>Exit</Text>
        </TouchableHighlight>
      </View>

      <Text style={{ marginTop: 20 }}>Number of guesses: {guessCount}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#D35CA1',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20
  },
  label: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  inputBox: {
    borderWidth: 2,
    borderColor: '#ffff',
    borderRadius: 5,
    width: 300,
    padding: 10,
    marginBottom: 20,
    textAlign: 'center',
    fontSize: 18,
  },
  row: {
    flexDirection: 'row',
    marginTop: 10,
  },
  tile: {
    width: 70,
    height: 45,
    backgroundColor: '#ffff',
    margin: 10,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 6,
  }
});
