import React, { useRef, useEffect } from 'react';
import Modal from '../shared/Modal';

// Using a CDN, we declare the type for the library to satisfy TypeScript.
declare const Html5Qrcode: any;

interface BarcodeScannerModalProps {
    isOpen: boolean;
    onClose: () => void;
    onScanSuccess: (decodedText: string) => void;
}

const BarcodeScannerModal: React.FC<BarcodeScannerModalProps> = ({ isOpen, onClose, onScanSuccess }) => {
    const html5QrCodeRef = useRef<any>(null);
    const isScanningRef = useRef(false);
    const onScanSuccessRef = useRef(onScanSuccess);

    // Update the ref when onScanSuccess changes
    useEffect(() => {
        onScanSuccessRef.current = onScanSuccess;
    }, [onScanSuccess]);

    useEffect(() => {
        if (isOpen) {
            if (typeof Html5Qrcode === 'undefined') {
                console.error("Html5Qrcode library not loaded");
                alert("Barcode scanner library not loaded. Please refresh the page.");
                return;
            }

            const startScanner = async () => {
                try {
                    const html5QrCode = new Html5Qrcode("reader");
                    html5QrCodeRef.current = html5QrCode;
                    isScanningRef.current = true;

                    const config = {
                        fps: 10,
                        qrbox: { width: 250, height: 250 },
                        supportedScanTypes: ["qr_code", "ean_13", "code_128", "code_39", "ean_8", "upc_a", "upc_e"]
                    };

                    const qrCodeSuccessCallback = (decodedText: string, decodedResult: any) => {
                        if (isScanningRef.current) {
                            isScanningRef.current = false;
                            html5QrCode.stop().then(() => {
                                console.log("Scanner stopped after successful scan.");
                                const readerElement = document.getElementById('reader');
                                if (readerElement) readerElement.innerHTML = '';
                            }).catch(err => console.error("Error stopping scanner:", err));

                            onScanSuccessRef.current(decodedText);
                        }
                    };

                    const devices = await Html5Qrcode.getCameras();
                    if (devices && devices.length) {
                        const cameraId = devices.find((d: any) => d.label.toLowerCase().includes('back'))?.id || devices[0].id;
                        await html5QrCode.start(cameraId, config, qrCodeSuccessCallback, undefined);
                    } else {
                        alert("No camera devices found.");
                    }
                } catch (error) {
                    console.error("Error starting scanner:", error);
                    alert("Error starting barcode scanner. Please check camera permissions.");
                }
            };

            startScanner();
        } else {
            if (html5QrCodeRef.current && isScanningRef.current) {
                isScanningRef.current = false;
                html5QrCodeRef.current.stop().then(() => {
                    console.log("Scanner stopped.");
                    const readerElement = document.getElementById('reader');
                    if (readerElement) readerElement.innerHTML = '';
                }).catch((err: any) => console.error("Error stopping scanner:", err));
            }
        }

        return () => {
            if (html5QrCodeRef.current && isScanningRef.current) {
                isScanningRef.current = false;
                html5QrCodeRef.current.stop().then(() => {
                    console.log("Scanner stopped on cleanup.");
                    const readerElement = document.getElementById('reader');
                    if (readerElement) readerElement.innerHTML = '';
                }).catch((err: any) => console.error("Error stopping scanner on cleanup:", err));
            }
        };
    }, [isOpen]);

    return (
        <Modal isOpen={isOpen} onClose={onClose} title="Scan Product Barcode" size="sm">
            <div id="reader" style={{ width: '100%' }}></div>
            <p className="text-center text-sm text-gray-500 dark:text-gray-400 mt-2">
                Point your camera at a barcode.
            </p>
        </Modal>
    );
};

export default BarcodeScannerModal;
