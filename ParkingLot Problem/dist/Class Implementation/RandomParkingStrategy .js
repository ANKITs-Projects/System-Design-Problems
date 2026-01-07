"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RandomParkingStrategy = void 0;
class RandomParkingStrategy {
    park(floors, vehicle) {
        const availableSlots = [];
        floors.forEach((floor) => {
            availableSlots.push(...floor.getAvailableSlots(vehicle.type));
        });
        if (availableSlots.length === 0)
            return null;
        const randomSlot = availableSlots[Math.floor(Math.random() * availableSlots.length)];
        return randomSlot;
    }
}
exports.RandomParkingStrategy = RandomParkingStrategy;
