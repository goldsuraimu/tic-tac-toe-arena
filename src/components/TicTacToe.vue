<template>
  <div id="playground">
    <table @click="handlePosition(Number(($event.target as HTMLElement).dataset.id))">
      <tbody>
        <tr v-for="row in totalCells" :key="row.id">
          <Cell v-for="cell in row.cells" :key="cell.id" :cell="cell" :data-id="cell.id" />
        </tr>
      </tbody>
    </table>
  </div>
  <template v-if="gameOverFlag">
    <div class="won-message">
      <p v-if="winningPlayer === 'draw'">It's a draw!</p>
      <p v-else>{{ winningPlayer }} won!</p>
      <button id="reset-game" @click="resetGame">Play Again</button>
    </div>
  </template>
</template>

<script setup lang="ts">
import Cell from './Cell.vue';
import { reactive, ref, watch } from 'vue';
import type { RowInter } from '@/types';

const props = defineProps(['options']);
const emit = defineEmits(['update:options']);

const gameOverFlag = ref(false);
const winningPlayer = ref(''); // player, computer
const whoseTurn = ref(''); // playerTurn, computerTurn
const row = 3;
const column = 3;
const playerPosition: number[] = [];
const computerPosition: number[] = [];
const emptyPosition = Array.from({ length: row * column }, (_, index) => index + 1); //[1~9]
const winningCombinations = [
  [1, 2, 3], [4, 5, 6], [7, 8, 9], // rows
  [1, 4, 7], [2, 5, 8], [3, 6, 9], // columns
  [1, 5, 9], [3, 5, 7] // diagonals
];
const totalCells = reactive<RowInter[]>([]);
createCells(row, column);
// This code initializes a 3x3 grid for a Tic Tac Toe game.
// totalCells = reactive[{
//   id: 1,
//     cells: [
//       { id: 1, isClicked: false, value: ''},
//       { id: 2, isClicked: false, value: ''},
//       { id: 3, isClicked: false, value: ''}
//     ],
//   id: 2,...
// }]


// Watchers

// This watcher switches the current turn when the options change
watch(() => props.options.decideTurn, (newValue) => {
  whoseTurn.value = newValue;
});

watch(whoseTurn, (newValue) => {
  if (newValue === 'computerTurn') {
    computerTurn();
  }
});


//functions

// This function resets the game state
function resetGame() {
  gameOverFlag.value = false;
  winningPlayer.value = '';
  playerPosition.length = 0;
  computerPosition.length = 0;
  emptyPosition.splice(0, emptyPosition.length, ...Array.from({ length: row * column }, (_, index) => index + 1));
  totalCells.forEach(row => {
    row.cells.forEach(cell => {
      cell.isClicked = false;
      cell.value = '';
    });
  });
  const gameLevel = '';
  const decideTurn = '';
  emit('update:options', {gameLevel, decideTurn});
}

function createCells(row: number, column: number) {
  for (let i = 1; i <= row; i++) {
    const cells = [];
    for (let j = 1; j <= column; j++) {
      cells.push({
        id: j + (i - 1) * row,
        isClicked: false,
        value: ''
      });
    }
    totalCells.push({
      id: i,
      cells
    });
  }
}

// This function handles a current player's move at a given position
function handlePosition(id: number) {
  if (gameOverFlag.value || !whoseTurn.value) return;
  totalCells.forEach(row => {
    row.cells.forEach(cell => {
      if (cell.id === id && !cell.isClicked) {
        cell.isClicked = true;
        if (whoseTurn.value === 'playerTurn') {
          cell.value = 'circle';
          playerPosition.push(cell.id);
        } else {
          cell.value = 'cross';
          computerPosition.push(cell.id);
        }
        emptyPosition.splice(emptyPosition.indexOf(cell.id), 1);
        if (hasPlayerWon(whoseTurn.value === 'playerTurn' ? playerPosition : computerPosition)) {
          gameOverFlag.value = true;
          winningPlayer.value = whoseTurn.value === 'playerTurn' ? 'You' : 'computer';
          return;
        }
        if (emptyPosition.length === 0) {
          gameOverFlag.value = true; // Game over due to no empty positions left
          winningPlayer.value = 'draw';
          return;
        }
        whoseTurn.value = whoseTurn.value === 'playerTurn' ? 'computerTurn' : 'playerTurn';
      }
    })
  })
}

