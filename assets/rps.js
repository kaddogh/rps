console.log("Hello Player")

const gameElements = ["rock", "paper", "scissors"]

function getComputerChoice(arr) {
    const minIndex = 0
    const maxIndex = arr.length - 1 
    const randomIndex = Math.floor(Math.random() * (maxIndex - minIndex + 1 ) + minIndex)
    const computerChoice = arr[randomIndex]
    return computerChoice
}

const computerChoice = getComputerChoice(gameElements)