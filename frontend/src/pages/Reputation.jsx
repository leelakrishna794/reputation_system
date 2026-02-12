import React, { useEffect, useState, useContext } from 'react';
import { WalletContext } from '../context/WalletContext';
import { motion } from 'framer-motion';
import { Star, TrendingUp, ShieldCheck, Activity } from 'lucide-react';

const Reputation = () => {
    const { account } = useContext(WalletContext);
    const [reputationData, setReputationData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchReputation = async () => {
            if (!account) return;
            try {
                const response = await fetch(`http://localhost:8000/reputation/${account}`);
                const data = await response.json();
                setReputationData(data);
            } catch (error) {
                console.error("Error fetching reputation:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchReputation();
    }, [account]);

    if (!account) return <div className="text-center mt-20 text-slate-400">Please Connect Wallet</div>;
    if (loading) return <div className="text-center mt-20 text-slate-400">Loading Score...</div>;

    const score = reputationData?.score || 0;
    const history = reputationData?.history || [];

    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <div className="text-center">
                <h1 className="text-3xl font-bold text-white mb-2">My Reputation Score</h1>
                <p className="text-slate-400">Your on-chain trust score based on decentralized activity.</p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
                <motion.div
                    className="md:col-span-1 bg-slate-900/50 p-6 rounded-2xl border border-slate-800 flex flex-col items-center justify-center text-center space-y-4"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <div className="relative">
                        <svg className="w-40 h-40 transform -rotate-90">
                            <circle cx="80" cy="80" r="70" stroke="currentColor" strokeWidth="10" fill="transparent" className="text-slate-800" />
                            <circle cx="80" cy="80" r="70" stroke="currentColor" strokeWidth="10" fill="transparent" className="text-purple-500" strokeDasharray={440} strokeDashoffset={440 - (440 * score) / 1000} strokeLinecap="round" />
                        </svg>
                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                            <span className="text-4xl font-bold text-white">{score}</span>
                            <span className="text-xs text-slate-400">/ 1000</span>
                        </div>
                    </div>
                    <div className="px-3 py-1 bg-green-500/20 text-green-400 rounded-full text-sm font-semibold border border-green-500/30">
                        {reputationData?.level || "Unknown"}
                    </div>
                </motion.div>

                <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="bg-slate-900/50 p-6 rounded-xl border border-slate-800 hover:border-purple-500/50 transition-colors">
                        <div className="flex items-center gap-3 mb-2 text-purple-400">
                            <ShieldCheck size={24} />
                            <h3 className="font-semibold text-white">Trust Level</h3>
                        </div>
                        <p className="text-sm text-slate-400">{reputationData?.level}</p>
                        <div className="w-full bg-slate-800 h-2 rounded-full mt-3 overflow-hidden">
                            <div className="bg-purple-500 h-full w-[80%]"></div>
                        </div>
                    </div>

                    <div className="bg-slate-900/50 p-6 rounded-xl border border-slate-800 hover:border-pink-500/50 transition-colors">
                        <div className="flex items-center gap-3 mb-2 text-pink-400">
                            <Activity size={24} />
                            <h3 className="font-semibold text-white">Activity</h3>
                        </div>
                        <p className="text-sm text-slate-400">User Activity Status</p>
                        <div className="w-full bg-slate-800 h-2 rounded-full mt-3 overflow-hidden">
                            <div className="bg-pink-500 h-full w-[90%]"></div>
                        </div>
                    </div>

                    <div className="sm:col-span-2 bg-slate-900/50 p-6 rounded-xl border border-slate-800">
                        <h3 className="font-semibold flex items-center gap-2 mb-4">
                            <TrendingUp size={20} className="text-blue-400" /> History
                        </h3>
                        {history.length === 0 ? (
                            <p className="text-slate-500 text-sm">No reputation history yet.</p>
                        ) : (
                            <div className="space-y-4">
                                {history.map((item, index) => (
                                    <div key={index} className="flex items-center justify-between border-b border-slate-800 pb-3 last:border-0 last:pb-0">
                                        <div>
                                            <p className="font-medium text-slate-200">{item.activity}</p>
                                            <p className="text-xs text-slate-500">{item.date}</p>
                                        </div>
                                        <span className="text-green-400 font-bold">+{item.change}</span>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Reputation;
