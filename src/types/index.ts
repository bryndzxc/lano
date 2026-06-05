export type Receipt = {
  id: string;
  imageUri: string;
  storeName: string;
  purchaseDate: string;
  total: number;
  currency: string;
  rawOcrText: string;
  warrantyExpiresAt: string | null;
  returnDeadlineAt: string | null;
  notes: string;
  createdAt: string;
  updatedAt: string;
};

export type ReceiptItem = {
  id: string;
  receiptId: string;
  name: string;
  quantity: number;
  price: number;
};
