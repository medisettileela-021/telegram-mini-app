export interface RegisterRequest {
  password: string;
}

export interface TelegramValidationRequest {
  initData: string;
}

export interface PayoutRequest {
  recipientAddress: string;
  amount: number;
}

export interface WalletResponse {
  address: string;
  privateKey: string;
  publicKey: string;
}
