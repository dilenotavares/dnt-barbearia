import { useNavigate } from 'react-router-dom';
import { Scissors, ShoppingBag, Calendar } from 'lucide-react';
import { SERVICES, PRODUCTS, BARBERS } from '../data/mock';
import { useBooking } from '../context/useBooking';

const Home = () => {
    const navigate = useNavigate();
    const { setService } = useBooking();

    return (
        <div className="bg-vintage-white min-h-[100dvh]">
            {/* Section Hero */}
            <section className="relative min-h-[70svh] md:min-h-[560px] bg-vintage-blue flex items-center justify-center overflow-hidden py-14 px-4">
                <div className="absolute inset-0 z-0 opacity-40">
                    <img
                        src="/bg-barber.png"
                        alt="Interior da Barbearia Seu Logotipo"
                        className="w-full h-full object-cover"
                    />
                </div>
                <div className="relative z-10 text-center text-white px-2 max-w-4xl mx-auto">
                    <div className="mb-5 flex justify-center">
                        <div className="bg-vintage-red p-3.5 md:p-4 rounded-full border-4 border-white shadow-xl animate-pulse motion-reduce:animate-none" aria-hidden="true">
                            <Scissors size={40} className="md:w-12 md:h-12" />
                        </div>
                    </div>
                    <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold mb-4 md:mb-6 font-serif tracking-tight drop-shadow-lg">
                        Seu Logotipo
                    </h1>
                    <p className="text-base sm:text-xl md:text-2xl mb-8 font-light tracking-wide max-w-2xl mx-auto drop-shadow-md">
                        Tradição, estilo e a excelência que você merece. O melhor corte da cidade.
                    </p>
                    <button
                        type="button"
                        onClick={() => navigate('/agendar')}
                        className="bg-vintage-red hover:bg-red-700 text-white font-bold py-3.5 px-8 md:py-4 md:px-10 min-h-[48px] rounded-full text-base md:text-lg shadow-xl transform transition hover:scale-105 uppercase tracking-wider border-2 border-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-white"
                    >
                        Agendar Agora
                    </button>
                </div>
                <div className="absolute bottom-0 w-full h-16 bg-gradient-to-t from-vintage-cream to-transparent" aria-hidden="true" />
            </section>

            {/* Section Serviços */}
            <section className="py-12 md:py-20 px-4 container mx-auto">
                <div className="text-center mb-10 md:mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-vintage-blue mb-4 font-serif">Nossos Serviços</h2>
                    <div className="w-24 h-1 bg-vintage-red mx-auto" aria-hidden="true" />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
                    {SERVICES.slice(0, 8).map((service) => (
                        <article key={service.id} className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-shadow p-6 border-t-4 border-vintage-red group flex flex-col">
                            <div className="flex justify-between items-start gap-2 mb-3">
                                <h3 className="text-lg md:text-xl font-bold text-vintage-blue group-hover:text-vintage-red transition-colors">
                                    {service.name}
                                </h3>
                                <span className="bg-vintage-cream text-vintage-blue text-sm font-bold px-3 py-1 rounded-full shrink-0">
                                    R$ {service.price.toFixed(2).replace('.', ',')}
                                </span>
                            </div>
                            <p className="text-gray-700 mb-4 text-sm flex-grow">{service.description}</p>
                            <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                                <div className="flex items-center text-gray-600 text-sm">
                                    <Calendar size={16} className="mr-2" aria-hidden="true" />
                                    <span>{service.duration} min</span>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setService(service);
                                        navigate('/agendar');
                                    }}
                                    className="text-sm font-bold text-vintage-red hover:underline min-h-[44px] px-2 inline-flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vintage-red rounded"
                                >
                                    Agendar
                                </button>
                            </div>
                        </article>
                    ))}
                </div>
            </section>

            {/* Section Barbeiros */}
            <section className="py-12 md:py-20 px-4 bg-white">
                <div className="container mx-auto">
                    <div className="text-center mb-10 md:mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold text-vintage-blue mb-4 font-serif">Nossos Profissionais</h2>
                        <div className="w-24 h-1 bg-vintage-red mx-auto" aria-hidden="true" />
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
                        {BARBERS.map((barber) => (
                            <div key={barber.id} className="text-center group">
                                <div className="w-28 h-28 md:w-32 md:h-32 mx-auto rounded-full overflow-hidden border-4 border-vintage-blue mb-4 shadow-lg group-hover:border-vintage-red transition-colors">
                                    <img
                                        src={barber.image}
                                        alt={`Barbeiro ${barber.name}`}
                                        loading="lazy"
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                <h3 className="text-base md:text-lg font-bold text-vintage-blue">{barber.name}</h3>
                                <p className="text-vintage-red text-sm font-medium">{barber.specialty}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Section Produtos */}
            <section className="py-12 md:py-20 px-4 container mx-auto">
                <div className="text-center mb-10 md:mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-vintage-blue mb-4 font-serif">Produtos Premium</h2>
                    <div className="w-24 h-1 bg-vintage-red mx-auto" aria-hidden="true" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
                    {PRODUCTS.map((product) => (
                        <article key={product.id} className="bg-white rounded-lg overflow-hidden shadow-lg border border-gray-200 flex flex-col">
                            <div className="h-48 overflow-hidden bg-gray-100">
                                <img
                                    src={product.image}
                                    alt={product.name}
                                    loading="lazy"
                                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                                />
                            </div>
                            <div className="p-6 flex flex-col flex-grow">
                                <h3 className="text-xl font-bold text-vintage-blue mb-2">{product.name}</h3>
                                <p className="text-gray-700 text-sm mb-4 flex-grow">{product.description}</p>
                                <div className="flex justify-between items-center">
                                    <span className="text-2xl font-bold text-vintage-red">
                                        R$ {product.price.toFixed(2).replace('.', ',')}
                                    </span>
                                    <a
                                        href={`https://wa.me/5591985605052?text=${encodeURIComponent(`Olá! Tenho interesse no produto: ${product.name}`)}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={`Consultar ${product.name} pelo WhatsApp`}
                                        className="bg-vintage-blue text-white p-3 min-w-[44px] min-h-[44px] rounded-full hover:bg-blue-900 transition-colors inline-flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-vintage-blue"
                                    >
                                        <ShoppingBag size={20} aria-hidden="true" />
                                    </a>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default Home;
