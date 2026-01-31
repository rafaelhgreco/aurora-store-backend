import type { Request, Response, NextFunction } from "express";
import { ZodError } from "zod";
import { AppError } from "../errors/app.error";

export const globalErrorHandler = (
    err: Error,
    _req: Request,
    res: Response,
    _next: NextFunction
): void => {
    if (err instanceof AppError) {
        res.status(err.statusCode).json({
            status: "error",
            message: err.message,
        });
        return;
    }

    if (err instanceof ZodError) {
        res.status(400).json({
            status: "error",
            message: "Validation Error",
            details: err.issues,
        });
        return;
    }

    console.error("Internal Server Error:", err);
    res.status(500).json({
        status: "error",
        message: "Internal Server Error",
    });
    return;
};
