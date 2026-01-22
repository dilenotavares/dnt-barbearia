import { useNavigate } from 'react-router-dom';
import { Scissors, ShoppingBag, Calendar } from 'lucide-react';
import { SERVICES, PRODUCTS, BARBERS } from '../data/mock';

const Home = () => {
    const navigate = useNavigate();

    return (
        <div className="bg-vintage-white min-h-screen">
            {/* Section Hero */}
            <section className="relative h-[600px] bg-vintage-blue flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 z-0 opacity-40">
                    <img
                        src="src/assets/bg-barber.png"
                        alt="Barbershop Interior"
                        className="w-full h-full object-cover"
                    />
                </div>
                <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
                    <div className="mb-6 flex justify-center">
                        <div className="bg-vintage-red p-4 rounded-full border-4 border-white shadow-xl animate-pulse">
                            <Scissors size={48} />
                        </div>
                    </div>
                    <h1 className="text-5xl md:text-7xl font-bold mb-6 font-serif tracking-tight drop-shadow-lg">DNT Barbearia</h1>
                    <p className="text-xl md:text-2xl mb-8 font-light tracking-wide max-w-2xl mx-auto drop-shadow-md">
                        Tradição, estilo e a excelência que você merece. O melhor corte da cidade.
                    </p>
                    <button
                        onClick={() => navigate('/agendar')}
                        className="bg-vintage-red hover:bg-red-700 text-white font-bold py-4 px-10 rounded-full text-lg shadow-xl transform transition hover:scale-105 uppercase tracking-wider border-2 border-white"
                    >
                        Agendar Agora
                    </button>
                </div>
                <div className="absolute bottom-0 w-full h-16 bg-gradient-to-t from-vintage-cream to-transparent"></div>
            </section>

            {/* Section Serviços */}
            <section className="py-20 px-4 container mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold text-vintage-blue mb-4 font-serif">Nossos Serviços</h2>
                    <div className="w-24 h-1 bg-vintage-red mx-auto"></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {SERVICES.map((service) => (
                        <div key={service.id} className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-shadow p-6 border-t-4 border-vintage-red group">
                            <div className="flex justify-between items-start mb-4">
                                <h3 className="text-xl font-bold text-vintage-blue group-hover:text-vintage-red transition-colors">{service.name}</h3>
                                <span className="bg-vintage-cream text-vintage-blue text-sm font-bold px-3 py-1 rounded-full">
                                    R$ {service.price.toFixed(2)}
                                </span>
                            </div>
                            <p className="text-gray-600 mb-4 h-12 text-sm">{service.description}</p>
                            <div className="flex items-center text-gray-500 text-sm mb-6">
                                <Calendar size={16} className="mr-2" />
                                <span>{service.duration} minutos</span>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Section Barbeiros */}
            <section className="py-20 px-4 bg-white">
                <div className="container mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold text-vintage-blue mb-4 font-serif">Nossos Profissionais</h2>
                        <div className="w-24 h-1 bg-vintage-red mx-auto"></div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
                        {BARBERS.map((barber) => (
                            <div key={barber.id} className="text-center group">
                                <div className="w-32 h-32 mx-auto rounded-full overflow-hidden border-4 border-vintage-blue mb-4 shadow-lg group-hover:border-vintage-red transition-colors">
                                    <img src={barber.image} alt={barber.name} className="w-full h-full object-cover" />
                                </div>
                                <h3 className="text-lg font-bold text-vintage-blue">{barber.name}</h3>
                                <p className="text-vintage-red text-sm font-medium">{barber.specialty}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>


            {/* Section Produtos */}
            <section className="py-20 px-4 container mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold text-vintage-blue mb-4 font-serif">Produtos Premium</h2>
                    <div className="w-24 h-1 bg-vintage-red mx-auto"></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {PRODUCTS.map((product) => (
                        <div key={product.id} className="bg-white rounded-lg overflow-hidden shadow-lg border border-gray-200">
                            <div className="h-48 overflow-hidden">
                                <img src={product.image} alt={product.name} className="w-full h-full object-cover hover:scale-110 transition-transform duration-500" />
                            </div>
                            <div className="p-6">
                                <h3 className="text-xl font-bold text-vintage-blue mb-2">{product.name}</h3>
                                <p className="text-gray-600 text-sm mb-4">{product.description}</p>
                                <div className="flex justify-between items-center">
                                    <span className="text-2xl font-bold text-vintage-red">R$ {product.price.toFixed(2)}</span>
                                    <button type="button" aria-label="Add to cart" className="bg-vintage-blue text-white p-2 rounded-full hover:bg-blue-900 transition-colors">
                                        <ShoppingBag size={20} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default Home;
