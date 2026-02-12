import React, { useState } from 'react';
import { Fingerprint } from 'lucide-react';

const FingerprintCapture = ({ onCapture }) => {
    const [isScanning, setIsScanning] = useState(false);
    const [scanned, setScanned] = useState(false);

    const handleScan = () => {
        setIsScanning(true);
        // Simulate scanning delay
        setTimeout(() => {
            setIsScanning(false);
            setScanned(true);

            // For prototype: Generate a consistent "Device ID" so login matches registration
            let deviceId = localStorage.getItem("device_fingerprint_id");
            if (!deviceId) {
                deviceId = "device_" + Math.random().toString(36).substring(2, 15);
                localStorage.setItem("device_fingerprint_id", deviceId);
            }

            // In a real app, this would be a WebAuthn public key credential
            onCapture(deviceId);
        }, 2000);
    };

    return (
        <div className="flex flex-col items-center justify-center p-6 bg-slate-900 rounded-xl border border-slate-800">
            <div className="mb-4 text-center">
                <h3 className="text-lg font-semibold text-white">Fingerprint Scan</h3>
                <p className="text-sm text-slate-400">Touch the sensor to verify</p>
            </div>

            <button
                onClick={handleScan}
                disabled={isScanning || scanned}
                className={`relative w-24 h-24 rounded-full flex items-center justify-center mb-6 transition-all border-2 
                ${scanned ? 'border-green-500 bg-green-500/10' : isScanning ? 'border-purple-500 animate-pulse' : 'border-slate-700 hover:border-slate-500'}`}
            >
                <Fingerprint className={`w-12 h-12 ${scanned ? 'text-green-500' : 'text-slate-400'}`} />

                {isScanning && (
                    <div className="absolute inset-0 rounded-full border-t-2 border-purple-500 animate-spin"></div>
                )}
            </button>

            <div>
                {isScanning && <span className="text-purple-400 animate-pulse">Scanning...</span>}
                {scanned && <span className="text-green-400 font-medium">Scan Complete</span>}
                {!isScanning && !scanned && <span className="text-slate-500">Ready to scan</span>}
            </div>
        </div>
    );
};

export default FingerprintCapture;
