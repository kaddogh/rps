

const gameElements = ["rock", "paper", "scissors"]



/* console.log("Hello Player")
function getComputerChoice(arr) {
    const minIndex = 0
    const maxIndex = arr.length - 1 
    const randomIndex = Math.floor(Math.random() * (maxIndex - minIndex + 1 ) + minIndex)
    const computerChoice = arr[randomIndex]
    return computerChoice
}

const computerChoice = getComputerChoice(gameElements)

*/

function getComputerChoice() {

    const max = gameElements.length
    const randomIndex = Math.floor(Math.random() * max)
    

    switch (randomIndex) {
        case 0: 
          return "rock";
        case 1: 
          return "paper";
        case 2: 
          return "scissors";
        default:
          throw new Error(`Unexpected randomIndex: ${randomIndex}`)
    }
}



function getHumanChoice() {
    const choice = prompt("Rock, Paper or Scissors?: ")
    return choice.toLowerCase()
}



//Play one game round

function playRound(computerChoice, humanChoice) {

   
    const r = gameElements[0]
    const p = gameElements[1]
    const s = gameElements[2]

    if (computerChoice === r && humanChoice === r) {
        console.log(`It is a tie. ${r} cannot beat ${r}`)
        return "tie"
    } else if (computerChoice === r && humanChoice === p) {
        console.log(`${p} beats ${r}. You won!`)
        return "win"
    } else if (computerChoice === r && humanChoice === s) {
        console.log(`${s} cannot beat ${r}. You lost.`)
        return "loss"
    } else if (computerChoice === p && humanChoice === p) {
        console.log(`It is a tie. ${p} cannot beat ${p}`)
        return "tie"
    } else if (computerChoice === p && humanChoice === s) {
        console.log(`${s} beats ${p}. You won!`)
        return "win"
    } else if (computerChoice === p && humanChoice === r) {
        console.log(`${r} cannot beat ${p}. You lost.`)
        return "loss"
    } else if (computerChoice === s && humanChoice === r) {
        console.log(`${r} beats ${s}. You won!`)
        return "win"
    } else if (computerChoice === s && humanChoice === p) {
        console.log(`${p} cannot beat ${s}. You lost.`)
        return "loss"
    } else if (computerChoice === s && humanChoice === s) {
        console.log(`${s} cannot beat ${s}. It is a tie.!`)
        return "tie"
    }
}





// put all the helper functions in an overriding function to play the game

function playGame(rounds) {

let humanScore = 0
let computerScore = 0

for ( let i = 0; i < rounds; i++) {
    const computerChoice = getComputerChoice()
    const humanChoice = getHumanChoice()
    let currentAnswer = playRound(computerChoice, humanChoice)
    
    if (currentAnswer === "win") {

        humanScore += 1
        
        
    } else if (currentAnswer === "loss") {
        computerScore += 1
        
    } else if (currentAnswer === "tie") {
        
    }
} 


if (humanScore > computerScore) {

    console.log(`You won the game!\nYour Score: ${humanScore}\nComputer Score: ${computerScore}`)
} else if (computerScore > humanScore){
    console.log(`You lost the game.\nYour Score: ${humanScore}\nComputer Score: ${computerScore}`)
} else {
    console.log(`The game is a tie.\nYour Score: ${humanScore}\nComputer Score: ${computerScore}`)
}


}

playGame(5)