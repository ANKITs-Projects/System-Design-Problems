import { Direction } from "./Direction";
import { IElevatorState } from "./IElevatorState";
export declare class Elevator {
    currentFloor: number;
    direction: Direction;
    capacity: number;
    state: IElevatorState;
    doorOpen: boolean;
    private requestQueue;
    private isProcessing;
    constructor();
    enqueueFloor(floor: number): void;
    private processQueue;
    moveToFloor(floor: number): void;
    openDoor(): void;
    closeDoor(): void;
    updateDisplay(): void;
}
//# sourceMappingURL=Elevator.d.ts.map