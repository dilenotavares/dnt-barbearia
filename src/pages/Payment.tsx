import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useBooking } from '../context/useBooking';
import { CreditCard, QrCode, Clipboard, CheckCircle, AlertCircle } from 'lucide-react';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';

const Payment = () => {
    const { booking } = useBooking();
    const navigate = useNavigate();
    const [method, setMethod] = useState<'pix' | 'card'>('pix');
    const [copied, setCopied] = useState(false);
    const [isProcessing, setIsProcessing] = useState(false);
    const [cardError, setCardError] = useState<string | null>(null);

    const [cardNumber, setCardNumber] = useState('');
    const [cardExpiry, setCardExpiry] = useState('');
    const [cardCvv, setCardCvv] = useState('');
    const [cardName, setCardName] = useState('');

    if (!booking.service || !booking.barber || !booking.date || !booking.timeSlot) {
        return (
            <div className="min-h-[calc(100dvh-140px)] bg-vintage-cream flex items-center justify-center p-4">
                <div className="bg-white p-8 rounded-xl shadow-lg max-w-md w-full text-center border-t-4 border-vintage-red">
                    <AlertCircle size={40} className="text-vintage-red mx-auto mb-4" aria-hidden="true" />
                    <h1 className="text-xl font-serif text-vintage-blue mb-2">Agendamento incompleto</h1>
                    <p className="text-sm text-gray-700 mb-6">
                        Selecione um profissional, serviço, data e horário antes de seguir para o pagamento.
                    </p>
                    <Link to="/agendar" className="btn-primary w-full">
                        Ir para Agendamento
                    </Link>
                </div>
            </div>
        );
    }

    const pixKey = '91985605052';

    const handleCopyPix = async () => {
        try {
            await navigator.clipboard.writeText(pixKey);
            setCopied(true);
            setTimeout(() => setCopied(false), 2500);
        } catch {
            // Fallback silencioso caso clipboard não esteja disponível
        }
    };

    const handleConfirm = () => {
        setCardError(null);
        if (method === 'card') {
            if (cardNumber.replace(/\D/g, '').length < 13 || cardExpiry.length < 4 || cardCvv.length < 3 || cardName.trim().length < 3) {
                setCardError('Preencha todos os dados do cartão corretamente.');
                return;
            }
        }

        setIsProcessing(true);
        setTimeout(() => {
            setIsProcessing(false);
            navigate('/confirmacao');
        }, 800);
    };

    return (
        <div className="min-h-[calc(100dvh-140px)] bg-vintage-cream py-6 md:py-8 px-4">
            <div className="container mx-auto max-w-4xl grid md:grid-cols-2 gap-6 md:gap-8">
                {/* Resumo */}
                <section aria-labelledby="order-summary-title" className="bg-white p-6 rounded-xl shadow-lg border-t-4 border-vintage-blue h-fit">
                    <h1 id="order-summary-title" className="text-2xl font-serif text-vintage-blue mb-4">
                        Resumo do Pedido
                    </h1>
                    <div className="space-y-4 text-sm sm:text-base">
                        <div className="flex justify-between border-b pb-2 gap-2">
                            <span className="text-gray-600">Serviço</span>
                            <span className="font-bold text-vintage-blue text-right">{booking.service.name}</span>
                        </div>
                        <div className="flex justify-between border-b pb-2 gap-2">
                            <span className="text-gray-600">Profissional</span>
                            <span className="font-bold text-vintage-blue text-right">{booking.barber.name}</span>
                        </div>
                        <div className="flex justify-between border-b pb-2 gap-2">
                            <span className="text-gray-600">Data</span>
                            <span className="font-bold text-vintage-blue text-right">
                                {format(booking.date, "d 'de' MMMM", { locale: ptBR })}
                            </span>
                        </div>
                        <div className="flex justify-between border-b pb-2 gap-2">
                            <span className="text-gray-600">Horário</span>
                            <span className="font-bold text-vintage-blue text-right">{booking.timeSlot}</span>
                        </div>
                        <div className="flex justify-between items-center pt-4">
                            <span className="text-xl font-bold text-gray-900">Total</span>
                            <span className="text-2xl font-bold text-vintage-red">
                                R$ {booking.service.price.toFixed(2).replace('.', ',')}
                            </span>
                        </div>
                    </div>
                </section>

                {/* Métodos de Pagamento */}
                <section aria-labelledby="payment-method-title" className="bg-white p-6 rounded-xl shadow-lg border-t-4 border-vintage-red">
                    <h2 id="payment-method-title" className="text-2xl font-serif text-vintage-blue mb-6">
                        Pagamento
                    </h2>

                    <div role="tablist" aria-label="Forma de pagamento" className="flex space-x-4 mb-6">
                        <button
                            type="button"
                            role="tab"
                            aria-selected={method === 'pix'}
                            onClick={() => {
                                setMethod('pix');
                                setCardError(null);
                            }}
                            className={`flex-1 py-3 min-h-[64px] rounded-lg border-2 flex flex-col items-center justify-center transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vintage-blue ${
                                method === 'pix'
                                    ? 'border-vintage-red bg-red-50 text-vintage-red'
                                    : 'border-gray-200 text-gray-600 hover:border-vintage-blue'
                            }`}
                        >
                            <QrCode size={24} className="mb-1" aria-hidden="true" />
                            <span className="font-bold">Pix</span>
                        </button>
                        <button
                            type="button"
                            role="tab"
                            aria-selected={method === 'card'}
                            onClick={() => setMethod('card')}
                            className={`flex-1 py-3 min-h-[64px] rounded-lg border-2 flex flex-col items-center justify-center transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vintage-blue ${
                                method === 'card'
                                    ? 'border-vintage-red bg-red-50 text-vintage-red'
                                    : 'border-gray-200 text-gray-600 hover:border-vintage-blue'
                            }`}
                        >
                            <CreditCard size={24} className="mb-1" aria-hidden="true" />
                            <span className="font-bold">Cartão</span>
                        </button>
                    </div>

                    {method === 'pix' && (
                        <div className="text-center">
                            <p className="text-sm text-gray-700 mb-4">Escaneie o QR Code ou copie a chave abaixo</p>
                            <div className="bg-gray-100 p-4 rounded-lg inline-block mb-4" aria-hidden="true">
                                <QrCode size={120} className="text-gray-800" />
                            </div>
                            <div className="bg-gray-50 p-3 rounded-lg flex items-center justify-between border border-gray-200 mb-4">
                                <span className="text-sm font-mono text-gray-800 truncate mr-2">{pixKey}</span>
                                <button
                                    type="button"
                                    onClick={handleCopyPix}
                                    aria-label="Copiar chave Pix"
                                    className="p-2 min-w-[44px] min-h-[44px] text-vintage-blue hover:text-vintage-red inline-flex items-center justify-center rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vintage-blue"
                                >
                                    {copied ? <CheckCircle size={20} className="text-green-600" aria-hidden="true" /> : <Clipboard size={20} aria-hidden="true" />}
                                </button>
                            </div>
                            <div aria-live="polite" className="text-xs font-semibold text-green-700 min-h-[1rem] mb-2">
                                {copied ? 'Chave Pix copiada para a área de transferência!' : ''}
                            </div>
                            <p className="text-xs text-center text-gray-600 mb-4">Favorecido: Dileno Nunes Tavares</p>
                        </div>
                    )}

                    {method === 'card' && (
                        <div className="space-y-4">
                            {cardError && (
                                <div role="alert" className="p-3 rounded-lg bg-red-50 border border-red-300 text-red-800 text-sm">
                                    {cardError}
                                </div>
                            )}
                            <div>
                                <label htmlFor="cc-number" className="block text-sm font-semibold text-gray-800 mb-1">
                                    Número do Cartão
                                </label>
                                <input
                                    id="cc-number"
                                    type="text"
                                    inputMode="numeric"
                                    autoComplete="cc-number"
                                    value={cardNumber}
                                    onChange={(e) => setCardNumber(e.target.value)}
                                    placeholder="0000 0000 0000 0000"
                                    className="w-full min-h-[44px] p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-vintage-red outline-none text-gray-900"
                                />
                            </div>
                            <div className="flex space-x-4">
                                <div className="w-1/2">
                                    <label htmlFor="cc-exp" className="block text-sm font-semibold text-gray-800 mb-1">
                                        Validade
                                    </label>
                                    <input
                                        id="cc-exp"
                                        type="text"
                                        inputMode="numeric"
                                        autoComplete="cc-exp"
                                        value={cardExpiry}
                                        onChange={(e) => setCardExpiry(e.target.value)}
                                        placeholder="MM/AA"
                                        className="w-full min-h-[44px] p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-vintage-red outline-none text-gray-900"
                                    />
                                </div>
                                <div className="w-1/2">
                                    <label htmlFor="cc-csc" className="block text-sm font-semibold text-gray-800 mb-1">
                                        CVV
                                    </label>
                                    <input
                                        id="cc-csc"
                                        type="text"
                                        inputMode="numeric"
                                        autoComplete="cc-csc"
                                        value={cardCvv}
                                        onChange={(e) => setCardCvv(e.target.value)}
                                        placeholder="123"
                                        className="w-full min-h-[44px] p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-vintage-red outline-none text-gray-900"
                                    />
                                </div>
                            </div>
                            <div>
                                <label htmlFor="cc-name" className="block text-sm font-semibold text-gray-800 mb-1">
                                    Nome no Cartão
                                </label>
                                <input
                                    id="cc-name"
                                    type="text"
                                    autoComplete="cc-name"
                                    value={cardName}
                                    onChange={(e) => setCardName(e.target.value)}
                                    placeholder="Como está impresso no cartão"
                                    className="w-full min-h-[44px] p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-vintage-red outline-none text-gray-900"
                                />
                            </div>
                        </div>
                    )}

                    <button
                        type="button"
                        onClick={handleConfirm}
                        disabled={isProcessing}
                        className="w-full mt-6 min-h-[48px] bg-green-600 hover:bg-green-700 disabled:opacity-60 text-white font-bold py-4 rounded-lg shadow-lg uppercase tracking-wider transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-green-600"
                    >
                        {isProcessing ? 'Processando...' : 'Confirmar Pagamento'}
                    </button>
                </section>
            </div>
        </div>
    );
};

export default Payment;
