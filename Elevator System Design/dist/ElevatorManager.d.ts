import { ElevatorRequest } from "./ElevatorRequest";
import { IElevatorSelector } from "./IElevatorSelector";
import { Elevator } from "./src/Elevator";
export declare class ElevatorManager {
    numFloor: number;
    elevators: Elevator[];
    selector: IElevatorSelector;
    constructor(numFloor: number, numElevator: number);
    updateDisplay(): void;
    requestElevator(request: ElevatorRequest): Elevator | null;
}
//# sourceMappingURL=ElevatorManager.d.ts.map