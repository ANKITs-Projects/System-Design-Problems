import { ElevatorRequest } from "./ElevatorRequest";
import { Elevator } from "./src/Elevator";
export interface IElevatorSelector {
    selectElevator(elevator: Elevator[], request: ElevatorRequest): Elevator | null;
}
//# sourceMappingURL=IElevatorSelector.d.ts.map