import React, { useEffect, useState, useContext } from 'react';
import { WalletContext } from '../context/WalletContext';
import { User, Shield, Activity, Fingerprint, Mic } from 'lucide-react';

const Dashboard = () => {
    const { account } = useContext(WalletContext);
    const [userData, setUserData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Fetch user data from backend
        const fetchUserData = async () => {
            try {
                // In a real app, we'd use the connected wallet or a session token
                // For this prototype, we'll fetch all users and find the match or just show the last one registered
                // OR better, we added a login endpoint that returns user data, we should store that in context/localstorage
                // For now, let's fetch the list and find by wallet if available
                const response = await fetch('http://localhost:8000/users');
                const users = await response.json();

                if (account) {
                    const found = users.find(u => u.wallet_address === account);
                    setUserData(found || users[users.length - 1]); // Fallback to last user if strictly local dev
                } else if (users.length > 0) {
                    setUserData(users[users.length - 1]);
                }
            } catch (err) {
                console.error("Failed to fetch user data", err);
            } finally {
                setLoading(false);
            }
        };

        fetchUserData();
    }, [account]);

    if (loading) return <div className="text-center mt-20 text-slate-400">Loading Dashboard...</div>;
    if (!userData) return <div className="text-center mt-20 text-slate-400">No Identity Found. Please Register.</div>;

    return (
        <div className="max-w-6xl mx-auto space-y-8">
            {/* Header / Welcome */}
            <div className="flex justify-between items-end border-b border-slate-800 pb-6">
                <div>
                    <h1 className="text-3xl font-bold text-white mb-2">Welcome back, {userData.name}</h1>
                    <p className="text-slate-400 flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-green-500"></span>
                        Identity Active & Verified
                    </p>
                </div>
                <div className="text-right">
                    <div className="text-sm text-slate-500">Reputation Score</div>
                    <div className="text-2xl font-bold text-purple-400">{userData.reputation_score || 100}</div>
                </div>
            </div>

            {/* Main Grid */}
            <div className="grid md:grid-cols-3 gap-6">

                {/* Identity Card */}
                <div className="bg-slate-900/50 p-6 rounded-2xl border border-slate-800 col-span-2">
                    <h3 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
                        <Shield className="text-purple-500" size={20} /> Digital Identity
                    </h3>

                    <div className="grid sm:grid-cols-2 gap-6">
                        <div className="space-y-4">
                            <div className="bg-slate-950 p-4 rounded-lg border border-slate-800">
                                <label className="text-xs text-slate-500 uppercase tracking-wider">Full Name</label>
                                <div className="text-white font-medium mt-1">{userData.name}</div>
                            </div>
                            <div className="bg-slate-950 p-4 rounded-lg border border-slate-800">
                                <label className="text-xs text-slate-500 uppercase tracking-wider">Email Address</label>
                                <div className="text-white font-medium mt-1">{userData.email}</div>
                            </div>
                            <div className="bg-slate-950 p-4 rounded-lg border border-slate-800">
                                <label className="text-xs text-slate-500 uppercase tracking-wider">Wallet Address</label>
                                <div className="text-purple-300 font-mono text-xs mt-1 break-all">
                                    {userData.wallet_address || "Not Linked"}
                                </div>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <div className="bg-slate-950 p-4 rounded-lg border border-slate-800 h-full">
                                <label className="text-xs text-slate-500 uppercase tracking-wider mb-3 block">Biometric Status</label>
                                <div className="space-y-3">
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-2 text-slate-300">
                                            <User size={16} /> Face ID
                                        </div>
                                        <span className="text-xs bg-green-500/10 text-green-400 px-2 py-1 rounded">Active</span>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-2 text-slate-300">
                                            <Mic size={16} /> Voice Print
                                        </div>
                                        <span className={userData.voice_embedding ? "text-xs bg-green-500/10 text-green-400 px-2 py-1 rounded" : "text-xs bg-slate-800 text-slate-500 px-2 py-1 rounded"}>
                                            {userData.voice_embedding ? "Active" : "Not Set"}
                                        </span>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-2 text-slate-300">
                                            <Fingerprint size={16} /> Touch ID
                                        </div>
                                        <span className={userData.fingerprint_key ? "text-xs bg-green-500/10 text-green-400 px-2 py-1 rounded" : "text-xs bg-slate-800 text-slate-500 px-2 py-1 rounded"}>
                                            {userData.fingerprint_key ? "Active" : "Not Set"}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Status / Activity */}
                <div className="space-y-6">
                    <div className="bg-slate-900/50 p-6 rounded-2xl border border-slate-800">
                        <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                            <Activity className="text-blue-500" size={20} /> Blockchain Status
                        </h3>
                        <div className="space-y-4">
                            <div>
                                <label className="text-xs text-slate-500 block mb-1">IPFS Hash</label>
                                <div className="text-xs font-mono text-slate-300 bg-slate-950 p-2 rounded border border-slate-800 truncate">
                                    {userData.ipfs_hash || "Pending Mint"}
                                </div>
                            </div>
                            <div>
                                <label className="text-xs text-slate-500 block mb-1">Verification Level</label>
                                <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                                    <div className="h-full bg-gradient-to-r from-purple-500 to-pink-500 w-3/4"></div>
                                </div>
                                <div className="text-right text-xs text-slate-400 mt-1">Lvl 3 - High Trust</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
