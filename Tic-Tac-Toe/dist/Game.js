"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Game = void 0;
const Board_1 = require("./Board");
const Player_1 = require("./Player");
var Character;
(function (Character) {
    Character["X"] = "X";
    Character["O"] = "O";
})(Character || (Character = {}));
class Game {
    constructor(player1, player2, board) {
        this.turn = 0;
        this.player1 = player1;
        this.player2 = player2;
        this.board = board;
        this.state = "STARTED";
    }
    play(box) {
        const player = this.turn % 2 == 0 ? this.player1 : this.player2;
        const success = this.board.markBoard(box, player.character);
        if (success) {
            this.turn++;
            if (this.checkWinner(player)) {
                this.state = "END_WINNER";
                console.log(`GameOver!! ${player.name} is the Winner`);
                console.log("\n" + this.board.DisplayBoard());
                return;
            }
        }
        if (this.turn == 9) {
            this.state = "END_DRAW";
            console.log("Draw");
        }
    }
    checkWinner(player) {
        const c = player.character;
        const str = `${c}${c}${c}`;
        const colum = this.board.getCol();
        const row = this.board.getRow();
        const dig = this.board.getDig();
        if (colum.includes(str))
            return true;
        if (row.includes(str))
            return true;
        if (dig.includes(str))
            return true;
        return false;
    }
    nextTurn() {
        const player = this.turn % 2 == 0 ? this.player1 : this.player2;
        return `\n` + this.board.DisplayBoard() + `\n` + `Turn: ${player.name}`;
    }
}
exports.Game = Game;
Game.Builder = class GameBuilder {
    addPlayer1(name, character) {
        this.p1 = new Player_1.Player.Builder().setName(name).setCharacter(character).build();
        return this;
    }
    addPlayer2(name, character) {
        this.p2 = new Player_1.Player.Builder().setName(name).setCharacter(character).build();
        return this;
    }
    build() {
        return new Game(this.p1, this.p2, new Board_1.Board());
    }
};
