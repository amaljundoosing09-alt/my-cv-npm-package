#!/usr/bin/env node

import fetch from "node-fetch";
import fs from "fs";

const CV_URL = "https://www.amaljundoosing.org/documents/Leeladharsing_Amal_Jundoosing_CV.pdf"; 
const OUTPUT_FILE = "my-cv.pdf";

async function downloadCV() {
  try {
    console.log("Downloading CV...");

    const res = await fetch(CV_URL);

    if (!res.ok) {
      throw new Error(`Failed to download CV: ${res.statusText}`);
    }

    const fileStream = fs.createWriteStream(OUTPUT_FILE);
    await new Promise((resolve, reject) => {
      res.body.pipe(fileStream);
      res.body.on("error", reject);
      fileStream.on("finish", resolve);
    });

    console.log("CV downloaded successfully: " + OUTPUT_FILE);
  } catch (err) {
    console.error("Error:", err.message);
  }
}

downloadCV();