"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ParkingLot = void 0;
const Floor_1 = require("./Class Implementation/Floor");
const TicketController_1 = require("./controllers/TicketController ");
class ParkingLot {
    id;
    floors;
    strategy;
    constructor(id, parkingstrategy) {
        this.id = id;
        this.floors = [];
        this.strategy = parkingstrategy;
    }
    srtParkingTrategy(parkingstrategy) {
        this.strategy = parkingstrategy;
    }
    addFloor(floorToAdd) {
        for (let i = 1; i <= floorToAdd; i++) {
            this.floors.push(new Floor_1.Floor(i));
        }
    }
    addSlots(floorNo, vehicleType) {
        const floor = this.floors[floorNo - 1];
        floor?.addSlot(vehicleType);
    }
    getFreeSlots(vehicleType, showSlots = false) {
        let getFreeSlots = {};
        this.floors.forEach(floor => {
            const availableSlots = floor.getAvailableSlots(vehicleType);
            getFreeSlots[floor.id] = showSlots ? availableSlots : availableSlots.length;
        });
        return getFreeSlots;
    }
    getOccupiedSlots(vehicleType) {
        let occupiedSlots = {};
        this.floors.forEach(floor => {
            const availableSlots = floor.getOccupiedSlots(vehicleType);
            occupiedSlots[floor.id] = availableSlots;
        });
        return occupiedSlots;
    }
    parkVehicle(vehicle) {
        const slotToBook = this.strategy.park(this.floors, vehicle);
        if (slotToBook) {
            slotToBook.occupy();
            const ticket = TicketController_1.TicketController.generateTicket(this.id, slotToBook.id, slotToBook.floorId, vehicle);
            return ticket;
        }
        throw new Error('Parking Lot Full');
    }
    unparkVehicle(ticketId) {
        const ticket = TicketController_1.TicketController.getTicketWithId(ticketId);
        if (ticket) {
            const [_parkingLotId, floorId, slotId] = ticketId.split('_');
            const floor = this.floors[Number(floorId) - 1];
            const slot = floor.slots[Number(slotId) - 1];
            slot.release();
            TicketController_1.TicketController.deleteTicket(ticketId);
            return `Unparked vehicle with Registration Number: ${ticket.vehicle.regNo} and Color: ${ticket.vehicle.color}`;
        }
        throw new Error('Invalid Ticket');
    }
}
exports.ParkingLot = ParkingLot;
