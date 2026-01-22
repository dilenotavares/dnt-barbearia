import React, { useState } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { Scissors, Menu, X } from 'lucide-react';
import WhatsAppButton from './WhatsAppButton';
import './styles/barberpole.css';

const BarberPole = ({ className }: { className?: string }) => (
    <div
        className={`w-2 md:w-4 h-full fixed top-0 z-[60] barberpole ${className}`}
    />
);

const Layout = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const location = useLocation();

    // Fechar menu quando a rota mudar
    React.useEffect(() => {
        setIsMenuOpen(false);
    }, [location]);

    const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

    return (
        <div className="flex flex-col min-h-screen relative">
            <BarberPole className="left-0 border-r border-gray-300 shadow-xl" />
            <BarberPole className="right-0 border-l border-gray-300 shadow-xl" />

            <WhatsAppButton />

            <header className="bg-vintage-blue text-white shadow-lg sticky top-0 z-50">
                <div className="container mx-auto px-8 py-4 flex justify-between items-center relative z-50">
                    <Link to="/" className="flex items-center space-x-2 group">
                        <div className="bg-vintage-red p-2 rounded-full border-2 border-white group-hover:rotate-12 transition-transform">
                            <Scissors size={24} className="text-white" />
                        </div>
                        <h1 className="text-xl md:text-2xl font-bold tracking-wider">DNT Barbearia</h1>
                    </Link>

                    {/* Menu Desktop */}
                    <nav className="hidden md:flex space-x-6 font-semibold uppercase tracking-wide text-sm">
                        <Link to="/" className="hover:text-vintage-red transition-colors">Início</Link>
                        <Link to="/agendar" className="hover:text-vintage-red transition-colors">Agendar</Link>
                        <Link to="/servicos" className="hover:text-vintage-red transition-colors">Serviços</Link>
                        <Link to="/login" className="bg-vintage-red px-4 py-2 rounded text-white hover:bg-red-700 transition-colors">Entrar</Link>
                    </nav>

                    {/* Botão do menu móvel */}
                    <button
                        type="button"
                        className="md:hidden rounded-md text-white focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-vintage-blue focus:ring-white"
                        onClick={toggleMenu}
                        aria-label="Alternar menu"
                        aria-expanded={isMenuOpen}
                        aria-controls="mobile-menu"
                    >
                        {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
                    </button>

                </div>

                {/* Menu suspenso para dispositivos móveis */}
                {isMenuOpen && (
                     
                    <div className="md:hidden bg-vintage-blue border-t border-vintage-red absolute w-full left-0 shadow-2xl animate-fade-in-down">
                        <nav className="flex flex-col p-6 space-y-4 font-semibold uppercase tracking-wide text-center">
                            <Link to="/" className="hover:text-vintage-red transition-colors py-2 border-b border-white/10">Início</Link>
                            <Link to="/agendar" className="hover:text-vintage-red transition-colors py-2 border-b border-white/10">Agenda</Link>
                            <Link to="/servicos" className="hover:text-vintage-red transition-colors py-2 border-b border-white/10">Serviços</Link>
                            <Link to="/login" className="bg-vintage-red px-4 py-3 rounded text-white hover:bg-red-700 transition-colors mt-2">Entrar</Link>
                        </nav>
                    </div>
                )}
            </header>

            <main className="flex-grow px-4 md:px-0">
                <Outlet />
            </main>

            <footer className="bg-vintage-dark text-vintage-cream py-8 mt-auto border-t-4 border-vintage-red relative z-10">
                <div className="container mx-auto px-4 text-center">
                    <h2 className="text-xl font-serif mb-2">DNT Barbearia</h2>
                    <p className="text-sm opacity-70 mb-4">Estilo clássico para o homem moderno.</p>
                    <p>© {new Date().getFullYear()} DNT Barbearia. Todos os direitos reservados.</p>
                </div>
            </footer>
        </div>
    );
};

export default Layout;
