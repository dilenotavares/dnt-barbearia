import { Link } from 'react-router-dom';
import { useBooking } from '../context/useBooking';
import { CheckCircle, Calendar, Clock } from 'lucide-react';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';

const Confirmation = () => {
    const { booking } = useBooking();

    // Ideally this check should redirect if empty, but for now we assume flow is correct or mock data persists
    if (!booking.service) return <Link to="/" className="text-center block mt-10 text-vintage-blue underline">Voltar ao início</Link>;

    return (
        <div className="min-h-screen bg-vintage-cream flex items-center justify-center p-4">
            <div className="bg-white p-8 rounded-xl shadow-2xl max-w-md w-full text-center border-t-4 border-green-500 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-green-400 to-green-600"></div>

                <div className="mb-6 inline-flex p-4 rounded-full bg-green-100 text-green-600">
                    <CheckCircle size={48} />
                </div>

                <h1 className="text-3xl font-serif text-vintage-blue mb-2">Agendamento Confirmado!</h1>
                <p className="text-gray-500 mb-8">Seu horário foi reservado com sucesso.</p>

                <div className="bg-gray-50 rounded-lg p-6 mb-8 text-left border border-gray-200 relative">
                    {/* Dashed line for receipt effect */}
                    <div className="absolute top-0 left-0 w-full border-t-4 border-dotted border-gray-200 -mt-2"></div>

                    <h3 className="text-xs uppercase tracking-widest text-gray-400 mb-4 font-bold">Recibo Digital</h3>

                    <div className="space-y-3">
                        <div className="flex items-center text-gray-700">
                            <Calendar size={18} className="mr-3 text-vintage-red" />
                            <span className="font-semibold">{booking.date && format(booking.date, "d 'de' MMMM 'de' yyyy", { locale: ptBR })}</span>
                        </div>
                        <div className="flex items-center text-gray-700">
                            <Clock size={18} className="mr-3 text-vintage-red" />
                            <span className="font-semibold">{booking.timeSlot}</span>
                        </div>
                        <div className="flex items-center text-gray-700">
                            <div className="w-5 mr-3 flex justify-center"><span className="text-lg">✂️</span></div>
                            <span className="font-semibold">{booking.service.name}</span>
                        </div>
                        <div className="flex items-center text-gray-700">
                            <div className="w-5 mr-3 flex justify-center"><span className="text-lg">💈</span></div>
                            <span className="font-semibold">{booking.barber?.name}</span>
                        </div>
                    </div>

                    <div className="mt-6 pt-4 border-t border-gray-200 flex justify-between items-center">
                        <span className="text-gray-500">Valor Pago</span>
                        <span className="text-xl font-bold text-vintage-blue">R$ {booking.service.price.toFixed(2)}</span>
                    </div>
                </div>

                <Link
                    to="/"
                    className="block w-full bg-vintage-blue text-white font-bold py-3 rounded-lg hover:bg-blue-900 transition-colors shadow-lg"
                >
                    Voltar ao Início
                </Link>
            </div>
        </div>
    );
};

export default Confirmation;
