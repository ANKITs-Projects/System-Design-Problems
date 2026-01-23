"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Elevator = void 0;
const Direction_1 = require("./Direction");
const closeDoorStateImpl_1 = require("./elevatorStates/closeDoorStateImpl");
class Elevator {
    currentFloor;
    direction;
    capacity;
    state;
    doorOpen;
    requestQueue = [];
    isProcessing = false;
    constructor() {
        this.currentFloor = 1;
        this.direction = Direction_1.Direction.IDLE;
        this.capacity = 0;
        this.doorOpen = false;
        this.state = new closeDoorStateImpl_1.CloseDoorStateImpl();
    }
    enqueueFloor(floor) {
        if (!this.requestQueue.includes(floor)) {
            this.requestQueue.push(floor);
            this.processQueue();
        }
    }
    async processQueue() {
        if (this.isProcessing)
            return;
        this.isProcessing = true;
        while (this.requestQueue.length > 0) {
            const floor = this.requestQueue.shift();
            if (floor) {
                this.state.moveToFloor(this, floor);
                this.openDoor();
                await new Promise(res => setTimeout(res, 2000));
                this.closeDoor();
            }
        }
        this.isProcessing = false;
        this.direction = Direction_1.Direction.IDLE;
    }
    moveToFloor(floor) {
        this.state.moveToFloor(this, floor);
    }
    openDoor() {
        this.state.openDoor(this);
    }
    closeDoor() {
        this.state.closeDoor(this);
    }
    updateDisplay() {
        console.log(`Current Floor is ${this.currentFloor} & this direction is ${this.direction}`);
    }
}
exports.Elevator = Elevator;
//# sourceMappingURL=Elevator.js.map