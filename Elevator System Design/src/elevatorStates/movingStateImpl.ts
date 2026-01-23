import { Elevator } from "../Elevator";
import { IElevatorState } from "../IElevatorState";

export class MovingStateImpl implements IElevatorState {
    moveToFloor(elevator: Elevator, floor: number): void {
        console.log(`Elevator  is already moving`)
    }
    openDoor(elevator: Elevator): void {
        console.log(`Connot open the door while moving`)
    }
    closeDoor(elevator: Elevator): void {
        console.log(`Door is already closed`)
    }

}