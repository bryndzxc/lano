import { create as createStore } from 'zustand';

import * as receiptsRepo from '@/services/db/receipts';
import { deleteImage } from '@/services/files/images';
import * as notifications from '@/services/notifications/scheduler';
import type { Receipt } from '@/types';

async function syncReminders(receipt: Receipt): Promise<void> {
  try {
    await notifications.scheduleForReceipt(receipt);
  } catch (error) {
    console.warn('[notifications] failed to schedule reminders', error);
  }
}

async function clearReminders(receiptId: string): Promise<void> {
  try {
    await notifications.cancelForReceipt(receiptId);
  } catch (error) {
    console.warn('[notifications] failed to cancel reminders', error);
  }
}

type ReceiptsState = {
  receipts: Receipt[];
  loading: boolean;
  bootstrapped: boolean;
  bootstrap: () => Promise<void>;
  reload: () => Promise<void>;
  getById: (id: string) => Receipt | undefined;
  add: (input: receiptsRepo.CreateReceiptInput) => Promise<Receipt>;
  update: (
    id: string,
    patch: Partial<receiptsRepo.CreateReceiptInput>,
  ) => Promise<void>;
  remove: (id: string) => Promise<void>;
};

export const useReceiptsStore = createStore<ReceiptsState>((set, get) => ({
  receipts: [],
  loading: false,
  bootstrapped: false,

  bootstrap: async () => {
    if (get().bootstrapped || get().loading) return;
    set({ loading: true });
    try {
      const receipts = await receiptsRepo.list();
      set({ receipts, bootstrapped: true });
    } finally {
      set({ loading: false });
    }
  },

  reload: async () => {
    set({ loading: true });
    try {
      const receipts = await receiptsRepo.list();
      set({ receipts });
    } finally {
      set({ loading: false });
    }
  },

  getById: (id) => get().receipts.find((r) => r.id === id),

  add: async (input) => {
    const receipt = await receiptsRepo.create(input);
    set({ receipts: [receipt, ...get().receipts] });
    await syncReminders(receipt);
    return receipt;
  },

  update: async (id, patch) => {
    await receiptsRepo.update(id, patch);
    const updated = await receiptsRepo.getById(id);
    if (!updated) return;
    set({
      receipts: get().receipts.map((r) => (r.id === id ? updated : r)),
    });
    await syncReminders(updated);
  },

  remove: async (id) => {
    const target = get().receipts.find((r) => r.id === id);
    await receiptsRepo.remove(id);
    if (target?.imageUri) {
      await deleteImage(target.imageUri);
    }
    set({ receipts: get().receipts.filter((r) => r.id !== id) });
    await clearReminders(id);
  },
}));
