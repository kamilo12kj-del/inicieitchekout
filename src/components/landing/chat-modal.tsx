
'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';

const ChatModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
    const [messages, setMessages] = useState([
        { text: "Olá! Sou João da EletroPrime 👋", isUser: false, timestamp: new Date() }
    ]);
    const [isTyping, setIsTyping] = useState(false);

    const quickReplies = [
        "Qual o prazo de entrega?",
        "Tem desconto para pagamento à vista?",
        "Como funciona a devolução?"
    ];

    const getResponse = (question: string) => {
        switch (question) {
            case "Qual o prazo de entrega?":
                return "O prazo de entrega é de 5 a 15 dias úteis no máximo. Temos frete grátis para compras acima de R$ 50,00! 📦";
            case "Tem desconto para pagamento à vista?":
                return "Sim! O preço que você está vendo já tem 65% de desconto à vista. É uma oferta imperdível! 💰";
            case "Como funciona a devolução?":
                return "Você tem 30 dias para devolução sem complicações. Basta entrar em contato conosco e cuidamos de tudo! 🔄";
            default:
                return "Obrigado pela pergunta! Nossa equipe irá te responder em breve. 😊";
        }
    };

    const handleSend = (text: string) => {
        const userMessage = { text, isUser: true, timestamp: new Date() };
        setMessages(prev => [...prev, userMessage]);
        setIsTyping(true);

        setTimeout(() => {
            const botResponse = { text: getResponse(text), isUser: false, timestamp: new Date() };
            setMessages(prev => [...prev, botResponse]);
            setIsTyping(false);
        }, 1500);
    };

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="max-w-sm mx-auto p-0 bg-white">
                <DialogHeader className="border-b border-gray-200 p-4">
                    <DialogTitle className="text-lg font-semibold">Chat com o Vendedor</DialogTitle>
                </DialogHeader>
                <div className="flex flex-col h-96">
                    <div className="flex-1 p-4 space-y-3 overflow-y-auto">
                        {messages.map((msg, index) => (
                            <div key={index} className={`flex ${msg.isUser ? 'justify-end' : 'justify-start'}`}>
                                {!msg.isUser && (
                                    <Image src="https://eletroprime.store/assets/logolaranjaeletroprime.png" alt="EletroPrime" width={32} height={32} className="w-8 h-8 rounded-full mr-2 flex-shrink-0" />
                                )}
                                <div className={`max-w-xs px-3 py-2 rounded-lg ${msg.isUser ? 'bg-orange-500 text-white' : 'bg-gray-100 text-gray-900'}`}>
                                    <p className="text-sm">{msg.text}</p>
                                </div>
                            </div>
                        ))}
                        {isTyping && (
                            <div className="flex justify-start">
                                <Image src="https://eletroprime.store/assets/logolaranjaeletroprime.png" alt="EletroPrime" width={32} height={32} className="w-8 h-8 rounded-full mr-2 flex-shrink-0" />
                                <div className="bg-gray-100 px-3 py-2 rounded-lg">
                                    <div className="flex space-x-1">
                                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                    <div className="border-t border-gray-200 p-4">
                        <p className="text-sm text-gray-600 mb-3">Escolha uma pergunta:</p>
                        <div className="space-y-2">
                            {quickReplies.map((reply, i) => (
                                <button
                                    key={i}
                                    onClick={() => handleSend(reply)}
                                    className={`w-full text-left p-3 rounded-lg border transition-colors ${i === 0 ? 'bg-yellow-100 border-orange-300' : 'bg-gray-50 border-gray-200 hover:bg-gray-100'}`}
                                >
                                    <span className="text-sm text-gray-900">{reply}</span>
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
};

export default ChatModal;
