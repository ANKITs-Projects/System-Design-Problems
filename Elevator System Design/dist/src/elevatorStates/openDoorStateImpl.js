"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.OpenDoorStateImpl = void 0;
const closeDoorStateImpl_1 = require("./closeDoorStateImpl");
class OpenDoorStateImpl {
    moveToFloor(elevator, floor) {
        console.log(`Cannot move while dore is open`);
    }
    openDoor(elevator) {
        console.log(`door is already open`);
    }
    closeDoor(elevator) {
        console.log(`Door is closing..`);
        elevator.doorOpen = false;
        elevator.state = new closeDoorStateImpl_1.CloseDoorStateImpl();
    }
}
exports.OpenDoorStateImpl = OpenDoorStateImpl;
//# sourceMappingURL=openDoorStateImpl.js.map