import { z } from "zod";
import { v4 as uuidv4 } from 'uuid';
import { Size } from "../types/size.types";

import { IOrderRepository } from "../interfaces/order-repository.interface";
import { IWhatsAppService } from "../interfaces/whatsapp-service.interface";
import { PlaceOrderSchema } from "../schemas/place-order-schema";
import { OrderEntity } from "../entity/order.entity";
import { ItemCheckoutInterface } from "../interfaces/item-checkout.interface";

type PlaceOrderInput = z.infer<typeof PlaceOrderSchema>;

export class PlaceOrderUseCase {
    constructor(
        private orderRepository: IOrderRepository,
        private whatsappService: IWhatsAppService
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

        // caminho feliz
        await this.orderRepository.save(order);

        const message = `Hello ${input.name}, your order (ID: ${order.id}) has been registered!`;
        await this.whatsappService.sendMessage(input.telephoneNumber, message);
    }
}
