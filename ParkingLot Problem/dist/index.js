"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
// index.ts
const fs_1 = __importDefault(require("fs"));
const path_1 = require("path");
const readline_1 = __importDefault(require("readline"));
const ParkingLotController_1 = require("./controllers/ParkingLotController");
const CommandController_1 = require("./controllers/CommandController");
function readCommand() {
    // 1️⃣ Read input file name from CLI
    const fileName = process.argv[2];
    if (!fileName) {
        throw new Error('Input file name is required');
    }
    // 2️⃣ Resolve absolute path
    const filePath = (0, path_1.join)(process.cwd(), fileName);
    if (!fs_1.default.existsSync(filePath)) {
        throw new Error(`${filePath} File not found`);
    }
    // 3️⃣ Create readline interface
    const rl = readline_1.default.createInterface({
        input: fs_1.default.createReadStream(filePath),
        crlfDelay: Infinity
    });
    // 4️⃣ Initialize controllers
    const parkingLotController = new ParkingLotController_1.ParkingLotController();
    const commandController = new CommandController_1.CommandController(parkingLotController);
    // 5️⃣ Process each command
    rl.on('line', (data) => {
        const [command, ...args] = data.trim().split(' ');
        // Ignore empty lines
        if (!command) {
            return;
        }
        // Exit command
        if (command === 'exit') {
            console.log('Exiting!!');
            rl.close();
            return;
        }
        let resp = '';
        try {
            resp = commandController.executeCommand(command, ...args);
        }
        catch (e) {
            resp = 'Unknown Error';
            if (e instanceof Error) {
                resp = e.message;
            }
        }
        finally {
            console.log('RESPONSE>>', resp);
        }
    });
    // 6️⃣ Handle stream close
    rl.on('close', () => {
        process.exit(0);
    });
}
// Entry point
readCommand();
