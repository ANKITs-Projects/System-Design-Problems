"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Board = void 0;
const Row = "ABC";
class Board {
    constructor(size = 3) {
        this.size = size;
        this.grid = [];
        for (let i = 0; i < size; i++) {
            this.grid.push(new Array(size).fill("_"));
        }
    }
    markBoard(box, charactor) {
        if (box.length != 2) {
            throw new Error("Invalid Coordinates");
        }
        const rowEle = box[0];
        const colEle = box[1];
        const row = Row.indexOf(rowEle);
        const col = Number(colEle) - 1;
        if (row < 0 || col < 0 || row >= this.size || col >= this.size) {
            throw new Error("Invalid Coordinates");
        }
        if (this.grid[row][col] != "_") {
            throw new Error("Already Marked");
        }
        this.grid[row][col] = charactor;
        return true;
    }
    getRow() {
        const res = [];
        for (let row of this.grid) {
            res.push(row.join(""));
        }
        return res;
    }
    getCol() {
        const res = [];
        for (let i = 0; i < this.size; i++) {
            let col = "";
            for (let j = 0; j < this.size; j++) {
                col += this.grid[j][i];
            }
            res.push(col);
        }
        return res;
    }
    getDig() {
        let d1 = "";
        let d2 = "";
        for (let i = 0; i < this.size; i++) {
            d1 += this.grid[i][i];
            d2 += this.grid[i][this.size - 1 - i];
        }
        return [d1, d2];
    }
    DisplayBoard() {
        const displayRow = [];
        for (let row of this.grid) {
            displayRow.push(row.join("\t"));
        }
        return displayRow.join("\n");
    }
}
exports.Board = Board;
