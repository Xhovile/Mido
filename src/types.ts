export type TransactionStatus = 'paid' | 'pending' | 'failed';

export interface Transaction {
  id: string;
  amount: number;
  currency: 'MWK';
  status: TransactionStatus;
  customerName: string;
  customerPhone: string;
  method: 'Airtel Money' | 'TNM Mpamba' | 'Bank Transfer';
  date: string;
}

export interface PaymentLink {
  id: string;
  title: string;
  amount: number | null; // null means open amount
  description: string;
  slug: string;
  createdAt: string;
}
