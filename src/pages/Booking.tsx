import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useBooking } from '../context/useBooking';
import { BARBERS, SERVICES } from '../data/mock';
import { Calendar, Scissors, User, ChevronRight, Check } from 'lucide-react';
import { format, addDays, startOfToday, isToday } from 'date-fns';
import { ptBR } from 'date-fns/locale';

const STEPS = [
    { id: 1, label: 'Profissional' },
    { id: 2, label: 'Serviço' },
    { id: 3, label: 'Horário' },
];

const Booking = () => {
    const navigate = useNavigate();
    const {
        booking,
        setBarber: setContextBarber,
        setService: setContextService,
        setDate: setContextDate,
        setTimeSlot: setContextTime,
    } = useBooking();

    const [step, setStep] = useState(1);
    const [selectedBarberId, setSelectedBarberId] = useState<number | null>(booking.barber?.id ?? null);
    const [selectedServiceId, setSelectedServiceId] = useState<number | null>(booking.service?.id ?? null);
    const [selectedDate, setSelectedDate] = useState<Date>(booking.date ?? startOfToday());
    const [selectedTime, setSelectedTime] = useState<string | null>(booking.timeSlot ?? null);

    // Próximos 7 dias
    const dates = Array.from({ length: 7 }, (_, i) => addDays(startOfToday(), i));

    // Horários (08:00 - 19:30, intervalos de 30 min)
    const allTimeSlots: string[] = [];
    for (let i = 8; i < 20; i++) {
        allTimeSlots.push(`${i.toString().padStart(2, '0')}:00`);
        allTimeSlots.push(`${i.toString().padStart(2, '0')}:30`);
    }

    const timeSlots = allTimeSlots.filter((time) => {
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
            const barber = BARBERS.find((b) => b.id === selectedBarberId);
            const service = SERVICES.find((s) => s.id === selectedServiceId);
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
        <div className="min-h-[calc(100dvh-140px)] bg-vintage-white py-6 md:py-8 px-2 sm:px-4">
            <div className="container mx-auto max-w-2xl bg-white rounded-xl shadow-xl overflow-hidden border-t-4 border-vintage-red">
                {/* Indicador de Etapas */}
                <nav aria-label="Etapas do agendamento" className="bg-vintage-blue text-white p-4">
                    <ol className="flex justify-between items-center text-xs sm:text-sm font-semibold">
                        {STEPS.map((item, idx) => {
                            const isCurrent = step === item.id;
                            const isCompleted = step > item.id;
                            return (
                                <li
                                    key={item.id}
                                    aria-current={isCurrent ? 'step' : undefined}
                                    className="flex items-center flex-1 last:flex-none"
                                >
                                    <div className={`flex items-center ${isCurrent || isCompleted ? 'text-white' : 'text-gray-300'}`}>
                                        <span
                                            className={`w-8 h-8 rounded-full flex items-center justify-center mr-2 font-bold shrink-0 ${
                                                isCurrent
                                                    ? 'bg-vintage-red text-white ring-2 ring-white'
                                                    : isCompleted
                                                    ? 'bg-green-600 text-white'
                                                    : 'bg-white/20 text-gray-200'
                                            }`}
                                        >
                                            {isCompleted ? <Check size={16} aria-hidden="true" /> : item.id}
                                        </span>
                                        <span className="hidden sm:inline">{item.label}</span>
                                    </div>
                                    {idx < STEPS.length - 1 && (
                                        <div className="flex-1 h-0.5 bg-white/25 mx-2 sm:mx-3" aria-hidden="true" />
                                    )}
                                </li>
                            );
                        })}
                    </ol>
                </nav>

                <div className="p-4 sm:p-6">
                    <div className="sr-only" aria-live="polite">
                        Etapa {step} de 3: {STEPS[step - 1].label}
                    </div>

                    {step === 1 && (
                        <div>
                            <h1 className="text-xl sm:text-2xl font-serif text-vintage-blue mb-5 flex items-center">
                                <User className="mr-2" aria-hidden="true" /> Escolha o Profissional
                            </h1>
                            <div role="radiogroup" aria-label="Profissionais disponíveis" className="grid gap-3 sm:gap-4">
                                {BARBERS.map((barber) => {
                                    const selected = selectedBarberId === barber.id;
                                    return (
                                        <button
                                            key={barber.id}
                                            type="button"
                                            role="radio"
                                            aria-checked={selected}
                                            onClick={() => setSelectedBarberId(barber.id)}
                                            className={`w-full text-left flex items-center p-3.5 sm:p-4 rounded-lg border-2 transition-all min-h-[72px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vintage-blue ${
                                                selected
                                                    ? 'border-vintage-red bg-red-50'
                                                    : 'border-gray-200 hover:border-vintage-blue'
                                            }`}
                                        >
                                            <img
                                                src={barber.image}
                                                alt=""
                                                loading="lazy"
                                                className="w-14 h-14 sm:w-16 sm:h-16 rounded-full object-cover mr-4 border-2 border-vintage-blue shrink-0"
                                            />
                                            <div className="min-w-0 flex-grow">
                                                <span className="block font-bold text-base sm:text-lg text-vintage-blue truncate">
                                                    {barber.name}
                                                </span>
                                                <span className="block text-sm text-gray-600">{barber.specialty}</span>
                                            </div>
                                            {selected && (
                                                <div className="ml-3 bg-vintage-red text-white p-1.5 rounded-full shrink-0" aria-hidden="true">
                                                    <Check size={18} />
                                                </div>
                                            )}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                    )}

                    {step === 2 && (
                        <div>
                            <h1 className="text-xl sm:text-2xl font-serif text-vintage-blue mb-5 flex items-center">
                                <Scissors className="mr-2" aria-hidden="true" /> Escolha o Serviço
                            </h1>
                            <div role="radiogroup" aria-label="Serviços disponíveis" className="grid gap-3 sm:gap-4">
                                {SERVICES.map((service) => {
                                    const selected = selectedServiceId === service.id;
                                    return (
                                        <button
                                            key={service.id}
                                            type="button"
                                            role="radio"
                                            aria-checked={selected}
                                            onClick={() => setSelectedServiceId(service.id)}
                                            className={`w-full text-left flex justify-between items-center gap-3 p-4 rounded-lg border-2 transition-all min-h-[72px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vintage-blue ${
                                                selected
                                                    ? 'border-vintage-red bg-red-50'
                                                    : 'border-gray-200 hover:border-vintage-blue'
                                            }`}
                                        >
                                            <div className="min-w-0">
                                                <span className="block font-bold text-base sm:text-lg text-vintage-blue">
                                                    {service.name}
                                                </span>
                                                <span className="block text-sm text-gray-600">{service.description}</span>
                                                <span className="text-xs font-semibold bg-vintage-cream text-vintage-blue px-2.5 py-0.5 rounded mt-2 inline-block">
                                                    {service.duration} min
                                                </span>
                                            </div>
                                            <div className="font-bold text-vintage-red text-lg sm:text-xl shrink-0">
                                                R$ {service.price.toFixed(2).replace('.', ',')}
                                            </div>
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                    )}

                    {step === 3 && (
                        <div>
                            <h1 className="text-xl sm:text-2xl font-serif text-vintage-blue mb-5 flex items-center">
                                <Calendar className="mr-2" aria-hidden="true" /> Escolha a Data e Hora
                            </h1>

                            {/* Seletor de Datas */}
                            <div
                                role="radiogroup"
                                aria-label="Datas disponíveis"
                                className="flex overflow-x-auto space-x-2.5 pb-3 mb-5 scrollbar-hide"
                            >
                                {dates.map((date) => {
                                    const isSelected = selectedDate.toDateString() === date.toDateString();
                                    return (
                                        <button
                                            key={date.toISOString()}
                                            type="button"
                                            role="radio"
                                            aria-checked={isSelected}
                                            aria-label={format(date, "EEEE, d 'de' MMMM", { locale: ptBR })}
                                            onClick={() => {
                                                setSelectedDate(date);
                                                setSelectedTime(null);
                                            }}
                                            className={`flex-shrink-0 w-20 min-h-[72px] p-2 rounded-lg text-center border-2 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vintage-red ${
                                                isSelected
                                                    ? 'bg-vintage-blue text-white border-vintage-blue'
                                                    : 'bg-white text-gray-700 border-gray-200 hover:border-vintage-blue'
                                            }`}
                                        >
                                            <span className="block text-xs uppercase font-bold mb-1">
                                                {format(date, 'EEE', { locale: ptBR })}
                                            </span>
                                            <span className="block text-2xl font-bold font-serif">{format(date, 'd')}</span>
                                        </button>
                                    );
                                })}
                            </div>

                            {/* Horários */}
                            {timeSlots.length === 0 ? (
                                <p className="text-center text-gray-700 bg-vintage-cream p-6 rounded-lg font-medium">
                                    Não há mais horários disponíveis para hoje. Selecione outra data acima.
                                </p>
                            ) : (
                                <div role="radiogroup" aria-label="Horários disponíveis" className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                                    {timeSlots.map((time) => {
                                        const isSelected = selectedTime === time;
                                        return (
                                            <button
                                                key={time}
                                                type="button"
                                                role="radio"
                                                aria-checked={isSelected}
                                                onClick={() => setSelectedTime(time)}
                                                className={`py-3 min-h-[44px] rounded-lg font-bold transition-all border-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vintage-blue ${
                                                    isSelected
                                                        ? 'bg-vintage-red text-white border-vintage-red'
                                                        : 'bg-white text-vintage-blue border-gray-200 hover:border-vintage-blue'
                                                }`}
                                            >
                                                {time}
                                            </button>
                                        );
                                    })}
                                </div>
                            )}
                        </div>
                    )}

                    {/* Navegação do Rodapé */}
                    <div className="mt-8 flex justify-between gap-3">
                        {step > 1 && (
                            <button
                                type="button"
                                onClick={() => setStep(step - 1)}
                                className="px-6 py-3 min-h-[44px] rounded-lg border-2 border-vintage-blue text-vintage-blue font-bold hover:bg-vintage-blue hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vintage-blue"
                            >
                                Voltar
                            </button>
                        )}
                        <button
                            type="button"
                            onClick={handleNext}
                            disabled={
                                (step === 1 && !selectedBarberId) ||
                                (step === 2 && !selectedServiceId) ||
                                (step === 3 && !selectedTime)
                            }
                            className="ml-auto bg-vintage-blue text-white px-6 sm:px-8 py-3 min-h-[44px] rounded-lg font-bold hover:bg-blue-900 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-vintage-blue"
                        >
                            {step === 3 ? 'Confirmar' : 'Próximo'}
                            <ChevronRight size={20} className="ml-2" aria-hidden="true" />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Booking;
