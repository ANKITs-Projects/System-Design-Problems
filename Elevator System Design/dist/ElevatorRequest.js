"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ElevatorRequest = void 0;
const Direction_1 = require("./src/Direction");
class ElevatorRequest {
    currentFloor;
    destinatonFloor;
    direction;
    constructor(currentFloor, destinationFloor) {
        this.currentFloor = currentFloor;
        this.destinatonFloor = destinationFloor;
        this.direction = this.currentFloor < this.destinatonFloor ? Direction_1.Direction.UP : Direction_1.Direction.DOWN;
    }
}
exports.ElevatorRequest = ElevatorRequest;
//# sourceMappingURL=ElevatorRequest.js.map