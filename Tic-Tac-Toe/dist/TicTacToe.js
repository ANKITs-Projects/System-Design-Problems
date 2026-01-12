"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TicTacToe = void 0;
const rl = require("readline-sync");
const Game_1 = require("./Game");
class TicTacToe {
    constructor() {
        this.gameBuilder = new Game_1.Game.Builder();
    }
    initialiseGame() {
        const playerName1 = rl.question("Enter Player 1 Name: ");
        const playerChar1 = rl.question("Enter Player 1 charater: ");
        const playerName2 = rl.question("Enter Player 1 Name: ");
        const playerChar2 = rl.question("Enter Player 1 charater: ");
        this.gameBuilder.addPlayer1(playerName1, playerChar1);
        this.gameBuilder.addPlayer2(playerName2, playerChar2);
    }
    playGame() {
        const game = this.gameBuilder.build();
        while (game.state == "STARTED") {
            console.log(game.nextTurn());
            const box = rl.question("Enter Box: ");
            game.play(box);
        }
    }
}
exports.TicTacToe = TicTacToe;
