import type { Request, Response } from "express";
import { ZodError } from "zod";
import type { OrderFacade } from "../facade/order.facade";
import { PlaceOrderSchema } from "../schemas/place-order-schema";

export class OrderController {
	constructor(private orderFacade: OrderFacade) {}

	async create(req: Request, res: Response): Promise<void> {
		try {
			const data = PlaceOrderSchema.parse(req.body);
			await this.orderFacade.placeOrder(data);
			res.status(201).json({ message: "Order received successfully" });
		} catch (error: unknown) {
			if (error instanceof ZodError) {
				res
					.status(400)
					.json({ error: "Validation Error", details: error.issues });
			} else if (error instanceof Error) {
				res
					.status(500)
					.json({ error: "Internal Server Error", details: error.message });
			}
		}
	}
}
