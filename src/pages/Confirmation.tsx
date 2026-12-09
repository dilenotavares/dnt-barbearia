import { Link } from 'react-router-dom';
import { useBooking } from '../context/useBooking';
import { CheckCircle, Calendar, Clock } from 'lucide-react';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';

const Confirmation = () => {
    const { booking } = useBooking();

    if (!booking.service) {
        return (
            <div className="min-h-[calc(100dvh-140px)] bg-vintage-cream flex items-center justify-center p-4">
                <div className="bg-white p-8 rounded-xl shadow-lg max-w-md w-full text-center border-t-4 border-vintage-blue">
                    <h1 className="text-xl font-serif text-vintage-blue mb-3">Nenhum agendamento encontrado</h1>
                    <p className="text-sm text-gray-700 mb-6">
                        Faça um novo agendamento para visualizar seu recibo digital.
                    </p>
                    <Link to="/agendar" className="btn-primary w-full">
                        Agendar Agora
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-[calc(100dvh-140px)] bg-vintage-cream flex items-center justify-center p-4">
            <div className="bg-white p-6 sm:p-8 rounded-xl shadow-2xl max-w-md w-full text-center border-t-4 border-green-600 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-green-500 to-green-700" aria-hidden="true" />

                <div className="mb-6 inline-flex p-4 rounded-full bg-green-100 text-green-700" aria-hidden="true">
                    <CheckCircle size={48} />
                </div>

                <h1 className="text-2xl sm:text-3xl font-serif text-vintage-blue mb-2">Agendamento Confirmado!</h1>
                <p className="text-gray-600 mb-8">Seu horário foi reservado com sucesso.</p>

                <div className="bg-gray-50 rounded-lg p-6 mb-8 text-left border border-gray-200 relative">
                    <div className="absolute top-0 left-0 w-full border-t-4 border-dotted border-gray-200 -mt-2" aria-hidden="true" />

                    <h2 className="text-xs uppercase tracking-widest text-gray-600 mb-4 font-bold">Recibo Digital</h2>

                    <div className="space-y-3">
                        <div className="flex items-center text-gray-800">
                            <Calendar size={18} className="mr-3 text-vintage-red shrink-0" aria-hidden="true" />
                            <span className="font-semibold">
                                {booking.date && format(booking.date, "d 'de' MMMM 'de' yyyy", { locale: ptBR })}
                            </span>
                        </div>
                        <div className="flex items-center text-gray-800">
                            <Clock size={18} className="mr-3 text-vintage-red shrink-0" aria-hidden="true" />
                            <span className="font-semibold">{booking.timeSlot}</span>
                        </div>
                        <div className="flex items-center text-gray-800">
                            <div className="w-5 mr-3 flex justify-center" aria-hidden="true">
                                <span className="text-lg">✂️</span>
                            </div>
                            <span className="font-semibold">{booking.service.name}</span>
                        </div>
                        <div className="flex items-center text-gray-800">
                            <div className="w-5 mr-3 flex justify-center" aria-hidden="true">
                                <span className="text-lg">💈</span>
                            </div>
                            <span className="font-semibold">{booking.barber?.name}</span>
                        </div>
                    </div>

                    <div className="mt-6 pt-4 border-t border-gray-200 flex justify-between items-center">
                        <span className="text-gray-700 font-medium">Valor Pago</span>
                        <span className="text-xl font-bold text-vintage-blue">
                            R$ {booking.service.price.toFixed(2).replace('.', ',')}
                        </span>
                    </div>
                </div>

                <Link
                    to="/"
                    className="block w-full min-h-[48px] bg-vintage-blue text-white font-bold py-3 rounded-lg hover:bg-blue-900 transition-colors shadow-lg flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-vintage-blue"
                >
                    Voltar ao Início
                </Link>
            </div>
        </div>
    );
};

export default Confirmation;
