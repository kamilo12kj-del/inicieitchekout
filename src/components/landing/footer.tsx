
'use client';
import React from 'react';

const LandingFooter = ({ onPolicyClick }: { onPolicyClick: (type: string) => void }) => {
    return (
        <footer className="bg-white text-gray-700 border-t border-gray-200">
            <div className="px-4 py-8">
                <div className="max-w-6xl mx-auto">
                    <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-center">
                        <button onClick={() => onPolicyClick('privacy')} className="text-sm text-gray-700 hover:text-gray-900 transition-colors">Política de Privacidade</button>
                        <button onClick={() => onPolicyClick('terms')} className="text-sm text-gray-700 hover:text-gray-900 transition-colors">Termos de Uso</button>
                        <button onClick={() => onPolicyClick('refund')} className="text-sm text-gray-700 hover:text-gray-900 transition-colors">Políticas de Reembolso</button>
                        <button onClick={() => onPolicyClick('shipping')} className="text-sm text-gray-700 hover:text-gray-900 transition-colors">Políticas de Envio</button>
                        <button onClick={() => onPolicyClick('contact')} className="text-sm text-gray-700 hover:text-gray-900 transition-colors">Fale Conosco</button>
                    </div>
                </div>
            </div>
            <div className="px-4 py-6 bg-white border-t border-gray-200">
                 <p className="text-xs text-gray-600 text-center leading-relaxed">
                    &copy; {new Date().getFullYear()} EletroPrime - Todos os direitos reservados.
                </p>
            </div>
        </footer>
    );
};

export default LandingFooter;
