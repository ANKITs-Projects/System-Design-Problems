import { ElevatorRequest } from "./ElevatorRequest";
import { IElevatorSelector } from "./IElevatorSelector";
import { Direction } from "./src/Direction";
import { Elevator } from "./src/Elevator";

export class ClosestElevatorSelector implements IElevatorSelector{
    selectElevator(elevator: Elevator[], request: ElevatorRequest): Elevator | null {
        let bestElevator: Elevator | null = null
        let minDistance = Infinity

        for(const ele of elevator){
            const distance = Math.abs(ele.currentFloor - request.currentFloor)

            if(ele.direction == request.direction || ele.direction == Direction.IDLE){
                if(minDistance > distance){
                    minDistance = distance
                    bestElevator = ele
                }
            }
        }
        return bestElevator
    }

}