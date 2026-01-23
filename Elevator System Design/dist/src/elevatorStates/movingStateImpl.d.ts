import { Elevator } from "../Elevator";
import { IElevatorState } from "../IElevatorState";
export declare class MovingStateImpl implements IElevatorState {
    moveToFloor(elevator: Elevator, floor: number): void;
    openDoor(elevator: Elevator): void;
    closeDoor(elevator: Elevator): void;
}
//# sourceMappingURL=movingStateImpl.d.ts.map