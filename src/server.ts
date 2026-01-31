console.log("Starting server initialization...");

import express from "express";
import { OrderController } from "./controller/order.controller";
import { PlaceOrderSchema } from "./schemas/place-order-schema";
import { OrderFacade } from "./facade/order.facade";
import { globalErrorHandler } from "./middleware/error.middleware";
import { validateRequest } from "./middleware/validation.middleware";
import { FirebaseOrderRepository } from "./repository/firebase-order.repository";
import { WhatsAppService } from "./services/whatsapp.service";
import { PlaceOrderUseCase } from "./use-case/place-order.use-case";
import { PlaceAbandonedOrderUseCase } from "./use-case/place-abandoned-order.use-case";

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

// Dependency Injection
const orderRepository = new FirebaseOrderRepository();
const whatsappService = new WhatsAppService();
const placeOrderUseCase = new PlaceOrderUseCase(
	orderRepository,
	whatsappService,
);
const placeAbandonedOrderUseCase = new PlaceAbandonedOrderUseCase(orderRepository);
const orderFacade = new OrderFacade(placeOrderUseCase, placeAbandonedOrderUseCase);
const orderController = new OrderController(orderFacade);

// Routes
app.post("/orders", validateRequest(PlaceOrderSchema), (req, res, next) => {
	orderController.create(req, res).catch(next);
});

app.post("/orders/abandoned", validateRequest(PlaceOrderSchema), (req, res, next) => {
	orderController.createAbandoned(req, res).catch(next);
});

app.post("/orders/abandoned", validateRequest(PlaceOrderSchema), (req, res, next) => {
	orderController.createAbandoned(req, res).catch(next);
});

app.get("/", (_req, res) => {
	res.send("Aurora Store Backend Running");
});

app.listen(port, () => {
	console.log(`Server is running on port ${port}`);
});

app.use(globalErrorHandler);