// This function handles the computer's turn based on the game level
function computerTurn() {
  if (props.options.gameLevel === 'easy') {
    easyComputerTurn();

  } else if (props.options.gameLevel === 'hard') {
    hardComputerTurn();
  }
}

function easyComputerTurn() {
  if (checkPosition(computerPosition, findPosition, false)) return;
  if (checkPosition(playerPosition, findPosition, false)) return;
  randomPosition();
}


function hardComputerTurn() {
  if (checkPosition(computerPosition, findPosition, false)) return;
  if (checkPosition(playerPosition, findPosition, false)) return;
  if (checkPosition(computerPosition, findPosition, true)) return;
  if (checkPosition(playerPosition, findPosition, true)) return;

  if (emptyPosition.includes(5)) {
    handlePosition(5);
    return;
  }
  if (playerPosition.includes(5) && emptyPosition.includes(1)) {
    handlePosition(1);
    return;
  }
  randomPosition();
}

// This function checks if the player has won
function hasPlayerWon(position: number[]) {
  return winningCombinations.some(combination =>
    combination.every(num => position.includes(num))
  );
}

// This function checks if the position array has at least two elements
function checkPosition(position: number[], moveFunc: (position: number[], strategicPosition: boolean) => boolean, strategicPosition: boolean): boolean {
  if (position.length >= 2) {
    return moveFunc(position, strategicPosition);
  }
  return false;
}

// This function generates a random position from the empty positions
function randomPosition() {
  const randomIndex = Math.floor(Math.random() * emptyPosition.length);
  handlePosition(emptyPosition[randomIndex]);
}

// This function finds a position for the computer to play, either strategically or as a key position
function findPosition(position: number[], strategicPosition: boolean = false): boolean {
  for (const hypothesisPosition of emptyPosition) {
    const copiedEmptyPosition = [...emptyPosition];
    const copiedPosition = [...position];

    copiedPosition.push(hypothesisPosition);
    copiedEmptyPosition.splice(copiedEmptyPosition.indexOf(hypothesisPosition), 1);
    if (strategicPosition) {
      //  A strategic choice for the next move towards victory
      let winCount = 0;
      for (const secondHypothesisPosition of copiedEmptyPosition) {
        const SecondCopiedPosition = [...copiedPosition];

        SecondCopiedPosition.push(secondHypothesisPosition);
        if (hasPlayerWon(SecondCopiedPosition)) {
          winCount++;
        }
      }
      if (winCount >= 2) {
        handlePosition(hypothesisPosition);
        return true; // excuted the strategic move
      }
    }else {
      // A key position for achieving a win or avoiding defeat
      if (hasPlayerWon(copiedPosition)) {
        handlePosition(hypothesisPosition);
        return true; // excuted the key move
      }
    }
  }
  return false; // no strategic move found
}



</script>

<style scoped>
#playground {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 1000;
}

#app table {
  border-collapse: collapse;
}

#app table tr td {
  width: 132px;
  height: 132px;
  text-align: center;
  cursor: pointer;
  font-size: 80px;
  font-weight: 700;
}

#app table tr td:not(:last-child) {
  border-right: 12px solid rgba(255, 255, 255, 0.5);
}

#app table tr:not(:last-child) td {
  border-bottom: 12px solid rgba(255, 255, 255, 0.5);
}

.won-message {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  position: absolute;
  z-index: 1000;
  width: 100vw;
  top: 50vh;
  transform: translateY(-50%);
  padding: 10px;
  background-color: RGBA(232, 246, 254, 0.8);
  border-radius: 5px;
}

.won-message p {
  margin: 25px 0;
  font-size: 3.5em;
}

.won-message #reset-game {
  margin: 5px;
  padding: 10px 20px;
  font-size: 1.5em;
  cursor: pointer;
  border: none;
  border-radius: 5px;
  background-color: #9D9D9D;
  color: white;
}

.won-message #reset-game:hover {
  background-color: #5B5B5B;
}
</style>