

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
        break;

        case 1: 
        return "paper";
        break;

        case 2: 
        return "scissors";
        break;

        default:
            return "Unexpected Entry"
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
    } else if (computerChoice === r && humanChoice === p) {
        humanScore += 1
        console.log(`${p} beats ${r}. You won!`)
    } else if (computerChoice === r && humanChoice === s) {
        computerScore += 1
        console.log(`${s} cannot beat ${r}. You lost.`)
    } else if (computerChoice === p && humanChoice === p) {
        
        console.log(`It is a tie. ${p} cannot beat ${p}`)
    } else if (computerChoice === p && humanChoice === s) {
        humanScore += 1
        console.log(`${s} beats ${p}. You won!`)
    } else if (computerChoice === p && humanChoice === r) {
        computerScore += 1
        console.log(`${r} cannot beat ${p}. You lost.`)
    } else if (computerChoice === s && humanChoice === r) {
        humanScore += 1
        console.log(`${r} beats ${s}. You won!`)
    } else if (computerChoice === s && humanChoice === p) {
        computerScore += 1
        console.log(`${p} cannot beat ${s}. You lost.`)
    } else if (computerChoice === s && humanChoice === s) {
        
        console.log(`${s} cannot beat ${s}. It is a tie.!`)
    }
}



let humanScore = 0
let computerScore = 0

// put all the helper functions in an overriding function to play the game

function playGame(rounds) {





for ( let i = 0; i < rounds; i++) {
    const computerChoice = getComputerChoice()
    const humanChoice = getHumanChoice()
    let currentAnswer = playRound(computerChoice, humanChoice)
    console.log(currentAnswer)
} 


if (humanScore > computerScore) {

    return `You won!.\nYour Score: ${humanScore}\nComputerScore: ${computerScore}`
} else {
    return `You lost!.\nYour Score: ${humanScore}\nComputerScore: ${computerScore}`
}


}

playGame(3)