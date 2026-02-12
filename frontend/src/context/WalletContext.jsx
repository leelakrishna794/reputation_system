import React, { createContext, useState, useEffect } from 'react';
import { ethers } from 'ethers';

export const WalletContext = createContext();

export const WalletProvider = ({ children }) => {
    const [account, setAccount] = useState(null);
    const [provider, setProvider] = useState(null);
    const [chainId, setChainId] = useState(null);

    const connectWallet = async () => {
        if (typeof window.ethereum !== 'undefined') {
            try {
                const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
                setAccount(accounts[0]);
                const newProvider = new ethers.BrowserProvider(window.ethereum);
                setProvider(newProvider);

                const network = await newProvider.getNetwork();
                setChainId(network.chainId);
            } catch (error) {
                console.error("Error connecting wallet:", error);
            }
        } else {
            // Fallback: Create a random burner wallet for testing
            console.log("MetaMask not found. Creating random burner wallet.");
            const randomWallet = ethers.Wallet.createRandom();
            setAccount(randomWallet.address);

            // For strictly off-chain testing (just ID generation), we don't even need a provider
            alert(`MetaMask not detected.\n\nCreated a temporary "Burner Wallet" for testing:\n${randomWallet.address}`);
        }
    };

    const disconnectWallet = () => {
        setAccount(null);
        setProvider(null);
    };

    useEffect(() => {
        if (typeof window.ethereum !== 'undefined') {
            window.ethereum.on('accountsChanged', (accounts) => {
                setAccount(accounts[0] || null);
            });
            window.ethereum.on('chainChanged', () => {
                window.location.reload();
            });
        }
    }, []);

    return (
        <WalletContext.Provider value={{ account, provider, chainId, connectWallet, disconnectWallet }}>
            {children}
        </WalletContext.Provider>
    );
};
