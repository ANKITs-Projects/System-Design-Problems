import { IFloor, ISlot, VehicleType } from "../types";
import { Slots } from "./Slots";

export class Floor implements IFloor {
    id: number;
    slots: ISlot[] = [];
    constructor(id:number){
        this.id = id
    }

    addSlot(vehicleType: VehicleType): void{
        let slot = new Slots(this.slots.length+1, vehicleType, this.id)
        this.slots = [...this.slots, slot]
    }
    getAvailableSlots(vehicleType?: VehicleType): Array<ISlot>{
        const availableSlots: ISlot[] = [];
        for (const slot of this.slots) {
            if (!slot.isOccupied) {
                if (vehicleType) {
                    if (slot.type === vehicleType) {
                        availableSlots.push(slot);
                    }
                } else {
                    availableSlots.push(slot);
                }
            }
        }
        return availableSlots;
    }
    getOccupiedSlots(vehicleType?: VehicleType): Array<ISlot> {
        const occupied: ISlot[] = [];
        for (const slot of this.slots) {
            if (slot.isOccupied) {
                if (vehicleType) {
                    if (slot.type === vehicleType) {
                        occupied.push(slot);
                    }
                } else {
                    occupied.push(slot);
                }
            }
        }
        return occupied;
    }

}