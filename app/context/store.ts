import { create } from "zustand";

interface PopupStore {
    isPopupOpen: boolean;
    openPopup: () => void;
    closePopup: () => void;
}

export const usePopupStore = create<PopupStore>((set) => ({
    isPopupOpen: false,
    openPopup: () => set({ isPopupOpen: true }),
    closePopup: () => set({ isPopupOpen: false }),
}));