'use client';

import OpenAccountForm from "@/app/components/OpenAccountForm/OpenAccountForm";
import { usePopupStore } from "@/app/context/store";

const ClientWrapper = () => {
    const { isPopupOpen, openPopup, closePopup } = usePopupStore();

    const handleOpenPopup = () => {
        openPopup();
    }

    const handleClosePopup = () => {
        closePopup();
    }

    return (
        <>
            <button onClick={handleOpenPopup} style={{ padding: '10px 20px', backgroundColor: '#fff', color: '#000', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Open Account</button>
            {isPopupOpen && <OpenAccountForm onClose={handleClosePopup} />}
        </>
    )
}

export default ClientWrapper