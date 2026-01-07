"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Floor = void 0;
const Slots_1 = require("./Slots");
class Floor {
    id;
    slots = [];
    constructor(id) {
        this.id = id;
    }
    addSlot(vehicleType) {
        let slot = new Slots_1.Slots(this.slots.length + 1, vehicleType, this.id);
        this.slots = [...this.slots, slot];
    }
    getAvailableSlots(vehicleType) {
        const availableSlots = [];
        for (const slot of this.slots) {
            if (!slot.isOccupied) {
                if (vehicleType) {
                    if (slot.type === vehicleType) {
                        availableSlots.push(slot);
                    }
                }
                else {
                    availableSlots.push(slot);
                }
            }
        }
        return availableSlots;
    }
    getOccupiedSlots(vehicleType) {
        const occupied = [];
        for (const slot of this.slots) {
            if (slot.isOccupied) {
                if (vehicleType) {
                    if (slot.type === vehicleType) {
                        occupied.push(slot);
                    }
                }
                else {
                    occupied.push(slot);
                }
            }
        }
        return occupied;
    }
}
exports.Floor = Floor;
