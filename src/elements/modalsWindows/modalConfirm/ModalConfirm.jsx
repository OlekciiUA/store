import { useEffect } from "react";


const ModalConfirm = ({ text, showConfirm, setShowConfirm }) => {
    // console.log(showConfirm);

    useEffect(() => {
        if (!showConfirm) return;
        const timer = setTimeout(() => {
            setShowConfirm(false);
        }, 2000);

        return () => clearTimeout(timer);
    }, [showConfirm, setShowConfirm]);

    if (!showConfirm) return null;

    console.log(showConfirm);

    return (
        <>
            <div className="main__Modal__Backdrop" onClick={setShowConfirm} >
                <div
                    className="modal__Content"
                    onClick={(e) => e.stopPropagation()}
                >
                    <h1>{text}</h1>
                </div>

            </div>
        </>
    )
}

export default ModalConfirm;