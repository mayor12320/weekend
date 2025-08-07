


let randomNumber = Math.floor(Math.random() * 100) + 0;
console.log("The random suggested number is: " + randomNumber);

let userGuess = (prompt("Guess a number between 0 to 100:"));

if (userGuess < 0 || userGuess > 100) {
    alert("You can only select a number from 0 to 100.");
} else if (userGuess >= 70  ) {
alert ("A")
} else if (userGuess   > 69 ||  60 ) {
    alert ("B")
}else if (userGuess < 59 || 50) {
    alert ("C")
} else if (userGuess < 49 || 45) {
    alert ("D")
}