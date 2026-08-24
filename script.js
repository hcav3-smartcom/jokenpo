const result = document.querySelector('.result');
const humanScore = document.querySelector('#human-score');
const machineScore = document.querySelector('#machine-score');

let humanScoreNumber  = 0;
let machineScoreNumber = 0;
const playHuman = (humanChoice) => {

    playTheGame(humanChoice, playMachine());
}

const playMachine = () => {
    const choices = ['rock', 'paper', 'scissors'];
    const randomNumber = Math.floor(Math.random() * 3);

    return choices[randomNumber];
}


     /*OPTION 1

const playTheGame = (human, machine) => {
    console.log('humano:' + human + ' maquina:' + machine);

    if (human === machine) {
        result.innerHTML = 'DRAW 🟰';
    } else if (human === 'rock' && machine === 'scissors') {
        humanScoreNumber++;
        humanScore.innerHTML = humanScoreNumber;
        result.innerHTML = 'YOU WIN🏆';
    } else if (human === 'paper' && machine === 'rock') {
        humanScoreNumber++;
        humanScore.innerHTML = humanScoreNumber;
        result.innerHTML = 'YOU WIN🏆';
    } else if (human === 'scissors' && machine === 'paper') {
        humanScoreNumber++;
        humanScore.innerHTML = humanScoreNumber;
        result.innerHTML = 'YOU WIN🏆';
    } else {
        machineScoreNumber++;
        machineScore.innerHTML = machineScoreNumber;
        result.innerHTML = 'YOU LOSE😭 ';
    } 
}*/

/* OPTION 2 */
const playTheGame = (human, machine) => {
    console.log('humano:' + human + ' maquina:' + machine);

    if (human === machine) {
        result.innerHTML = 'DRAW 🟰';
    } else if (
        human === 'rock' && machine === 'scissors' ||
        human === 'paper' && machine === 'rock' ||
        human === 'scissors' && machine === 'paper'
    ) {
        humanScoreNumber++;
        humanScore.innerHTML = humanScoreNumber;
        result.innerHTML = 'YOU WIN🏆';

    } else {
        machineScoreNumber++;
        machineScore.innerHTML = machineScoreNumber;
        result.innerHTML = 'YOU LOSE😭 ';
    }
}