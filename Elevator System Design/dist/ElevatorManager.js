"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ElevatorManager = void 0;
const ClosestElevatorSelector_1 = require("./ClosestElevatorSelector");
const Elevator_1 = require("./src/Elevator");
class ElevatorManager {
    numFloor;
    elevators;
    selector;
    constructor(numFloor, numElevator) {
        this.numFloor = numFloor;
        this.selector = new ClosestElevatorSelector_1.ClosestElevatorSelector();
        this.elevators = [];
        for (let i = 0; i < numElevator; i++) {
            this.elevators.push(new Elevator_1.Elevator());
        }
    }
    updateDisplay() {
        for (let elevator of this.elevators) {
            elevator.updateDisplay();
        }
    }
    requestElevator(request) {
        const elevator = this.selector.selectElevator(this.elevators, request);
        if (elevator) {
            elevator.enqueueFloor(request.currentFloor);
            elevator.enqueueFloor(request.destinatonFloor);
        }
        else {
            console.log("No Elevator is available");
        }
        return elevator;
    }
}
exports.ElevatorManager = ElevatorManager;
//# sourceMappingURL=ElevatorManager.js.map