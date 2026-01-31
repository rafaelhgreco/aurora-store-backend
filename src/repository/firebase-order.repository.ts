import type { OrderEntity } from "../entity/order.entity";
import type { IOrderRepository } from "../interfaces/order-repository.interface";

export class FirebaseOrderRepository implements IOrderRepository {
	async save(order: OrderEntity): Promise<void> {
		console.log("Saving order to Firebase:", JSON.stringify(order, null, 2));
		// Simulation of delay
		await new Promise((resolve) => setTimeout(resolve, 500));
	}
}
