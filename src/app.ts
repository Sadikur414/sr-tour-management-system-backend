import express from "express"

import cors from "cors"
import { router } from "./app/routes";
import { globalErrorHandler } from "./app/middlewares/globalErrorHandler";
import notFount from "./app/middlewares/notFound";

const app = express();

app.use(express.json())
app.use(cors())
app.use("/api/v1", router)

app.get("/", (req, res) => {
    res.status(200).json({
        message: "welcome"
    })
})

app.use(globalErrorHandler)

app.use(notFount)

export default app    