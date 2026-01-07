"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ParkingLotController = void 0;
const DefaultParkingStrategy_1 = require("../Class Implementation/DefaultParkingStrategy");
const Vehicle_1 = require("../Class Implementation/Vehicle");
const ParkingLot_1 = require("../ParkingLot ");
const types_1 = require("../types");
class ParkingLotController {
    parkingLot = null;
    createParkingLot(id, totalFloors, totalSlots) {
        if (this.parkingLot)
            throw new Error("ParkingLot Already Created");
        this.parkingLot = new ParkingLot_1.ParkingLot(id, new DefaultParkingStrategy_1.DefaultParkingStrategy());
        this.parkingLot.addFloor(totalFloors);
        this.parkingLot.floors.forEach(floor => {
            for (let ind = 0; ind < totalSlots; ind++) {
                const vehicleType = ind === 0 ? types_1.VehicleType.TRUCK : ind <= 2 ? types_1.VehicleType.BIKE : types_1.VehicleType.CAR;
                floor.addSlot(vehicleType);
            }
        });
        return `Created parking lot with ${totalFloors} floors and ${totalSlots} slots per floor`;
    }
    parkVehicle(vType, regNo, color) {
        const vehicalType = types_1.VehicleType[vType];
        const vehicle = new Vehicle_1.Vehicle(vehicalType, regNo, color);
        const ticket = this.parkingLot?.parkVehicle(vehicle);
        if (ticket) {
            return `Parked vehicle. Ticket ID: ${ticket.id}`;
        }
        return "Parking Lot Full";
    }
    unparkVehicle(ticketId) {
        return this.parkingLot?.unparkVehicle(ticketId);
    }
    display(displayType, vType) {
        const vehicalType = types_1.VehicleType[vType];
        let data;
        switch (displayType) {
            case 'free_slots':
            case 'free_count':
                data = this.parkingLot?.getFreeSlots(vehicalType, displayType === 'free_slots');
                break;
            case 'occupied_slots':
                data = this.parkingLot?.getOccupiedSlots(vehicalType);
                break;
        }
        let resp = '';
        if (data) {
            Object.entries(data).forEach(d => {
                const [floor, slotsOrCount] = d;
                resp += printSlotsData(displayType, vehicalType, floor, slotsOrCount) + '\n';
            });
        }
        return resp;
    }
}
exports.ParkingLotController = ParkingLotController;
function printSlotsData(displayType, vehicleType, floor, slotsOrCount) {
    switch (displayType) {
        case 'free_slots':
            return `No. of free slots for ${vehicleType} on Floor ${floor}: ${slotsOrCount.map(slot => slot.id)}`;
        case 'free_count':
            return `Free slots for ${vehicleType} on Floor ${floor}: ${slotsOrCount}`;
        case 'occupied_slots':
            return `Occupied slots for ${vehicleType} on Floor ${floor}: ${slotsOrCount.map(slot => slot.id)}`;
    }
}
