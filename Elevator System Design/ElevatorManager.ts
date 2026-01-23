import { ClosestElevatorSelector } from "./ClosestElevatorSelector";
import { ElevatorRequest } from "./ElevatorRequest";
import { IElevatorSelector } from "./IElevatorSelector";
import { Elevator } from "./src/Elevator";

export class ElevatorManager {
    numFloor : number;
    elevators : Elevator[]
    selector: IElevatorSelector;
    constructor(numFloor:number, numElevator: number){
        this.numFloor = numFloor
        this.selector = new ClosestElevatorSelector()
        this.elevators = []
        for(let i=0;i<numElevator;i++) {
            this.elevators.push(new Elevator())
        }
    }

    updateDisplay(): void {
        for(let elevator of this.elevators){
            elevator.updateDisplay()
        }
    }
    requestElevator(request: ElevatorRequest): Elevator | null {
        const elevator = this.selector.selectElevator(this.elevators, request)
        if(elevator) {
            elevator.enqueueFloor(request.currentFloor)
            
            elevator.enqueueFloor(request.destinatonFloor)
        }else{
            console.log("No Elevator is available")
        }

        return elevator
    }
}