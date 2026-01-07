import { Floor } from "./Class Implementation/Floor";
import { TicketController } from "./controllers/TicketController ";
import { IFloor, ISlot, IParkingStrategy, VehicleType, IVehicle } from "./types";

export class ParkingLot {
    id: string;
    floors: Array<IFloor>;
    private strategy: IParkingStrategy;

    constructor(id: string, parkingstrategy: IParkingStrategy){
        this.id = id 
        this.floors = []
        this.strategy = parkingstrategy
    }

    srtParkingTrategy(parkingstrategy: IParkingStrategy){
        this.strategy = parkingstrategy
    }

    addFloor(floorToAdd: number){
        for(let i=1; i<= floorToAdd; i++){
            this.floors.push(new Floor(i))
        }
    }

    addSlots(floorNo:number, vehicleType: VehicleType){
        const floor = this.floors[floorNo-1]
        floor?.addSlot(vehicleType)
    }

    getFreeSlots(vehicleType: VehicleType, showSlots: boolean = false) {
        let getFreeSlots: {[x: string] : ISlot[] | number} = {}
        this.floors.forEach( floor => {
            const availableSlots = floor.getAvailableSlots(vehicleType)
            getFreeSlots[floor.id] = showSlots ? availableSlots : availableSlots.length
        })
        return getFreeSlots;
    }

    getOccupiedSlots(vehicleType: VehicleType) {
        let occupiedSlots: {[x: string] : ISlot[] | number} = {}
        this.floors.forEach( floor => {
            const availableSlots = floor.getOccupiedSlots(vehicleType)
            occupiedSlots[floor.id] =  availableSlots 
        })
        return occupiedSlots;
    }

    parkVehicle(vehicle: IVehicle){
        const slotToBook = this.strategy.park(this.floors,vehicle)

        if(slotToBook) {
            slotToBook.occupy()
            const ticket = TicketController.generateTicket(this.id, slotToBook.id, slotToBook.floorId, vehicle)
            return ticket
        }
        throw new Error('Parking Lot Full');
    }

    unparkVehicle(ticketId: string) {
        const ticket = TicketController.getTicketWithId(ticketId);

        if (ticket) {            
            const [_parkingLotId, floorId, slotId] = ticketId.split('_');        

            const floor = this.floors[Number(floorId) - 1]!;
            const slot = floor.slots[Number(slotId) - 1]!;
            slot.release();
            TicketController.deleteTicket(ticketId);
            return `Unparked vehicle with Registration Number: ${ticket.vehicle.regNo} and Color: ${ticket.vehicle.color}`;
        }

        throw new Error('Invalid Ticket');
    }
}