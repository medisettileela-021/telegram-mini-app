import { TronWeb } from 'tronweb';
import { config } from './config.js';

const tronWeb = new TronWeb({
  fullHost: config.tronFullNode,
  solidityNode: config.tronSolidityNode,
  eventServer: config.tronEventServer,
  privateKey: config.tronPrivateKey
});

export async function createWallet(): Promise<{ address: string; privateKey: string; publicKey: string }> {
  const account = await tronWeb.createAccount();
  return {
    address: account.address.base58,
    privateKey: account.privateKey,
    publicKey: account.publicKey
  };
}

export async function sendTRXPayout(recipientAddress: string, amount: number): Promise<{ txid: string }> {
  const tx = await tronWeb.transactionBuilder.sendTRX(recipientAddress, amount * 1_000_000, tronWeb.defaultAddress.base58);
  const signed = await tronWeb.trx.sign(tx, config.tronPrivateKey);
  const result = await tronWeb.trx.sendRawTransaction(signed);
  return { txid: result.txid };
}
