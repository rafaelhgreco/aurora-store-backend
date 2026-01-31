import type { z } from "zod";
import type { PlaceOrderSchema } from "../schemas/place-order-schema";
import type { PlaceOrderUseCase } from "../use-case/place-order.use-case";

type PlaceOrderInput = z.infer<typeof PlaceOrderSchema>;

export class OrderFacade {
	constructor(private placeOrderUseCase: PlaceOrderUseCase) {}

	async placeOrder(input: PlaceOrderInput): Promise<void> {
		return this.placeOrderUseCase.execute(input);
	}
}
