"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ClosestElevatorSelector = void 0;
const Direction_1 = require("./src/Direction");
class ClosestElevatorSelector {
    selectElevator(elevator, request) {
        let bestElevator = null;
        let minDistance = Infinity;
        for (const ele of elevator) {
            const distance = Math.abs(ele.currentFloor - request.currentFloor);
            if (ele.direction == request.direction || ele.direction == Direction_1.Direction.IDLE) {
                if (minDistance > distance) {
                    minDistance = distance;
                    bestElevator = ele;
                }
            }
        }
        return bestElevator;
    }
}
exports.ClosestElevatorSelector = ClosestElevatorSelector;
//# sourceMappingURL=ClosestElevatorSelector.js.map