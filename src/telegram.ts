import axios from 'axios';
import { config } from './config.js';

export async function sendTelegramMessage(chatId: number | string, text: string): Promise<void> {
  await axios.post(`https://api.telegram.org/bot${config.telegramBotToken}/sendMessage`, {
    chat_id: chatId,
    text
  });
}

export async function getTelegramUserInfo(userId: number): Promise<{ id: number } | null> {
  try {
    const response = await axios.get(`https://api.telegram.org/bot${config.telegramBotToken}/getChat`, {
      params: { chat_id: userId }
    });
    return response.data?.result ?? null;
  } catch {
    return null;
  }
}
