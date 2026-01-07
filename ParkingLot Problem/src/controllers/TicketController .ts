import { Ticket } from "../Class Implementation/Ticket";
import { ITicket, IVehicle } from "../types"

export class TicketController  {
    private static instance: TicketController | null = null

    static tickets = new Map<string, ITicket>()

     public static getInstance(): TicketController {
        if (this.instance === null) {
            this.instance = new TicketController();
        }
        return this.instance;
    }

    static generateTicket(lotId: string, slotId: string | number, floorId: string | number, vehicle: IVehicle) {
        const ticketId = `${lotId}_${floorId}_${slotId}`;
        const ticket = new Ticket(ticketId, vehicle);
        TicketController.tickets.set(ticketId, ticket);
        return ticket;
    }

    static getTicketWithId(ticketId: string): ITicket | undefined {
        return TicketController.tickets.get(ticketId);
    }

    static deleteTicket(ticketId: string) {
        return TicketController.tickets.delete(ticketId);
    }
}