import { ElevatorRequest } from "./ElevatorRequest";
import { IElevatorSelector } from "./IElevatorSelector";
import { Elevator } from "./src/Elevator";
export declare class ClosestElevatorSelector implements IElevatorSelector {
    selectElevator(elevator: Elevator[], request: ElevatorRequest): Elevator | null;
}
//# sourceMappingURL=ClosestElevatorSelector.d.ts.map