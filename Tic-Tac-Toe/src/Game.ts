import { Board } from "./Board";
import { Player } from "./Player";

enum Character {
    X = "X",
    O = "O"
}

type GameState = "STARTED" | "END_WINNER" | "END_DRAW"

export class Game{
    board: Board
    player1: Player
    player2: Player
    state: GameState
    turn:number = 0
    constructor(player1:Player, player2:Player, board:Board){
        this.player1 = player1
        this.player2 = player2
        this.board = board
        this.state = "STARTED"
    }

    play(box:string){
        const player = this.turn % 2 == 0 ?this.player1 : this.player2
        const success =  this.board.markBoard(box, player.character)

        if(success){
            this.turn++
            if(this.checkWinner(player)){
                this.state = "END_WINNER"
                console.log(`GameOver!! ${player.name} is the Winner`)
                console.log("\n" + this.board.DisplayBoard())
                return
            }  
        }

        if(this.turn ==9) {
            this.state = "END_DRAW"
            console.log("Draw")
        }
    }

    checkWinner(player:Player): boolean{
        const c = player.character
        const str = `${c}${c}${c}`

        const colum = this.board.getCol()
        const row = this.board.getRow()
        const dig = this.board.getDig()

        if(colum.includes(str) ) return true
        if(row.includes(str) ) return true
        if(dig.includes(str) ) return true
        return false

    }
    
    nextTurn(): string{
        const player = this.turn % 2 ==0 ? this.player1 : this.player2
        return `\n` + this.board.DisplayBoard() + `\n` + `Turn: ${player.name}`
    }

    static Builder = class GameBuilder {
        private p1!: Player
        private p2!: Player

        addPlayer1(name:string , character: string):this{
            this.p1 = new Player.Builder().setName(name).setCharacter(character).build()
            return this
        }
        addPlayer2(name:string , character: string):this{
             this.p2 = new Player.Builder().setName(name).setCharacter(character).build()
            return this
        }

        build(): Game{
            return new Game(this.p1, this.p2, new Board())
        }
    }
}