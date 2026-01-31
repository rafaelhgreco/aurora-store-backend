import type { IWhatsAppService } from "../interfaces/whatsapp-service.interface";

export class WhatsAppService implements IWhatsAppService {
	async sendMessage(phone: string, message: string): Promise<void> {
		console.log(`Sending WhatsApp to ${phone}: ${message}`);
		await new Promise((resolve) => setTimeout(resolve, 500));
	}
}
