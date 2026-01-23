import { Direction } from "./src/Direction"

export class ElevatorRequest{
    currentFloor: number
    destinatonFloor: number
    direction : Direction

    constructor(currentFloor:number, destinationFloor:number){
        this.currentFloor = currentFloor
        this.destinatonFloor = destinationFloor
        this.direction = this.currentFloor < this.destinatonFloor ? Direction.UP: Direction.DOWN
    }
}