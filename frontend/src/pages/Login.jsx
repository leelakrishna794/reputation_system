import React, { useState, useContext } from 'react';
import { WalletContext } from '../context/WalletContext';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import BiometricCapture from '../components/BiometricCapture';
import VoiceCapture from '../components/VoiceCapture';
import FingerprintCapture from '../components/FingerprintCapture';
import { Lock, CheckCircle, AlertCircle } from 'lucide-react';

const Login = () => {
    const { account } = useContext(WalletContext);
    const navigate = useNavigate();
    const [loginStatus, setLoginStatus] = useState(null); // 'loading', 'success', 'error'
    const [biometrics, setBiometrics] = useState({
        face: null,
        voice: null,
        fingerprint: null
    });

    const handleCapture = (type, data) => {
        setBiometrics(prev => ({ ...prev, [type]: data }));
    };

    const handleLogin = async () => {
        if (!account) {
            alert("Connect Wallet First");
            return;
        }
        if (!biometrics.face || !biometrics.voice || !biometrics.fingerprint) {
            alert("Please complete all biometric verifications.");
            return;
        }

        setLoginStatus('loading');
        try {
            const payload = {
                name: "Login User", // Placeholder, backend matches facial features mostly
                email: "login@example.com",
                ...biometrics,
                wallet_address: account
            };

            const response = await fetch('http://localhost:8000/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            const data = await response.json();
            if (response.ok) {
                setLoginStatus('success');
                setTimeout(() => navigate('/dashboard'), 1500);
            } else {
                setLoginStatus('error');
                alert(data.detail || "Login Failed");
            }
        } catch (error) {
            setLoginStatus('error');
            console.error("Login Error:", error);
        }
    };

    return (
        <div className="max-w-md mx-auto mt-10">
            <div className="text-center mb-8">
                <Lock className="w-12 h-12 text-purple-500 mx-auto mb-4" />
                <h2 className="text-3xl font-bold text-white mb-2">Secure Login</h2>
                <p className="text-slate-400">Multi-Factor Biometric Authentication</p>
            </div>

            <motion.div
                className="bg-slate-900/50 p-6 rounded-2xl border border-slate-800 shadow-xl space-y-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
            >
                <div>
                    <h3 className="text-sm font-medium text-slate-400 mb-3 uppercase tracking-wider">1. Face Verification</h3>
                    <BiometricCapture onCapture={(data) => handleCapture('face', data)} />
                    {biometrics.face && <div className="text-green-400 text-xs mt-2 flex items-center gap-1"><CheckCircle size={12} /> Face Captured</div>}
                </div>

                <div>
                    <h3 className="text-sm font-medium text-slate-400 mb-3 uppercase tracking-wider">2. Voice Verification</h3>
                    <VoiceCapture onCapture={(data) => handleCapture('voice', data)} />
                    {biometrics.voice && <div className="text-green-400 text-xs mt-2 flex items-center gap-1"><CheckCircle size={12} /> Voice Captured</div>}
                </div>

                <div>
                    <h3 className="text-sm font-medium text-slate-400 mb-3 uppercase tracking-wider">3. Fingerprint Scan</h3>
                    <FingerprintCapture onCapture={(data) => handleCapture('fingerprint', data)} />
                    {biometrics.fingerprint && <div className="text-green-400 text-xs mt-2 flex items-center gap-1"><CheckCircle size={12} /> Fingerprint Scanned</div>}
                </div>

                <div className="pt-4">
                    <button
                        onClick={handleLogin}
                        disabled={loginStatus === 'loading' || !biometrics.face || !biometrics.voice || !biometrics.fingerprint}
                        className={`w-full py-4 rounded-lg font-bold text-lg transition-all shadow-lg
                        ${loginStatus === 'loading' ? 'bg-slate-700 text-slate-400 animate-pulse' :
                                loginStatus === 'success' ? 'bg-green-600 text-white' :
                                    'bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white shadow-purple-900/20'}`}
                    >
                        {loginStatus === 'loading' ? 'Verifying Identity...' :
                            loginStatus === 'success' ? 'Access Granted' : 'Authenticate & Login'}
                    </button>

                    {loginStatus === 'error' && (
                        <div className="mt-4 p-3 bg-red-500/10 border border-red-500/50 rounded-lg text-red-400 text-sm flex items-center gap-2">
                            <AlertCircle size={16} /> Authentication Failed. Please try again.
                        </div>
                    )}
                </div>
            </motion.div>
        </div>
    );
};

export default Login;
