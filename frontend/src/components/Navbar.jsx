import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Shield, User, Activity, Lock } from 'lucide-react';
import { motion } from 'framer-motion';
import { useContext } from 'react';
import { WalletContext } from '../context/WalletContext';

const Navbar = () => {
    const { account, connectWallet } = useContext(WalletContext);
    const location = useLocation();

    const navItems = [
        { name: 'Dashboard', path: '/', icon: <User size={18} /> },
        { name: 'Register', path: '/register', icon: <Shield size={18} /> },
        { name: 'Verify', path: '/verify', icon: <Lock size={18} /> },
        { name: 'Reputation', path: '/reputation', icon: <Activity size={18} /> },
    ];

    return (
        <nav className="sticky top-0 z-50 border-b border-slate-800 bg-slate-950/80 backdrop-blur-md">
            <div className="container mx-auto px-4">
                <div className="flex h-16 items-center justify-between">
                    <Link to="/" className="flex items-center gap-2 font-bold text-xl text-purple-400 hover:text-purple-300 transition-colors">
                        <Shield className="h-8 w-8" />
                        <span>ZK-ID Reputation</span>
                    </Link>

                    <div className="hidden md:flex items-center gap-6">
                        {navItems.map((item) => (
                            <Link
                                key={item.path}
                                to={item.path}
                                className="relative flex items-center gap-2 text-sm font-medium text-slate-400 hover:text-white transition-colors py-2"
                            >
                                {item.icon}
                                {item.name}
                                {location.pathname === item.path && (
                                    <motion.div
                                        layoutId="navbar-indicator"
                                        className="absolute bottom-0 left-0 right-0 h-0.5 bg-purple-500"
                                        initial={false}
                                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                    />
                                )}
                            </Link>
                        ))}
                    </div>

                    <div className="flex items-center gap-4">
                        {account ? (
                            <div className="flex items-center gap-2 bg-slate-900 border border-slate-700 rounded-full px-4 py-2">
                                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                                <span className="text-sm font-mono text-slate-300">
                                    {account.slice(0, 6)}...{account.slice(-4)}
                                </span>
                            </div>
                        ) : (
                            <button
                                onClick={connectWallet}
                                className="px-4 py-2 rounded-full bg-purple-600 hover:bg-purple-700 text-white text-sm font-semibold transition-all shadow-[0_0_15px_rgba(147,51,234,0.3)] hover:shadow-[0_0_25px_rgba(147,51,234,0.5)]"
                            >
                                Connect Wallet
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
