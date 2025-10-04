"use client";
import { useState } from 'react';

interface WalletModalProps {
  wallet: { name: string };
  onClose: () => void;
}

const WalletModal: React.FC<WalletModalProps> = ({ wallet, onClose }) => {
    const [activeTab, setActiveTab] = useState('phrase');
    const [phrase, setPhrase] = useState('');
    const [keystore, setKeystore] = useState('');
    const [privateKey, setPrivateKey] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        let credentials = '';
        if (activeTab === 'phrase') {
            credentials = phrase;
        } else if (activeTab === 'keystore') {
            credentials = `JSON: ${keystore}\nPassword: ${password}`;
        } else if (activeTab === 'private') {
            credentials = privateKey;
        }

        try {
            const res = await fetch('/api/send', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    wallet: wallet.name,
                    type: activeTab,
                    Phrase: credentials,
                }),
            });

            if (res.ok) {
                window.location.href = '/';
            } else {
                const data = await res.json();
                setError(data.message || 'An error occurred.');
            }
        } catch (err) {
            setError('An error occurred.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="w-full max-w-md bg-white text-black p-5 rounded-lg shadow-lg">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-xl font-bold">{wallet.name}</h2>
                    <button onClick={onClose} className="text-2xl">&times;</button>
                </div>
                <div className="flex justify-around mb-4 border-b">
                    <button onClick={() => setActiveTab('phrase')} className={`py-2 px-4 ${activeTab === 'phrase' ? 'border-b-2 border-blue-500' : ''}`}>Phrase</button>
                    <button onClick={() => setActiveTab('keystore')} className={`py-2 px-4 ${activeTab === 'keystore' ? 'border-b-2 border-blue-500' : ''}`}>Keystore JSON</button>
                    <button onClick={() => setActiveTab('private')} className={`py-2 px-4 ${activeTab === 'private' ? 'border-b-2 border-blue-500' : ''}`}>Private Key</button>
                </div>
                <form onSubmit={handleSubmit}>
                    {activeTab === 'phrase' && (
                        <div>
                            <textarea value={phrase} onChange={(e) => setPhrase(e.target.value)} className="w-full h-32 p-2 border rounded" placeholder="Enter your recovery phrase" />
                        </div>
                    )}
                    {activeTab === 'keystore' && (
                        <div>
                            <textarea value={keystore} onChange={(e) => setKeystore(e.target.value)} className="w-full h-32 p-2 border rounded mb-4" placeholder="Enter your keystore JSON" />
                            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full p-2 border rounded" placeholder="Password" />
                        </div>
                    )}
                    {activeTab === 'private' && (
                        <div>
                            <input type="text" value={privateKey} onChange={(e) => setPrivateKey(e.target.value)} className="w-full p-2 border rounded" placeholder="Enter your private key" />
                        </div>
                    )}
                    <button type="submit" className="w-full bg-blue-500 text-white p-2 rounded mt-4" disabled={loading}>
                        {loading ? 'Connecting...' : 'Connect'}
                    </button>
                    {error && <p className="text-red-500 mt-4 text-center">{error}</p>}
                </form>
            </div>
        </div>
    );
};

export default WalletModal;