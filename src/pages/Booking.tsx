import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useBooking } from '../context/useBooking';
import { BARBERS, SERVICES } from '../data/mock';
import { Calendar, Scissors, User, ChevronRight } from 'lucide-react';
import { format, addDays, startOfToday, isToday } from 'date-fns';
import { ptBR } from 'date-fns/locale';

const Booking = () => {
    const navigate = useNavigate();
    const { setBarber: setContextBarber, setService: setContextService, setDate: setContextDate, setTimeSlot: setContextTime } = useBooking();

    const [step, setStep] = useState(1);
    const [selectedBarberId, setSelectedBarberId] = useState<number | null>(null);
    const [selectedServiceId, setSelectedServiceId] = useState<number | null>(null);
    const [selectedDate, setSelectedDate] = useState<Date>(startOfToday());
    const [selectedTime, setSelectedTime] = useState<string | null>(null);

    // Generate next 7 days
    const dates = Array.from({ length: 7 }, (_, i) => addDays(startOfToday(), i));

    // Generate time slots (08:00 - 20:00, 30 min intervals)
    const allTimeSlots = [];
    for (let i = 8; i < 20; i++) {
        allTimeSlots.push(`${i.toString().padStart(2, '0')}:00`);
        allTimeSlots.push(`${i.toString().padStart(2, '0')}:30`);
    }

    const timeSlots = allTimeSlots.filter(time => {
        if (isToday(selectedDate)) {
            const [slotHour, slotMinute] = time.split(':').map(Number);
            const now = new Date();
            const currentHour = now.getHours();
            const currentMinute = now.getMinutes();

            if (slotHour < currentHour) return false;
            if (slotHour === currentHour && slotMinute <= currentMinute) return false;
        }
        return true;
    });

    const handleNext = () => {
        if (step === 1 && selectedBarberId) setStep(2);
        else if (step === 2 && selectedServiceId) setStep(3);
        else if (step === 3 && selectedTime) {
            // Save to context
            const barber = BARBERS.find(b => b.id === selectedBarberId);
            const service = SERVICES.find(s => s.id === selectedServiceId);
            if (barber && service && selectedTime) {
                setContextBarber(barber);
                setContextService(service);
                setContextDate(selectedDate);
                setContextTime(selectedTime);
                navigate('/pagamento');
            }
        }
    };

    return (
        <div className="min-h-screen bg-vintage-white py-8 px-4">
            <div className="container mx-auto max-w-2xl bg-white rounded-xl shadow-xl overflow-hidden border-t-4 border-vintage-red">
                {/* Header Steps */}
                <div className="bg-vintage-blue text-white p-4 flex justify-between items-center text-sm font-semibold">
                    <div className={`flex items-center ${step >= 1 ? 'text-white' : 'text-gray-400'}`}>
                        <div className="w-8 h-8 rounded-full bg-vintage-red flex items-center justify-center mr-2">1</div>
                        <span className="hidden sm:inline">Profissional</span>
                    </div>
                    <div className="w-12 h-0.5 bg-gray-600"></div>
                    <div className={`flex items-center ${step >= 2 ? 'text-white' : 'text-gray-400'}`}>
                        <div className="w-8 h-8 rounded-full bg-vintage-red flex items-center justify-center mr-2">2</div>
                        <span className="hidden sm:inline">Serviço</span>
                    </div>
                    <div className="w-12 h-0.5 bg-gray-600"></div>
                    <div className={`flex items-center ${step >= 3 ? 'text-white' : 'text-gray-400'}`}>
                        <div className="w-8 h-8 rounded-full bg-vintage-red flex items-center justify-center mr-2">3</div>
                        <span className="hidden sm:inline">Horário</span>
                    </div>
                </div>

                <div className="p-6">
                    {step === 1 && (
                        <div>
                            <h2 className="text-2xl font-serif text-vintage-blue mb-6 flex items-center">
                                <User className="mr-2" /> Escolha o Profissional
                            </h2>
                            <div className="grid gap-4">
                                {BARBERS.map(barber => (
                                    <div
                                        key={barber.id}
                                        onClick={() => setSelectedBarberId(barber.id)}
                                        className={`flex items-center p-4 rounded-lg border-2 cursor-pointer transition-all ${selectedBarberId === barber.id ? 'border-vintage-red bg-red-50' : 'border-gray-200 hover:border-vintage-blue'}`}
                                    >
                                        <img src={barber.image} alt={barber.name} className="w-16 h-16 rounded-full object-cover mr-4 border-2 border-vintage-blue" />
                                        <div>
                                            <h3 className="font-bold text-lg text-vintage-blue">{barber.name}</h3>
                                            <p className="text-sm text-gray-500">{barber.specialty}</p>
                                        </div>
                                        {selectedBarberId === barber.id && <div className="ml-auto bg-vintage-red text-white p-1 rounded-full"><ChevronRight /></div>}
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {step === 2 && (
                        <div>
                            <h2 className="text-2xl font-serif text-vintage-blue mb-6 flex items-center">
                                <Scissors className="mr-2" /> Escolha o Serviço
                            </h2>
                            <div className="grid gap-4">
                                {SERVICES.map(service => (
                                    <div
                                        key={service.id}
                                        onClick={() => setSelectedServiceId(service.id)}
                                        className={`flex justify-between items-center p-4 rounded-lg border-2 cursor-pointer transition-all ${selectedServiceId === service.id ? 'border-vintage-red bg-red-50' : 'border-gray-200 hover:border-vintage-blue'}`}
                                    >
                                        <div>
                                            <h3 className="font-bold text-lg text-vintage-blue">{service.name}</h3>
                                            <p className="text-sm text-gray-500">{service.description}</p>
                                            <span className="text-xs font-semibold bg-vintage-cream text-vintage-blue px-2 py-0.5 rounded mt-2 inline-block">
                                                {service.duration} min
                                            </span>
                                        </div>
                                        <div className="font-bold text-vintage-red text-xl">
                                            R$ {service.price.toFixed(2)}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {step === 3 && (
                        <div>
                            <h2 className="text-2xl font-serif text-vintage-blue mb-6 flex items-center">
                                <Calendar className="mr-2" /> Escolha a Data e Hora
                            </h2>

                            {/* Date Selector */}
                            <div className="flex overflow-x-auto space-x-2 pb-4 mb-6 scrollbar-hide">
                                {dates.map(date => (
                                    <div
                                        key={date.toString()}
                                        onClick={() => setSelectedDate(date)}
                                        className={`flex-shrink-0 w-20 p-2 rounded-lg text-center cursor-pointer border-2 transition-all ${selectedDate.toDateString() === date.toDateString() ? 'bg-vintage-blue text-white border-vintage-blue' : 'bg-white text-gray-600 border-gray-200 hover:border-vintage-blue'}`}
                                    >
                                        <div className="text-xs uppercase font-bold mb-1">{format(date, 'EEE', { locale: ptBR })}</div>
                                        <div className="text-2xl font-bold font-serif">{format(date, 'd')}</div>
                                    </div>
                                ))}
                            </div>

                            {/* Time Slots */}
                            <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                                {timeSlots.map(time => (
                                    <button
                                        key={time}
                                        onClick={() => setSelectedTime(time)}
                                        className={`py-2 rounded-lg font-bold transition-all border-2 ${selectedTime === time ? 'bg-vintage-red text-white border-vintage-red' : 'bg-white text-vintage-blue border-gray-200 hover:border-vintage-blue'}`}
                                    >
                                        {time}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Footer Navigation */}
                    <div className="mt-8 flex justify-between">
                        {step > 1 && (
                            <button
                                onClick={() => setStep(step - 1)}
                                className="px-6 py-2 rounded-lg border-2 border-vintage-blue text-vintage-blue font-bold hover:bg-vintage-blue hover:text-white transition-colors"
                            >
                                Voltar
                            </button>
                        )}
                        <button
                            onClick={handleNext}
                            disabled={
                                (step === 1 && !selectedBarberId) ||
                                (step === 2 && !selectedServiceId) ||
                                (step === 3 && !selectedTime)
                            }
                            className="ml-auto bg-vintage-blue text-white px-8 py-2 rounded-lg font-bold hover:bg-blue-900 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
                        >
                            {step === 3 ? 'Confirmar' : 'Próximo'} <ChevronRight size={20} className="ml-2" />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Booking;
