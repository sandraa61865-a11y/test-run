"use client";
import { useState } from 'react';
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WalletModal from '@/components/WalletModal';

const wallets = [
  { name: 'Rainbow', icon: '/logo/lg/1ae92b26df02f0abca6304df07debccd18262fdf5fe82daa81593582dac9a369.jpg' },
  { name: 'Trust Wallet', icon: '/logo/lg/4622a2b2d6af1c9844944291e5e7351a6aa24cd7b23099efac1b2fd875da31a0.jpg' },
  { name: 'Coinbase Wallet', icon: '/media/coinbase.png' },
  { name: 'Metamask Wallet', icon: '/logo/lg/c57ca95b47569778a828d19178114f4db188b89b763c899ba0be274e97267d96.jpg' },
  { name: 'Binance Smart Chain', icon: '/logo/lg/1ce6dae0fea7114845.jpg' },
  { name: 'Phantom', icon: '/media/phantom.png' },
];

const Wallet = () => {
  const [selectedWallet, setSelectedWallet] = useState<{ name: string; icon: string } | null>(null);

  const openModal = (wallet: { name: string; icon: string }) => {
    setSelectedWallet(wallet);
  };

  const closeModal = () => {
    setSelectedWallet(null);
  };

  return (
    <div className="bg-primary text-white min-h-screen">
      <Header />
      <main className="flex flex-col items-center justify-center p-5">
        <h1 className="text-3xl font-bold text-center mb-4">Connect your wallet</h1>
        <p className="text-center mb-8">Connect to your wallets and take full control of your crypto wallets in one place. Fully decentralized and completely secured.</p>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 w-full max-w-2xl">
          {wallets.map((wallet) => (
            <div key={wallet.name} onClick={() => openModal(wallet)} className="cursor-pointer bg-gray-800 p-4 rounded-lg flex flex-col items-center justify-center">
              <img src={wallet.icon} alt={wallet.name} className="w-16 h-16 mb-2" />
              <p>{wallet.name}</p>
            </div>
          ))}
        </div>
      </main>
      {selectedWallet && <WalletModal wallet={selectedWallet} onClose={closeModal} />}
      <Footer />
    </div>
  );
};

export default Wallet;