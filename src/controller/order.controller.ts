import type { Request, Response } from "express";
import type { OrderFacade } from "../facade/order.facade";

export class OrderController {
	constructor(private orderFacade: OrderFacade) { }

	async create(req: Request, res: Response): Promise<void> {
		await this.orderFacade.placeOrder(req.body);
		res.status(201).json({ message: "Order received successfully" });
	}

	async createAbandoned(req: Request, res: Response): Promise<void> {
		await this.orderFacade.placeAbandonedOrder(req.body);
		res.status(201).json({ message: "Order received successfully" });
	}
}
