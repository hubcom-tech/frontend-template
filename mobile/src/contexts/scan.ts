// store/useScannerStore.ts
import { create } from 'zustand';

type ScannerStore = {
  receiverScan: string | null;
  setReceiverScan: (value: string | null) => void; 
  clearReceiverScan: () => void; 
};

export const useScannerStore = create<ScannerStore>((set) => ({
  receiverScan: null,
  setReceiverScan: (value) => set({ receiverScan: value }),
  clearReceiverScan: () => set({ receiverScan: null }),
}));

