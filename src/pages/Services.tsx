import { Scissors, Crown, Sliders, Droplet, ShoppingBag } from 'lucide-react';

const Services = () => {
    return (
        <div className="bg-vintage-white min-h-screen py-12 px-4">
            <div className="container mx-auto max-w-5xl">
                <div className="text-center mb-16">
                    <h1 className="text-4xl md:text-5xl font-bold text-vintage-blue mb-4 font-serif">Serviços Disponíveis</h1>
                    <div className="w-32 h-1 bg-vintage-red mx-auto"></div>
                    <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
                        Experimente o melhor cuidado masculino com nossos profissionais especializados.
                    </p>
                </div>

                <div className="grid gap-8 md:grid-cols-2">

                    {/* Haircuts */}
                    <div className="bg-white p-8 rounded-xl shadow-lg border-l-4 border-vintage-red hover:shadow-2xl transition-shadow">
                        <div className="flex items-center mb-6">
                            <div className="bg-vintage-blue p-3 rounded-full text-white mr-4">
                                <Scissors size={24} />
                            </div>
                            <h2 className="text-2xl font-bold text-vintage-blue font-serif">Corte de Cabelo</h2>
                        </div>
                        <ul className="space-y-4">
                            <li className="flex justify-between border-b border-gray-100 pb-2">
                                <div>
                                    <span className="font-bold text-gray-800">Corte Clássico</span>
                                    <p className="text-sm text-gray-500">Tesoura e máquina, acabamento tradicional.</p>
                                </div>
                                <span className="font-bold text-vintage-red">R$ 50,00</span>
                            </li>
                            <li className="flex justify-between border-b border-gray-100 pb-2">
                                <div>
                                    <span className="font-bold text-gray-800">Corte Moderno (Fade)</span>
                                    <p className="text-sm text-gray-500">Degradê perfeito, estilo urbano e navalhado.</p>
                                </div>
                                <span className="font-bold text-vintage-red">R$ 50,00</span>
                            </li>
                            <li className="flex justify-between border-b border-gray-100 pb-2">
                                <div>
                                    <span className="font-bold text-gray-800">Infantil</span>
                                    <p className="text-sm text-gray-500">Com paciência e estilo para os pequenos.</p>
                                </div>
                                <span className="font-bold text-vintage-red">R$ 40,00</span>
                            </li>
                        </ul>
                    </div>

                    {/* Beard */}
                    <div className="bg-white p-8 rounded-xl shadow-lg border-l-4 border-vintage-blue hover:shadow-2xl transition-shadow">
                        <div className="flex items-center mb-6">
                            <div className="bg-vintage-red p-3 rounded-full text-white mr-4">
                                <Crown size={24} />
                            </div>
                            <h2 className="text-2xl font-bold text-vintage-blue font-serif">Cuidados com a Barba</h2>
                        </div>
                        <ul className="space-y-4">
                            <li className="flex justify-between border-b border-gray-100 pb-2">
                                <div>
                                    <span className="font-bold text-gray-800">Barba Completa (Barboterapia)</span>
                                    <p className="text-sm text-gray-500">Toalha quente, massagem e hidratação.</p>
                                </div>
                                <span className="font-bold text-vintage-red">R$ 50,00</span>
                            </li>
                            <li className="flex justify-between border-b border-gray-100 pb-2">
                                <div>
                                    <span className="font-bold text-gray-800">Design de Barba</span>
                                    <p className="text-sm text-gray-500">Alinhamento e contorno perfeito.</p>
                                </div>
                                <span className="font-bold text-vintage-red">R$ 40,00</span>
                            </li>
                            <li className="flex justify-between border-b border-gray-100 pb-2">
                                <div>
                                    <span className="font-bold text-gray-800">Camuflagem (Coloração)</span>
                                    <p className="text-sm text-gray-500">Cobertura natural dos fios brancos.</p>
                                </div>
                                <span className="font-bold text-vintage-red">R$ 50,00</span>
                            </li>
                        </ul>
                    </div>

                    {/* Finishing */}
                    <div className="bg-white p-8 rounded-xl shadow-lg border-l-4 border-vintage-red hover:shadow-2xl transition-shadow">
                        <div className="flex items-center mb-6">
                            <div className="bg-vintage-blue p-3 rounded-full text-white mr-4">
                                <Sliders size={24} />
                            </div>
                            <h2 className="text-2xl font-bold text-vintage-blue font-serif">Acabamento e Contorno</h2>
                        </div>
                        <ul className="space-y-4">
                            <li className="flex justify-between border-b border-gray-100 pb-2">
                                <div>
                                    <span className="font-bold text-gray-800">Pezinho e Pescoço</span>
                                    <p className="text-sm text-gray-500">Limpeza dos contornos na navalha.</p>
                                </div>
                                <span className="font-bold text-vintage-red">R$ 20,00</span>
                            </li>
                            <li className="flex justify-between border-b border-gray-100 pb-2">
                                <div>
                                    <span className="font-bold text-gray-800">Sobrancelha</span>
                                    <p className="text-sm text-gray-500">Design masculino na pinça ou navalha.</p>
                                </div>
                                <span className="font-bold text-vintage-red">R$ 15,00</span>
                            </li>
                        </ul>
                    </div>

                    {/* Facials */}
                    <div className="bg-white p-8 rounded-xl shadow-lg border-l-4 border-vintage-blue hover:shadow-2xl transition-shadow">
                        <div className="flex items-center mb-6">
                            <div className="bg-vintage-red p-3 rounded-full text-white mr-4">
                                <Droplet size={24} />
                            </div>
                            <h2 className="text-2xl font-bold text-vintage-blue font-serif">Tratamentos Faciais</h2>
                        </div>
                        <ul className="space-y-4">
                            <li className="flex justify-between border-b border-gray-100 pb-2">
                                <div>
                                    <span className="font-bold text-gray-800">Limpeza Profunda</span>
                                    <p className="text-sm text-gray-500">Esfoliação e remoção de impurezas.</p>
                                </div>
                                <span className="font-bold text-vintage-red">R$ 60,00</span>
                            </li>
                            <li className="flex justify-between border-b border-gray-100 pb-2">
                                <div>
                                    <span className="font-bold text-gray-800">Remoção de Cravos (Nariz)</span>
                                    <p className="text-sm text-gray-500">Máscara black ou sucção.</p>
                                </div>
                                <span className="font-bold text-vintage-red">R$ 30,00</span>
                            </li>
                        </ul>
                    </div>

                    {/* Products */}
                    <div className="bg-white p-8 rounded-xl shadow-lg border-l-4 border-vintage-red hover:shadow-2xl transition-shadow md:col-span-2">
                        <div className="flex items-center mb-6">
                            <div className="bg-vintage-blue p-3 rounded-full text-white mr-4">
                                <ShoppingBag size={24} />
                            </div>
                            <h2 className="text-2xl font-bold text-vintage-blue font-serif">Venda de Produtos</h2>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                            <div className="border border-gray-200 p-4 rounded text-center">
                                <div className="w-16 h-16 bg-gray-100 mx-auto rounded-full mb-3 flex items-center justify-center">🍺</div>
                                <h3 className="font-bold">Pomadas</h3>
                                <p className="text-xs text-gray-500">Matte e Brilho</p>
                                <span className="block mt-2 font-bold text-vintage-red">R$ 45,00</span>
                            </div>
                            <div className="border border-gray-200 p-4 rounded text-center">
                                <div className="w-16 h-16 bg-gray-100 mx-auto rounded-full mb-3 flex items-center justify-center">💧</div>
                                <h3 className="font-bold">Óleos</h3>
                                <p className="text-xs text-gray-500">Hidratação</p>
                                <span className="block mt-2 font-bold text-vintage-red">R$ 35,00</span>
                            </div>
                            <div className="border border-gray-200 p-4 rounded text-center">
                                <div className="w-16 h-16 bg-gray-100 mx-auto rounded-full mb-3 flex items-center justify-center">🧴</div>
                                <h3 className="font-bold">Loções</h3>
                                <p className="text-xs text-gray-500">Pós-barba</p>
                                <span className="block mt-2 font-bold text-vintage-red">R$ 30,00</span>
                            </div>
                            <div className="border border-gray-200 p-4 rounded text-center">
                                <div className="w-16 h-16 bg-gray-100 mx-auto rounded-full mb-3 flex items-center justify-center">🧢</div>
                                <h3 className="font-bold">Acessórios</h3>
                                <p className="text-xs text-gray-500">Bonés e Pulseiras</p>
                                <span className="block mt-2 font-bold text-vintage-red">A partir R$ 50</span>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default Services;
