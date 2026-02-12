import React, { useState } from 'react';
import BiometricCapture from '../components/BiometricCapture';
import VoiceCapture from '../components/VoiceCapture';
import FingerprintCapture from '../components/FingerprintCapture';
import { ShieldCheck, XCircle } from 'lucide-react';

const Verify = () => {
    const [step, setStep] = useState(1); // 1: Face, 2: Voice, 3: Fingerprint, 4: Processing/Result
    const [biometrics, setBiometrics] = useState({
        face: null,
        voice: null,
        fingerprint: null
    });
    const [resultData, setResultData] = useState(null);
    const [errorMsg, setErrorMsg] = useState(null);

    const handleFaceCapture = (data) => {
        setBiometrics(prev => ({ ...prev, face: data }));
        setStep(2);
    };

    const handleVoiceCapture = (data) => {
        setBiometrics(prev => ({ ...prev, voice: data }));
        setStep(3);
    };

    const handleFingerprintCapture = async (data) => {
        // Once fingerprint is captured, we have all 3. Submit immediately.
        const finalBiometrics = { ...biometrics, fingerprint: data };
        setBiometrics(finalBiometrics);
        setStep(4);
        await verifyIdentity(finalBiometrics);
    };

    const verifyIdentity = async (payload) => {
        try {
            // Using the login endpoint as a "Verify 1:N" proxy
            // In a real app, /verify/kiosk endpoint might be better
            const response = await fetch('http://localhost:8000/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    face: payload.face,
                    voice: payload.voice,
                    fingerprint: payload.fingerprint,
                    name: "Verify Guest",
                    email: "guest@verify.com"
                })
            });

            const data = await response.json();

            if (response.ok) {
                setResultData(data.user);
            } else {
                setErrorMsg(data.detail || "Verification failed");
            }
        } catch (err) {
            console.error(err);
            setErrorMsg("Network or Server Error");
        }
    };

    const reset = () => {
        setStep(1);
        setBiometrics({ face: null, voice: null, fingerprint: null });
        setResultData(null);
        setErrorMsg(null);
    };

    return (
        <div className="max-w-2xl mx-auto text-center mt-10">
            <h1 className="text-3xl font-bold text-white mb-2">Secure Identity Verification</h1>
            <p className="text-slate-400 mb-8">Multi-Factor Biometric Check</p>

            {/* Step 1: Face */}
            {step === 1 && (
                <div className="bg-slate-900/50 p-8 rounded-2xl border border-slate-800">
                    <h2 className="text-xl font-semibold text-white mb-4">Step 1: Face Verification</h2>
                    <BiometricCapture onCapture={handleFaceCapture} />
                </div>
            )}

            {/* Step 2: Voice */}
            {step === 2 && (
                <div className="bg-slate-900/50 p-8 rounded-2xl border border-slate-800">
                    <h2 className="text-xl font-semibold text-white mb-4">Step 2: Voice Verification</h2>
                    <VoiceCapture onCapture={handleVoiceCapture} />
                </div>
            )}

            {/* Step 3: Fingerprint */}
            {step === 3 && (
                <div className="bg-slate-900/50 p-8 rounded-2xl border border-slate-800">
                    <h2 className="text-xl font-semibold text-white mb-4">Step 3: Device Security Check</h2>
                    <FingerprintCapture onCapture={handleFingerprintCapture} />
                </div>
            )}

            {/* Step 4: Loading / Result */}
            {step === 4 && (
                <div>
                    {!resultData && !errorMsg && (
                        <div className="bg-slate-900/50 p-12 rounded-2xl border border-slate-800 animate-pulse">
                            <div className="text-purple-400 text-xl font-medium">Verifying 3-Factor Biometrics...</div>
                            <div className="text-sm text-slate-500 mt-2">Checking Face, Voice, and Device ID</div>
                        </div>
                    )}

                    {resultData && (
                        <div className="bg-green-500/10 p-8 rounded-2xl border border-green-500/50">
                            <ShieldCheck className="w-20 h-20 text-green-500 mx-auto mb-4" />
                            <h2 className="text-2xl font-bold text-white mb-2">Verification Successful</h2>
                            <p className="text-green-300 mb-6">Identity Confirmed</p>

                            <div className="bg-slate-950 p-6 rounded-xl text-left border border-slate-800 max-w-sm mx-auto">
                                <div className="space-y-3">
                                    <div>
                                        <label className="text-xs text-slate-500">Name</label>
                                        <div className="text-white font-medium">{resultData.name}</div>
                                    </div>
                                    <div>
                                        <label className="text-xs text-slate-500">Wallet</label>
                                        <div className="text-slate-300 text-xs font-mono truncate">{resultData.wallet}</div>
                                    </div>
                                </div>
                            </div>

                            <button onClick={reset} className="mt-8 text-slate-400 hover:text-white underline">
                                Verify Another User
                            </button>
                        </div>
                    )}

                    {errorMsg && (
                        <div className="bg-red-500/10 p-8 rounded-2xl border border-red-500/50">
                            <XCircle className="w-20 h-20 text-red-500 mx-auto mb-4" />
                            <h2 className="text-2xl font-bold text-white mb-2">Verification Failed</h2>
                            <p className="text-red-300 mb-6">{errorMsg}</p>

                            <button onClick={reset} className="px-6 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-lg transition-colors">
                                Try Again
                            </button>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default Verify;
