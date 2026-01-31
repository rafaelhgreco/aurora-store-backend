import type { OrderEntity } from "../entity/order.entity";

export interface IOrderRepository {
	save(order: OrderEntity): Promise<void>;
}
