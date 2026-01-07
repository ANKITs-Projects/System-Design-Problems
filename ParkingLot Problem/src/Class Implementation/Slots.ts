import { ISlot, VehicleType } from "../types";

export class Slots implements ISlot{
    id: number;
    type: VehicleType;
    isOccupied: boolean;
    floorId: number;

    constructor(id: number, type: VehicleType, floorId: number) {
        this.id = id
        this.type = type;
        this.isOccupied = false;
        this.floorId = floorId;
    }

    occupy(): void {
        this.isOccupied = true;
    }

    release(): void {
        this.isOccupied = false;
    }
} 