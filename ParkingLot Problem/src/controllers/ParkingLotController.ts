import { DefaultParkingStrategy } from "../Class Implementation/DefaultParkingStrategy";
import { Floor } from "../Class Implementation/Floor";
import { Vehicle } from "../Class Implementation/Vehicle";
import { ParkingLot } from "../ParkingLot ";
import { ISlot, VehicleType } from "../types";

export class ParkingLotController {
    parkingLot: ParkingLot | null = null

    createParkingLot(id: string, totalFloors: number, totalSlots: number) {
        if(this.parkingLot)
            throw new Error("ParkingLot Already Created")

        this.parkingLot = new ParkingLot(id, new DefaultParkingStrategy())

        this.parkingLot.addFloor(totalFloors)

        this.parkingLot.floors.forEach( floor => {
            for (let ind = 0; ind < totalSlots; ind++) {
                const vehicleType = ind === 0 ? VehicleType.TRUCK : ind <= 2 ? VehicleType.BIKE : VehicleType.CAR;
                floor.addSlot(vehicleType);
            }
        })

         return `Created parking lot with ${totalFloors} floors and ${totalSlots} slots per floor`;
    }

    parkVehicle(vType: string, regNo: string, color: string){
        const vehicalType = VehicleType[vType as keyof typeof VehicleType];
        const vehicle = new Vehicle(vehicalType, regNo, color);
        const ticket = this.parkingLot?.parkVehicle(vehicle)
        if(ticket){
            return `Parked vehicle. Ticket ID: ${ticket.id}`;
        }
        return "Parking Lot Full";
    }

    unparkVehicle(ticketId: string) {
        return this.parkingLot?.unparkVehicle(ticketId)
    }

    display(displayType: string, vType: string) {
        const vehicalType = VehicleType[vType as keyof typeof VehicleType]

        let data;
        switch(displayType) {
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
            })
        }
        return resp;
    }
}

function printSlotsData(displayType: string, vehicleType: string, floor: string, slotsOrCount?: Array<ISlot> | number) {
    switch(displayType) {
        case 'free_slots' :
            return `No. of free slots for ${vehicleType} on Floor ${floor}: ${(slotsOrCount as Array<ISlot>).map(slot => slot.id)}`;
        case 'free_count' :
            return `Free slots for ${vehicleType} on Floor ${floor}: ${slotsOrCount}`;
        case 'occupied_slots' :
            return `Occupied slots for ${vehicleType} on Floor ${floor}: ${(slotsOrCount as Array<ISlot>).map(slot => slot.id)}`;
    }
}