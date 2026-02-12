import React, { useState, useContext } from 'react';
import { WalletContext } from '../context/WalletContext';
import { motion } from 'framer-motion';
import BiometricCapture from '../components/BiometricCapture';
import VoiceCapture from '../components/VoiceCapture';
import FingerprintCapture from '../components/FingerprintCapture';
import { Shield, ChevronRight } from 'lucide-react';

const Register = () => {
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({ name: '', email: '' });
    const [biometrics, setBiometrics] = useState({
        face: null,
        voice: null,
        fingerprint: null
    });

    const { account } = useContext(WalletContext);

    const handleCapture = (type, data) => {
        setBiometrics(prev => ({ ...prev, [type]: data }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!account) {
            alert("Please connect your wallet first!");
            return;
        }

        try {
            const payload = {
                ...formData,
                ...biometrics,
                wallet_address: account
            };
            console.log("Submitting:", payload);

            const response = await fetch('http://localhost:8000/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            const data = await response.json();
            if (response.ok) {
                alert(`Registration Successful! Tx: ${data.tx_hash}`);
            } else {
                alert(`Error: ${data.detail}`);
            }
        } catch (error) {
            console.error("Registration failed", error);
            alert("Registration failed");
        }
    };

    return (
        <div className="max-w-4xl mx-auto">
            <div className="mb-12 text-center">
                <motion.h1
                    className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-600 mb-4"
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    Create Your Digital Identity
                </motion.h1>
                <p className="text-slate-400">Secure, Decentralized, and You.</p>
            </div>

            <div className="grid md:grid-cols-2 gap-12 items-start">
                <motion.div
                    className="space-y-6"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                >
                    <div className="relative pl-8 border-l-2 border-slate-800 space-y-8">
                        {[1, 2, 3, 4].map((i) => (
                            <div key={i} className={`relative transition-colors ${step >= i ? 'text-purple-400' : 'text-slate-600'}`}>
                                <span className={`absolute -left-[33px] flex h-8 w-8 items-center justify-center rounded-full border-2 ${step >= i ? 'border-purple-500 bg-purple-500/20 text-purple-300' : 'border-slate-700 bg-slate-900 text-slate-600'} font-bold`}>
                                    {i}
                                </span>
                                <h3 className="text-lg font-semibold">{i === 1 ? 'Basic Info' : i === 2 ? 'Face' : i === 3 ? 'Voice & Touch' : 'Review & Mint'}</h3>
                                <p className="text-sm text-slate-500">
                                    {i === 1 ? 'Enter your personal details' : i === 2 ? 'Capture your face ID' : i === 3 ? 'Record voice & fingerprint' : 'Mint your identity on-chain'}
                                </p>
                            </div>
                        ))}
                    </div>
                </motion.div>

                <motion.div
                    className="bg-slate-900/50 p-8 rounded-2xl border border-slate-800 shadow-xl"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 }}
                >
                    {step === 1 && (
                        <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); setStep(2); }}>
                            <div>
                                <label className="block text-sm font-medium text-slate-400 mb-2">Full Name</label>
                                <input
                                    type="text"
                                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-3 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all text-white"
                                    placeholder="John Doe"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-400 mb-2">Email Address</label>
                                <input
                                    type="email"
                                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-3 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all text-white"
                                    placeholder="john@example.com"
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                />
                            </div>
                            <button type="submit" className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 rounded-lg transition-all flex items-center justify-center gap-2">
                                Next Step <ChevronRight size={18} />
                            </button>
                        </form>
                    )}

                    {step === 2 && (
                        <div className="space-y-6">
                            <BiometricCapture onCapture={(data) => handleCapture('face', data)} />
                            <div className="flex gap-4">
                                <button onClick={() => setStep(1)} className="w-1/2 px-4 py-3 rounded-lg border border-slate-700 text-slate-300 hover:bg-slate-800 transition-all">
                                    Back
                                </button>
                                <button
                                    onClick={() => setStep(3)}
                                    disabled={!biometrics.face}
                                    className="w-1/2 bg-purple-600 hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-3 rounded-lg transition-all"
                                >
                                    Next
                                </button>
                            </div>
                        </div>
                    )}

                    {step === 3 && (
                        <div className="space-y-6">
                            <div className="space-y-4">
                                <h4 className="text-white font-medium mb-2">Voice Verification</h4>
                                <VoiceCapture onCapture={(data) => handleCapture('voice', data)} />

                                <h4 className="text-white font-medium mb-2 pt-4">Fingerprint Scan</h4>
                                <FingerprintCapture onCapture={(data) => handleCapture('fingerprint', data)} />
                            </div>

                            <div className="flex gap-4 pt-4">
                                <button onClick={() => setStep(2)} className="w-1/2 px-4 py-3 rounded-lg border border-slate-700 text-slate-300 hover:bg-slate-800 transition-all">
                                    Back
                                </button>
                                <button
                                    onClick={() => setStep(4)}
                                    disabled={!biometrics.voice || !biometrics.fingerprint}
                                    className="w-1/2 bg-purple-600 hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-3 rounded-lg transition-all"
                                >
                                    Review
                                </button>
                            </div>
                        </div>
                    )}

                    {step === 4 && (
                        <div className="space-y-6 text-center">
                            <div className="flex justify-center mb-4">
                                <Shield className="h-16 w-16 text-purple-500" />
                            </div>
                            <h3 className="text-2xl font-bold">Ready to Mint Identity</h3>
                            <p className="text-slate-400">Your multi-modal biometric data will be encrypted.</p>

                            <div className="bg-slate-950 p-4 rounded-lg text-left text-sm space-y-2 border border-slate-800">
                                <div className="flex justify-between">
                                    <span className="text-slate-500">Name:</span>
                                    <span className="text-white">{formData.name}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-slate-500">Email:</span>
                                    <span className="text-white">{formData.email}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-slate-500">Face ID:</span>
                                    <span className="text-green-400">{biometrics.face ? 'Captured' : 'Pending'}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-slate-500">Voice ID:</span>
                                    <span className="text-green-400">{biometrics.voice ? 'Captured' : 'Pending'}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-slate-500">Fingerprint:</span>
                                    <span className="text-green-400">{biometrics.fingerprint ? 'Captured' : 'Pending'}</span>
                                </div>
                            </div>

                            <button onClick={handleSubmit} className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-bold py-3 rounded-lg transition-all shadow-lg shadow-purple-900/20">
                                Confirm & Register Identity
                            </button>
                        </div>
                    )}
                </motion.div>
            </div>
        </div>
    );
};

export default Register;
