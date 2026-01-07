"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TicketController = void 0;
const Ticket_1 = require("../Class Implementation/Ticket");
class TicketController {
    static instance = null;
    static tickets = new Map();
    static getInstance() {
        if (this.instance === null) {
            this.instance = new TicketController();
        }
        return this.instance;
    }
    static generateTicket(lotId, slotId, floorId, vehicle) {
        const ticketId = `${lotId}_${floorId}_${slotId}`;
        const ticket = new Ticket_1.Ticket(ticketId, vehicle);
        TicketController.tickets.set(ticketId, ticket);
        return ticket;
    }
    static getTicketWithId(ticketId) {
        return TicketController.tickets.get(ticketId);
    }
    static deleteTicket(ticketId) {
        return TicketController.tickets.delete(ticketId);
    }
}
exports.TicketController = TicketController;
