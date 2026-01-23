import { Elevator } from "../Elevator";
import { IElevatorState } from "../IElevatorState";
import { CloseDoorStateImpl } from "./closeDoorStateImpl";

export class OpenDoorStateImpl implements IElevatorState {
    moveToFloor(elevator: Elevator, floor: number): void {
        console.log(`Cannot move while dore is open`)
    }
    openDoor(elevator: Elevator): void {
        console.log(`door is already open`)
    }
    closeDoor(elevator: Elevator): void {
        console.log(`Door is closing..`)
        elevator.doorOpen =false
        elevator.state = new CloseDoorStateImpl()
    }

}