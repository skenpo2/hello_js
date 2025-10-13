export type WhatsAppContact = {
  id: string; // E.164 number string without '+' used as id (e.g., 2348012345678)
  createdAt: number;
  updatedAt: number;
  active: boolean;
};

export type BroadcastMessage = {
  id: string;
  text: string;
  createdAt: number;
  sentAt?: number;
  status: 'pending' | 'sent' | 'failed';
  errorMessage?: string;
};
