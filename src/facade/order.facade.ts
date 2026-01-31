import type { z } from "zod";
import type { PlaceOrderSchema } from "../schemas/place-order-schema";
import type { PlaceOrderUseCase } from "../use-case/place-order.use-case";
import { PlaceAbandonedOrderUseCase } from "../use-case/place-abandoned-order.use-case";


type PlaceOrderInput = z.infer<typeof PlaceOrderSchema>;

export class OrderFacade {
	constructor(private placeOrderUseCase: PlaceOrderUseCase, private placeAbandonedOrderUseCase: PlaceAbandonedOrderUseCase) { }

	async placeOrder(input: PlaceOrderInput): Promise<void> {
		return this.placeOrderUseCase.execute(input);
	}

	async placeAbandonedOrder(input: PlaceOrderInput): Promise<void> {
		return this.placeAbandonedOrderUseCase.execute(input);
	}
}
