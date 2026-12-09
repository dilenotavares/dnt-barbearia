import { useNavigate } from 'react-router-dom';
import { Scissors, Crown, Sliders, Droplet, ShoppingBag, Sparkles, Clock } from 'lucide-react';
import { SERVICES, PRODUCTS, type Service } from '../data/mock';
import { useBooking } from '../context/useBooking';

const CATEGORY_CONFIG: {
    key: Service['category'];
    title: string;
    icon: typeof Scissors;
    accent: 'red' | 'blue';
}[] = [
    { key: 'hair', title: 'Corte de Cabelo', icon: Scissors, accent: 'red' },
    { key: 'beard', title: 'Cuidados com a Barba', icon: Crown, accent: 'blue' },
    { key: 'finishing', title: 'Acabamento e Contorno', icon: Sliders, accent: 'red' },
    { key: 'face', title: 'Tratamentos Faciais', icon: Droplet, accent: 'blue' },
    { key: 'combo', title: 'Combos Especiais', icon: Sparkles, accent: 'red' },
];

const Services = () => {
    const navigate = useNavigate();
    const { setService } = useBooking();

    const handleBookService = (service: Service) => {
        setService(service);
        navigate('/agendar');
    };

    return (
        <div className="bg-vintage-white min-h-[100dvh] py-8 md:py-12 px-4">
            <div className="container mx-auto max-w-5xl">
                <div className="text-center mb-10 md:mb-16">
                    <h1 className="text-3xl md:text-5xl font-bold text-vintage-blue mb-4 font-serif">
                        Serviços Disponíveis
                    </h1>
                    <div className="w-24 md:w-32 h-1 bg-vintage-red mx-auto" aria-hidden="true" />
                    <p className="mt-4 text-gray-700 max-w-2xl mx-auto text-sm md:text-base">
                        Experimente o melhor cuidado masculino com nossos profissionais especializados.
                    </p>
                </div>

                <div className="grid gap-6 md:gap-8 md:grid-cols-2">
                    {CATEGORY_CONFIG.map(({ key, title, icon: Icon, accent }) => {
                        const items = SERVICES.filter((service) => service.category === key);
                        if (items.length === 0) return null;

                        const borderClass = accent === 'red' ? 'border-vintage-red' : 'border-vintage-blue';
                        const badgeBgClass = accent === 'red' ? 'bg-vintage-blue' : 'bg-vintage-red';

                        return (
                            <section
                                key={key}
                                aria-labelledby={`category-${key}`}
                                className={`bg-white p-6 md:p-8 rounded-xl shadow-lg border-l-4 ${borderClass} hover:shadow-2xl transition-shadow ${
                                    key === 'combo' ? 'md:col-span-2' : ''
                                }`}
                            >
                                <div className="flex items-center mb-6">
                                    <div className={`${badgeBgClass} p-3 rounded-full text-white mr-4 shrink-0`} aria-hidden="true">
                                        <Icon size={24} />
                                    </div>
                                    <h2 id={`category-${key}`} className="text-xl md:text-2xl font-bold text-vintage-blue font-serif">
                                        {title}
                                    </h2>
                                </div>

                                <ul className="space-y-4">
                                    {items.map((service) => (
                                        <li
                                            key={service.id}
                                            className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-gray-100 pb-4 last:border-b-0 last:pb-0"
                                        >
                                            <div className="min-w-0">
                                                <h3 className="font-bold text-gray-900">{service.name}</h3>
                                                <p className="text-sm text-gray-600">{service.description}</p>
                                                <span className="inline-flex items-center text-xs text-gray-600 mt-1">
                                                    <Clock size={14} className="mr-1" aria-hidden="true" />
                                                    {service.duration} min
                                                </span>
                                            </div>
                                            <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0">
                                                <span className="font-bold text-vintage-red text-lg">
                                                    R$ {service.price.toFixed(2).replace('.', ',')}
                                                </span>
                                                <button
                                                    type="button"
                                                    onClick={() => handleBookService(service)}
                                                    className="bg-vintage-blue hover:bg-blue-900 text-white text-xs font-bold uppercase tracking-wider px-4 py-2.5 min-h-[44px] rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-vintage-blue"
                                                >
                                                    Agendar
                                                </button>
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                            </section>
                        );
                    })}

                    {/* Produtos */}
                    <section
                        aria-labelledby="category-products"
                        className="bg-white p-6 md:p-8 rounded-xl shadow-lg border-l-4 border-vintage-red hover:shadow-2xl transition-shadow md:col-span-2"
                    >
                        <div className="flex items-center mb-6">
                            <div className="bg-vintage-blue p-3 rounded-full text-white mr-4 shrink-0" aria-hidden="true">
                                <ShoppingBag size={24} />
                            </div>
                            <h2 id="category-products" className="text-xl md:text-2xl font-bold text-vintage-blue font-serif">
                                Venda de Produtos
                            </h2>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                            {PRODUCTS.map((product) => (
                                <div key={product.id} className="border border-gray-200 p-4 rounded-lg text-center flex flex-col items-center">
                                    <div className="w-20 h-20 bg-gray-100 rounded-full mb-3 overflow-hidden border border-gray-200">
                                        <img
                                            src={product.image}
                                            alt={product.name}
                                            loading="lazy"
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                    <h3 className="font-bold text-gray-900">{product.name}</h3>
                                    <p className="text-xs text-gray-600 mt-1">{product.description}</p>
                                    <span className="block mt-2 font-bold text-vintage-red">
                                        R$ {product.price.toFixed(2).replace('.', ',')}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>
            </div>
        </div>
    );
};

export default Services;
