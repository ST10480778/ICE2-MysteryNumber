import { useState } from 'react';
import { StyleSheet, TouchableHighlight, Text, View, TextInput, Alert, BackHandler } from 'react-native';

export default function App() {
  const [userInput, setuserInput] = useState('');
  const [randomNumber, setrandomNumber] = useState(Math.floor(Math.random() * 49) + 1);
  const [guessCount, setGuessCount] = useState(0);

 
  const handleGuess = () => {
    const guess = parseInt(userInput);
    if (isNaN(guess) || guess < 1 || guess > 50) {
      Alert.alert('Invalid input', 'Please enter a number between 1 and 50');
      return;
    }

    setGuessCount(prev => prev + 1);

    if (guess < randomNumber) {
      Alert.alert('Too Low!', ` Guess count: ${guessCount + 1}`);
    } else if (guess > randomNumber) {
      Alert.alert('Too High!', `Guess count: ${guessCount + 1}`);
    } else {
      Alert.alert(
        'Correct!',
        `You guessed it in ${guessCount + 1} tries! Starting a new game.`
      );
    }
  };

  const handleExit = () => {
    BackHandler.exitApp();
  };

  console.log("App starting up");
  return (
    <View style={styles.container}>
      <Text  style={styles.lable}>Guessing Game</Text>
      <View>
        <TextInput style={styles.inputBox}
          placeholder='Guess Number (1 - 50)'
          value={userInput}
          onChangeText={text => setuserInput(text)} />
        <View style={styles.row}>
          <TouchableHighlight style={styles.tile} onPress={handleGuess}>
            <Text style={styles.text}>Guess</Text>
          </TouchableHighlight>
          <TouchableHighlight style={styles.tile} onPress={() => setuserInput('')}>
            <Text style={styles.text}>Clear</Text>
          </TouchableHighlight>
          <TouchableHighlight style={styles.tile} onPress={handleExit}>
            <Text style={styles.text}>Exit</Text>
          </TouchableHighlight>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#D35CA1',
    alignItems: 'center',
    justifyContent: 'center',
    color:'#ffff'
  },
  lable: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  tile: {
    width: 50,
    height: 40,
    backgroundColor: '#D38E5C',
    margin: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  inputBox: {
    borderWidth: 2,
    color:'#ffff'
  },
  row: {
    flexDirection: 'row'
  },
  text: {
    color:'#ffff'
  },
});