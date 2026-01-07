"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Slots = void 0;
class Slots {
    id;
    type;
    isOccupied;
    floorId;
    constructor(id, type, floorId) {
        this.id = id;
        this.type = type;
        this.isOccupied = false;
        this.floorId = floorId;
    }
    occupy() {
        this.isOccupied = true;
    }
    release() {
        this.isOccupied = false;
    }
}
exports.Slots = Slots;
