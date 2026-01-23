"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CloseDoorStateImpl = void 0;
const Direction_1 = require("../Direction");
const movingStateImpl_1 = require("./movingStateImpl");
const openDoorStateImpl_1 = require("./openDoorStateImpl");
class CloseDoorStateImpl {
    moveToFloor(elevator, floor) {
        elevator.direction = elevator.currentFloor < floor ? Direction_1.Direction.UP : Direction_1.Direction.DOWN;
        elevator.state = new movingStateImpl_1.MovingStateImpl();
        let distance = Math.abs(floor - elevator.currentFloor);
        let step = elevator.currentFloor < floor ? 1 : -1;
        for (let i = 0; i < distance; i++) {
            elevator.currentFloor += step;
            console.log(`Elevator at floor: ${elevator.currentFloor}`);
            if (elevator.currentFloor == floor) {
                console.log(`Elevator has arrived at floor ${floor}`);
                elevator.state = new openDoorStateImpl_1.OpenDoorStateImpl();
                elevator.updateDisplay();
            }
        }
    }
    openDoor(elevator) {
        console.log(`Elevator Door is Opening `);
        elevator.doorOpen = true;
        elevator.state = new openDoorStateImpl_1.OpenDoorStateImpl();
    }
    closeDoor(elevator) {
        console.log(`Elevator Door is close`);
        elevator.doorOpen = false;
    }
}
exports.CloseDoorStateImpl = CloseDoorStateImpl;
//# sourceMappingURL=closeDoorStateImpl.js.map