/// <reference types="node" />
import fs from "fs";
import path from "path";

const environment =
    process.env.TEST_ENV || "qa";

const filePath = path.resolve(
    `config/${environment}.json`
);

const config =
    JSON.parse(
        fs.readFileSync(filePath, "utf-8")
    );

export default config;