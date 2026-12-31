import express from "express";
import morgan from "morgan";
import projectRouter from "./routes/project.routes.js";
import { ApiError } from "./utils/ApiError.js";

const app = express();

app.use(morgan(process.env.NODE_ENV === "production" ? "combined" : "dev"));

app.use(express.json());


app.get('/health', (req, res) => {
    res.status(200).json({
        success: "ok",
        message: "server is running!"
    })
});

app.use('/api/v1/projects', projectRouter);

// 404 error handling
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Not Found"
    })
});

// Global error handler
app.use((err, req, res, next) => {

    if (res.headersSent) return next(err);

    if (err instanceof ApiError) {
        return res.status(err.statusCode).json({
            success: false,
            statusCode: err.statusCode,
            message: err.message
        });
    }

    if (err.type === "entity.parse.failed") {
        return res.status(400).json({
            error: "Malformed JSON"
        })
    }

    if (err.status === 413 || err.status === 415) {
        return res.status(err.status).json({
            error: "Unsupported request body"
        })
    }

    console.error(req.method, req.path, err.name)

    res.status(500).json({
        error: "Internal server error"
    })
})


export default app;