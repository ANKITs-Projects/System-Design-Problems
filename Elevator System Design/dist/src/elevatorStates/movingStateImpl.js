"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MovingStateImpl = void 0;
class MovingStateImpl {
    moveToFloor(elevator, floor) {
        console.log(`Elevator  is already moving`);
    }
    openDoor(elevator) {
        console.log(`Connot open the door while moving`);
    }
    closeDoor(elevator) {
        console.log(`Door is already closed`);
    }
}
exports.MovingStateImpl = MovingStateImpl;
//# sourceMappingURL=movingStateImpl.js.map