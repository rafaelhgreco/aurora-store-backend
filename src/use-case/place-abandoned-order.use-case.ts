import { IOrderRepository } from "../interfaces/order-repository.interface";
import { IWhatsAppService } from "../interfaces/whatsapp-service.interface";
import { ItemCheckoutInterface } from "../interfaces/item-checkout.interface";
import { Size } from "../types/size.types";
import { OrderEntity } from "../entity/order.entity";
import { v4 as uuidv4 } from 'uuid';
import { PlaceOrderSchema } from "../schemas/place-order-schema";
import { z } from "zod";

type PlaceOrderInput = z.infer<typeof PlaceOrderSchema>;

export class PlaceAbandonedOrderUseCase {
    constructor(
        private orderRepository: IOrderRepository,
    ) { }

    async execute(input: PlaceOrderInput): Promise<void> {
        const items: ItemCheckoutInterface[] = input.items.map(item => ({
            id: item.id,
            name: item.name,
            quantity: item.quantity,
            price: item.price,
            size: item.size as Size,
            color: item.color
        }));

        const order = new OrderEntity(
            uuidv4(),
            input.name,
            input.telephoneNumber,
            items,
            "PENDING",
            "WAIT_WHATSAPP",
            new Date(),
            input.abandonedCart
        );

        await this.orderRepository.save(order);
    }
}