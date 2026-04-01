/* eslint-disable no-console */

import { Server } from "http"
import mongoose from "mongoose"

import { envVars } from "./app/config/env"
import app from "./app"

let server: Server
const startServer = async () => {
    try {
        await mongoose.connect(envVars.DB_URL)
        server = app.listen(5000, () => {
            console.log("Server is listening on port 5000 ")
        })
    }
    catch (error) {
        console.log(error)
    }
}

startServer()

/**  => ---------- 3 tyeps of error can occur ---------
 * unhandled rejection error
 * uncaught rejection error
 * signal termination / sigterm error
 */

process.on("unhandledRejection", (error) => {
    console.log("Unhandled rejection detected ....... Server shutting down......", error);
    if (server) {
        server.close(() => {
            process.exit(1)
        })
    }
    process.exit(1)
})


process.on("uncaughtException", (error) => {
    console.log("Unhandled Exception detected ....... Server shutting down......", error);
    if (server) {
        server.close(() => {
            process.exit(1)
        })
    }
    process.exit(1)
})

process.on("SIGTERM", (error) => {
    console.log(" SIGTERM signal received ....... Server shutting down......", error);
    if (server) {
        server.close(() => {
            process.exit(1)
        })
    }
    process.exit(1)
})
