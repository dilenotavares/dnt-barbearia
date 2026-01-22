import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useBooking } from '../context/useBooking';
import { CreditCard, QrCode, Clipboard, CheckCircle } from 'lucide-react';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';

const Payment = () => {
    const { booking } = useBooking();
    const navigate = useNavigate();
    const [method, setMethod] = useState<'pix' | 'card'>('pix');
    const [copied, setCopied] = useState(false);

    if (!booking.service || !booking.barber || !booking.date || !booking.timeSlot) {
        return <div className="p-8 text-center text-red-500">Erro: Informações de agendamento incompletas. Volte e tente novamente.</div>;
    }

    const pixKey = "91985605052";

    const handleCopyPix = () => {
        navigator.clipboard.writeText(pixKey);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const handleConfirm = () => {
        // Simulate API call
        setTimeout(() => {
            navigate('/confirmacao');
        }, 1000);
    };

    return (
        <div className="min-h-screen bg-vintage-cream py-8 px-4">
            <div className="container mx-auto max-w-4xl grid md:grid-cols-2 gap-8">

                {/* Summary */}
                <div className="bg-white p-6 rounded-xl shadow-lg border-t-4 border-vintage-blue h-fit">
                    <h2 className="text-2xl font-serif text-vintage-blue mb-4">Resumo do Pedido</h2>
                    <div className="space-y-4">
                        <div className="flex justify-between border-b pb-2">
                            <span className="text-gray-600">Serviço</span>
                            <span className="font-bold text-vintage-blue">{booking.service.name}</span>
                        </div>
                        <div className="flex justify-between border-b pb-2">
                            <span className="text-gray-600">Profissional</span>
                            <span className="font-bold text-vintage-blue">{booking.barber.name}</span>
                        </div>
                        <div className="flex justify-between border-b pb-2">
                            <span className="text-gray-600">Data</span>
                            <span className="font-bold text-vintage-blue">{format(booking.date, "d 'de' MMMM", { locale: ptBR })}</span>
                        </div>
                        <div className="flex justify-between border-b pb-2">
                            <span className="text-gray-600">Horário</span>
                            <span className="font-bold text-vintage-blue">{booking.timeSlot}</span>
                        </div>
                        <div className="flex justify-between items-center pt-4">
                            <span className="text-xl font-bold">Total</span>
                            <span className="text-2xl font-bold text-vintage-red">R$ {booking.service.price.toFixed(2)}</span>
                        </div>
                    </div>
                </div>

                {/* Payment Methods */}
                <div className="bg-white p-6 rounded-xl shadow-lg border-t-4 border-vintage-red">
                    <h2 className="text-2xl font-serif text-vintage-blue mb-6">Pagamento</h2>

                    <div className="flex space-x-4 mb-6">
                        <button
                            onClick={() => setMethod('pix')}
                            className={`flex-1 py-3 rounded-lg border-2 flex flex-col items-center justify-center transition-all ${method === 'pix' ? 'border-vintage-red bg-red-50 text-vintage-red' : 'border-gray-200 text-gray-400 hover:border-vintage-blue'}`}
                        >
                            <QrCode size={24} className="mb-2" />
                            <span className="font-bold">Pix</span>
                        </button>
                        <button
                            onClick={() => setMethod('card')}
                            className={`flex-1 py-3 rounded-lg border-2 flex flex-col items-center justify-center transition-all ${method === 'card' ? 'border-vintage-red bg-red-50 text-vintage-red' : 'border-gray-200 text-gray-400 hover:border-vintage-blue'}`}
                        >
                            <CreditCard size={24} className="mb-2" />
                            <span className="font-bold">Cartão</span>
                        </button>
                    </div>

                    {method === 'pix' && (
                        <div className="text-center animate-fade-in">
                            <p className="text-sm text-gray-600 mb-4">Escaneie o QR Code ou copie a chave abaixo</p>
                            <div className="bg-gray-100 p-4 rounded-lg inline-block mb-4">
                                <QrCode size={120} className="text-gray-800" />
                            </div>
                            <div className="bg-gray-50 p-3 rounded-lg flex items-center justify-between border border-gray-200 mb-6">
                                <span className="text-sm font-mono text-gray-600 truncate mr-2">{pixKey}</span>
                                <button onClick={handleCopyPix} className="text-vintage-blue hover:text-vintage-red">
                                    {copied ? <CheckCircle size={20} /> : <Clipboard size={20} />}
                                </button>
                            </div>
                            <p className="text-xs text-center text-gray-500 mb-4">Favorecido: Dileno Nunes Tavares</p>
                        </div>
                    )}

                    {method === 'card' && (
                        <div className="space-y-4 animate-fade-in">
                            <input type="text" placeholder="Número do Cartão" className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-vintage-red outline-none" />
                            <div className="flex space-x-4">
                                <input type="text" placeholder="MM/AA" className="w-1/2 p-3 border rounded-lg focus:ring-2 focus:ring-vintage-red outline-none" />
                                <input type="text" placeholder="CVV" className="w-1/2 p-3 border rounded-lg focus:ring-2 focus:ring-vintage-red outline-none" />
                            </div>
                            <input type="text" placeholder="Nome no Cartão" className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-vintage-red outline-none" />
                        </div>
                    )}

                    <button
                        onClick={handleConfirm}
                        className="w-full mt-6 bg-vintage-green-600 bg-green-600 hover:bg-green-700 text-white font-bold py-4 rounded-lg shadow-lg uppercase tracking-wider transition-colors"
                    >
                        Confirmar Pagamento
                    </button>
                </div>

            </div>
        </div>
    );
};

export default Payment;
