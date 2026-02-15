
import { removeBackground } from "@imgly/background-removal-node";
import fs from "fs";
import path from "path";
import { pathToFileURL } from "url";



// Convert to file URL for @imgly
const inputPath = path.resolve("public/logo.png");
const inputFileUrl = pathToFileURL(inputPath).href;
const outputPath = path.resolve("public/favicon.png");

async function processImage() {
    try {
        console.log("Reading image...");
        // Ensure the input file exists
        if (!fs.existsSync(inputPath)) {
            throw new Error("Input file not found: " + inputPath);
        }

        console.log("Processing image (this may take a moment)...");
        // Check for node version compatibility if needed, but we'll just try running it

        // processing
        const blob = await removeBackground(inputFileUrl);

        // Convert Blob to Buffer
        const arrayBuffer = await blob.arrayBuffer();
        const buffer = Buffer.from(arrayBuffer);

        fs.writeFileSync(outputPath, buffer);
        console.log("Success! Saved transparent favicon to:", outputPath);

    } catch (error) {
        console.error("Error processing image:", error);
        process.exit(1);
    }
}

processImage();
