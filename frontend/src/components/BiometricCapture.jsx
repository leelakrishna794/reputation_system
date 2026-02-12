import React, { useRef, useState, useCallback } from 'react';
import { Camera, Mic, RefreshCw, CheckCircle } from 'lucide-react';

const BiometricCapture = ({ onCapture, type = 'face' }) => {
    const videoRef = useRef(null);
    const [stream, setStream] = useState(null);
    const [capturedImage, setCapturedImage] = useState(null);
    const [error, setError] = useState(null);

    // Auto-start camera on mount
    React.useEffect(() => {
        startCamera();
        return () => stopCamera();
    }, []);

    // Attach stream to video element when available
    React.useEffect(() => {
        if (stream && videoRef.current) {
            videoRef.current.srcObject = stream;
        }
    }, [stream]);

    const startCamera = async () => {
        try {
            setError(null);
            const mediaStream = await navigator.mediaDevices.getUserMedia({ video: true });
            setStream(mediaStream);
        } catch (err) {
            console.error("Error accessing camera:", err);
            setError("Camera access denied. Please check permissions.");
        }
    };

    const stopCamera = () => {
        if (stream) {
            stream.getTracks().forEach(track => track.stop());
            setStream(null);
        }
    };

    const capture = useCallback(() => {
        if (videoRef.current) {
            const canvas = document.createElement("canvas");
            canvas.width = videoRef.current.videoWidth;
            canvas.height = videoRef.current.videoHeight;
            const ctx = canvas.getContext("2d");
            ctx.drawImage(videoRef.current, 0, 0);
            const dataUrl = canvas.toDataURL("image/jpeg");
            setCapturedImage(dataUrl);
            // Optional: Keep camera running or stop it? 
            // Usually valid to stop to show the captured static image clearly.
            // But let's keep stream in state so we can 'retake' easily without requesting perm again if possible, 
            // OR just stop it to save resources.
            // stopCamera(); // User might want to retake.
        }
    }, [videoRef, onCapture]);

    const confirmCapture = () => {
        onCapture(capturedImage);
        stopCamera();
    };

    const retake = () => {
        setCapturedImage(null);
        // If we stopped camera, restart it. 
        if (!stream) startCamera();
    };

    return (
        <div className="flex flex-col items-center gap-4 p-6 bg-slate-900/50 rounded-xl border border-slate-800 w-full">
            <h3 className="text-lg font-semibold text-purple-300 flex items-center gap-2">
                {type === 'face' ? <Camera /> : <Mic />}
                {type === 'face' ? 'Face Verification' : 'Voice Verification'}
            </h3>

            <div className="relative w-full max-w-sm aspect-video bg-black rounded-lg overflow-hidden border-2 border-slate-700 shadow-inner">
                {error && (
                    <div className="absolute inset-0 flex items-center justify-center text-red-400 p-4 text-center">
                        {error}
                    </div>
                )}

                {!stream && !capturedImage && !error && (
                    <div className="absolute inset-0 flex items-center justify-center text-slate-500 animate-pulse">
                        Initializing Camera...
                    </div>
                )}

                {stream && !capturedImage && (
                    <video
                        ref={videoRef}
                        autoPlay
                        playsInline
                        muted
                        className="w-full h-full object-cover transform scale-x-[-1]"
                    />
                )}

                {capturedImage && (
                    <img src={capturedImage} alt="Captured" className="w-full h-full object-cover transform scale-x-[-1]" />
                )}
            </div>

            <div className="flex gap-4">
                {stream && !capturedImage && (
                    <button
                        onClick={capture}
                        className="px-6 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-medium transition-colors"
                    >
                        Capture Photo
                    </button>
                )}

                {capturedImage && (
                    <div className="flex gap-2">
                        <button
                            onClick={retake}
                            className="px-6 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg font-medium transition-colors flex items-center gap-2"
                        >
                            <RefreshCw size={16} /> Retake
                        </button>
                        <button
                            onClick={confirmCapture}
                            className="px-6 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg font-medium transition-colors flex items-center gap-2"
                        >
                            <CheckCircle size={16} /> Confirm
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default BiometricCapture;
