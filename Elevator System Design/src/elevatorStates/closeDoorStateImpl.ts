import { Direction } from "../Direction";
import { Elevator } from "../Elevator";
import { IElevatorState } from "../IElevatorState";
import { MovingStateImpl } from "./movingStateImpl";
import { OpenDoorStateImpl } from "./openDoorStateImpl";

export class CloseDoorStateImpl implements IElevatorState {
    moveToFloor(elevator: Elevator, floor: number): void {
        elevator.direction = elevator.currentFloor < floor ? Direction.UP : Direction.DOWN

        elevator.state = new MovingStateImpl()

        let distance = Math.abs(floor - elevator.currentFloor)
        let step = elevator.currentFloor < floor ? 1 : -1

        for(let i=0; i<distance;i++){
            elevator.currentFloor += step
            console.log(`Elevator at floor: ${elevator.currentFloor}`)

            if(elevator.currentFloor == floor) {
                console.log(`Elevator has arrived at floor ${floor}`)

                elevator.state = new OpenDoorStateImpl()
                elevator.updateDisplay()
            }
        }
    }
    openDoor(elevator: Elevator): void {
        console.log(`Elevator Door is Opening `)
        elevator.doorOpen = true
        elevator.state = new OpenDoorStateImpl()
    }
    closeDoor(elevator: Elevator): void {
        console.log(`Elevator Door is close`)
        elevator.doorOpen = false
    }

}