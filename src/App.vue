<template>
  <div id="header">
    <div class="title">
      <h1>Tic Tac Toe</h1>
    </div>
    <h1 class="game-level">Game Level: {{ options.gameLevel }}</h1>
  </div>
  <TicTacToe @update:options="resetGame($event)" :options="options" />
  <template v-if="!options.gameLevel">
    <div class="game-options">
      <p>Game Level:</p>
      <button @click="setLevel('easy')">easy</button>
      <button @click="setLevel('hard')">hard</button>
    </div>
  </template>
  <template v-if="!options.decideTurn && options.gameLevel">
    <div class="game-options">
      <p>Decide the order of play:</p>
      <button @click="setTurn('playerTurn')">First Turn</button>
      <button @click="setTurn('computerTurn')">Second Turn</button>
    </div>
  </template>
</template>

<script setup lang="ts">
import TicTacToe from './components/TicTacToe.vue';
import { reactive, ref } from 'vue';

const options = reactive({
  gameLevel: '',  // easy, hard 
  decideTurn: ''  // playerTurn, computerTurn
});

function setLevel(level: string) {
  options.gameLevel = level;
}

function setTurn(turn: string) {
  options.decideTurn = turn;
}

function resetGame(resetOptions:{ gameLevel: string, decideTurn: string }) {
  options.gameLevel = resetOptions.gameLevel;
  options.decideTurn = resetOptions.decideTurn;
}

</script>

<style scoped>
#header {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  height: 25vh;
  min-height: 200px;
}

#header .title {
  margin: 10px;
}

#header h1 {
  margin: 0;
  font-size: 2.5em;
  color: #fff;
}

.game-options {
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

.game-options p {
  margin: 5px 0;
  font-size: 1.5em;
}

.game-options button {
  margin: 5px;
  padding: 10px 20px;
  font-size: 1em;
  cursor: pointer;
  border: none;
  border-radius: 5px;
  background-color: #9D9D9D;
  color: white;
}

.game-options button:hover {
  background-color: #5B5B5B;
}
</style>
