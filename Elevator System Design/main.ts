import { ElevatorManager } from "./ElevatorManager";
import { ElevatorRequest } from "./ElevatorRequest";

const elevatorManager = new ElevatorManager(50,4)

const request1  = new ElevatorRequest(3,1)
const request2  = new ElevatorRequest(7,5)
elevatorManager.requestElevator(request1)
elevatorManager.requestElevator(request2)
