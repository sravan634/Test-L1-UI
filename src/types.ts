export type Movement = {
  id: string;
  timestamp: string;
  sku: string;
  movementType: 'IN' | 'OUT';
  quantity: number;
  warehouse?: string;
};

export type Filters = {
  from: string;
  to: string;
  type: 'ALL' | 'IN' | 'OUT';
  warehouse?: string;
};

export type VerifyResponse = {
  hashValid: boolean;
  message: string;
  parsedMovements?: Movement[];
};
