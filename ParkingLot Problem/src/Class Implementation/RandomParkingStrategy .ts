import { IFloor, IParkingStrategy, ISlot, IVehicle } from "../types";

export class RandomParkingStrategy implements IParkingStrategy {
  park(floors: IFloor[], vehicle: IVehicle): ISlot | null {
    const availableSlots: ISlot[] = [];

    floors.forEach((floor) => {
      availableSlots.push(...floor.getAvailableSlots(vehicle.type));
    });

    if (availableSlots.length === 0) return null;
    
    const randomSlot = availableSlots[Math.floor(Math.random() * availableSlots.length)]!;
    return randomSlot;
  }
}
