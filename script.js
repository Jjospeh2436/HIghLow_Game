function playHighLowGame() {
  // Welcome message
  window.alert("🎮 Welcome to the High-Low Number Guessing Game!");
  window.alert("I'm thinking of a number between 1 and 100...");


  const targetNumber = Math.floor(Math.random() * 100) + 1;

  let guess = 0;
  let loop = true;

  while(loop){
    let guessNum = parseInt(window.prompt("Give me a number between 1 and  100"));
    if(guessNum < targetNumber && targetNumber - guessNum <= 5){
      window.alert("Your number is sooo close but just a little too low");
      guess ++;
    } else if (guessNum < targetNumber) {
      window.alert("Your number is too low, guess higher");
      guess ++;
    } else if(guessNum > targetNumber && guessNum - targetNumber <= 5){
      window.alert("Your number is sooo close but just a little too high");
      guess ++;
    } else if (guessNum > targetNumber){
      window.alert("Your too high man, go lower!");
      guess ++;
    } else if (guessNum == targetNumber){
      if(guessNum >= 5){
        window.alert(`FINALLY! Took you long enough. Total tries ${guessNum}.`);
      } else if(guessNum < 5){
        window.alert(`Awesome stuff! Total tries ${guess}`);
      }
      
      if(window.confirm("Would you like to play again?") == true){
        playHighLowGame();
      } else {
        window.alert("Thanks for playing!")
        loop = false;
      }
    }
  }

}
playHighLowGame();
