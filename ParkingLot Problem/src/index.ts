// index.ts
import fs from 'fs';
import { join } from 'path';
import readline from 'readline';

import { ParkingLotController } from "./controllers/ParkingLotController";
import { CommandController } from "./controllers/CommandController";

function readCommand(): void {
    // 1️⃣ Read input file name from CLI
    const fileName = process.argv[2];

    if (!fileName) {
        throw new Error('Input file name is required');
    }

    // 2️⃣ Resolve absolute path
    const filePath = join(process.cwd(), fileName);

    if (!fs.existsSync(filePath)) {
        throw new Error(`${filePath} File not found`);
    }

    // 3️⃣ Create readline interface
    const rl = readline.createInterface({
        input: fs.createReadStream(filePath),
        crlfDelay: Infinity
    });

    // 4️⃣ Initialize controllers
    const parkingLotController = new ParkingLotController();
    const commandController = new CommandController(parkingLotController);

    // 5️⃣ Process each command
    rl.on('line', (data: string) => {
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

        let resp: string | undefined = '';

        try {
            resp = commandController.executeCommand(command, ...args);
        } catch (e) {
            resp = 'Unknown Error';
            if (e instanceof Error) {
                resp = e.message;
            }
        } finally {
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
