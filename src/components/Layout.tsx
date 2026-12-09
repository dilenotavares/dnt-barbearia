import { useState, useEffect, useRef } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { Scissors, Menu, X, Home as HomeIcon, Calendar, Sparkles, User, LogOut, Download } from 'lucide-react';
import WhatsAppButton from './WhatsAppButton';
import InstallPWAPrompt from './InstallPWAPrompt';
import { useBooking } from '../context/useBooking';
import './styles/barberpole.css';

const BarberPole = ({ className }: { className?: string }) => (
    <div
        aria-hidden="true"
        className={`w-1.5 sm:w-2 md:w-3 h-full fixed top-0 z-30 pointer-events-none barberpole ${className}`}
    />
);

const Layout = () => {
    const [openMenuPath, setOpenMenuPath] = useState<string | null>(null);
    const location = useLocation();
    const { user, logout } = useBooking();
    const menuButtonRef = useRef<HTMLButtonElement>(null);

    const isMenuOpen = openMenuPath === location.pathname;

    // Fechar menu com tecla Escape e retornar foco
    useEffect(() => {
        if (!isMenuOpen) return;
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                setOpenMenuPath(null);
                menuButtonRef.current?.focus();
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [isMenuOpen]);

    const toggleMenu = () => setOpenMenuPath((prev) => (prev === location.pathname ? null : location.pathname));
    const isActive = (path: string) => location.pathname === path;

    return (
        <div className="flex flex-col min-h-[100dvh] relative">
            <a
                href="#main-content"
                className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:bg-vintage-red focus:text-white focus:px-4 focus:py-2 focus:rounded-lg focus:font-bold focus:shadow-lg"
            >
                Pular para o conteúdo principal
            </a>

            <BarberPole className="left-0 border-r border-gray-300 shadow-xl" />
            <BarberPole className="right-0 border-l border-gray-300 shadow-xl" />

            <WhatsAppButton />
            <InstallPWAPrompt />

            <header className="bg-vintage-blue text-white shadow-lg sticky top-0 z-50 pt-safe">
                <div className="container mx-auto px-4 sm:px-8 py-3 md:py-4 flex justify-between items-center relative z-50">
                    <Link
                        to="/"
                        className="flex items-center space-x-2.5 group rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    >
                        <div className="bg-vintage-red p-2 rounded-full border-2 border-white group-hover:rotate-12 transition-transform" aria-hidden="true">
                            <Scissors size={22} className="text-white" />
                        </div>
                        <span className="text-lg sm:text-xl md:text-2xl font-bold font-serif tracking-wider">
                            Seu Logotipo
                        </span>
                    </Link>

                    {/* Menu Desktop */}
                    <nav aria-label="Navegação principal" className="hidden md:flex items-center space-x-6 font-semibold uppercase tracking-wide text-sm">
                        <Link
                            to="/"
                            aria-current={isActive('/') ? 'page' : undefined}
                            className={`hover:text-vintage-red transition-colors py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded ${
                                isActive('/') ? 'text-vintage-cream underline underline-offset-4' : ''
                            }`}
                        >
                            Início
                        </Link>
                        <Link
                            to="/agendar"
                            aria-current={isActive('/agendar') ? 'page' : undefined}
                            className={`hover:text-vintage-red transition-colors py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded ${
                                isActive('/agendar') ? 'text-vintage-cream underline underline-offset-4' : ''
                            }`}
                        >
                            Agendar
                        </Link>
                        <Link
                            to="/servicos"
                            aria-current={isActive('/servicos') ? 'page' : undefined}
                            className={`hover:text-vintage-red transition-colors py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded ${
                                isActive('/servicos') ? 'text-vintage-cream underline underline-offset-4' : ''
                            }`}
                        >
                            Serviços
                        </Link>
                        <button
                            type="button"
                            onClick={() => window.dispatchEvent(new CustomEvent('open-pwa-install'))}
                            className="inline-flex items-center gap-1.5 bg-white/10 hover:bg-white/20 border border-white/30 px-3 py-2 rounded-lg text-white transition-colors min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                        >
                            <Download size={16} aria-hidden="true" />
                            <span>Baixar App</span>
                        </button>
                        {user.isLoggedIn ? (
                            <div className="flex items-center space-x-3">
                                <span className="text-xs normal-case font-medium text-vintage-cream">
                                    Olá, {user.name?.split(' ')[0]}
                                </span>
                                <button
                                    type="button"
                                    onClick={logout}
                                    aria-label="Sair da conta"
                                    className="inline-flex items-center gap-1.5 bg-white/10 hover:bg-vintage-red px-3 py-2 rounded text-white transition-colors min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                                >
                                    <LogOut size={16} aria-hidden="true" />
                                    Sair
                                </button>
                            </div>
                        ) : (
                            <Link
                                to="/login"
                                className="bg-vintage-red px-4 py-2.5 rounded text-white hover:bg-red-700 transition-colors min-h-[44px] inline-flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                            >
                                Entrar
                            </Link>
                        )}
                    </nav>

                    {/* Ações Mobile: Baixar App + Menu */}
                    <div className="md:hidden flex items-center gap-2">
                        <button
                            type="button"
                            onClick={() => window.dispatchEvent(new CustomEvent('open-pwa-install'))}
                            className="inline-flex items-center gap-1.5 bg-vintage-red hover:bg-red-700 text-white text-xs font-bold px-3 py-2 min-h-[44px] rounded-lg shadow transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                        >
                            <Download size={16} aria-hidden="true" />
                            <span>Baixar App</span>
                        </button>
                        <button
                            ref={menuButtonRef}
                            type="button"
                            className="p-2 min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-md text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-vintage-blue focus-visible:ring-white"
                            onClick={toggleMenu}
                            aria-label={isMenuOpen ? 'Fechar menu' : 'Abrir menu'}
                            aria-expanded={isMenuOpen}
                            aria-controls="mobile-menu"
                        >
                            {isMenuOpen ? <X size={26} aria-hidden="true" /> : <Menu size={26} aria-hidden="true" />}
                        </button>
                    </div>
                </div>

                {/* Menu suspenso para dispositivos móveis */}
                {isMenuOpen && (
                    <div
                        id="mobile-menu"
                        className="md:hidden bg-vintage-blue border-t border-vintage-red absolute w-full left-0 shadow-2xl z-50"
                    >
                        <nav aria-label="Menu móvel" className="flex flex-col p-6 space-y-2 font-semibold uppercase tracking-wide text-center">
                            <Link to="/" className="hover:text-vintage-red transition-colors py-3 border-b border-white/10 min-h-[44px]">
                                Início
                            </Link>
                            <Link to="/agendar" className="hover:text-vintage-red transition-colors py-3 border-b border-white/10 min-h-[44px]">
                                Agendar
                            </Link>
                            <Link to="/servicos" className="hover:text-vintage-red transition-colors py-3 border-b border-white/10 min-h-[44px]">
                                Serviços
                            </Link>
                            <button
                            type="button"
                            onClick={() => window.dispatchEvent(new CustomEvent('open-pwa-install'))}
                            className="inline-flex items-center gap-1.5 bg-white/10 hover:bg-white/20 border border-white/30 px-3 py-2 rounded-lg text-white transition-colors min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                        >
                            <Download size={16} aria-hidden="true" />
                            <span>Baixar App</span>
                        </button>
                        {user.isLoggedIn ? (
                                <button
                                    type="button"
                                    onClick={() => {
                                        logout();
                                        setOpenMenuPath(null);
                                    }}
                                    className="bg-white/10 px-4 py-3 rounded text-white hover:bg-vintage-red transition-colors mt-2 min-h-[44px] inline-flex items-center justify-center gap-2"
                                >
                                    <LogOut size={18} aria-hidden="true" />
                                    Sair ({user.name?.split(' ')[0]})
                                </button>
                            ) : (
                                <Link to="/login" className="bg-vintage-red px-4 py-3 rounded text-white hover:bg-red-700 transition-colors mt-2 min-h-[44px] inline-flex items-center justify-center">
                                    Entrar
                                </Link>
                            )}
                        </nav>
                    </div>
                )}
            </header>

            <main id="main-content" tabIndex={-1} className="flex-grow px-2 sm:px-4 md:px-0 pb-20 md:pb-0 focus:outline-none">
                <Outlet />
            </main>

            <footer className="bg-vintage-dark text-vintage-cream py-8 pb-24 md:pb-8 mt-auto border-t-4 border-vintage-red relative z-10">
                <div className="container mx-auto px-4 text-center">
                    <h2 className="text-xl font-serif mb-2">Seu Logotipo</h2>
                    <p className="text-sm text-gray-300 mb-4">Estilo clássico para o homem moderno.</p>
                    <p className="text-xs text-gray-300">
                        © {new Date().getFullYear()} Dileno Nunes Tavares. Todos os direitos reservados.
                    </p>
                </div>
            </footer>

            {/* Barra de Navegação Inferior Mobile-First (estilo app nativo) */}
            <nav
                aria-label="Navegação rápida móvel"
                className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-vintage-blue/95 backdrop-blur-md border-t border-white/15 text-white pb-safe shadow-[0_-4px_20px_rgba(0,0,0,0.25)]"
            >
                <div className="grid grid-cols-4 h-16">
                    <Link
                        to="/"
                        aria-current={isActive('/') ? 'page' : undefined}
                        className={`flex flex-col items-center justify-center gap-1 text-[11px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white ${
                            isActive('/') ? 'text-vintage-red bg-white/5' : 'text-gray-200 hover:text-white'
                        }`}
                    >
                        <HomeIcon size={20} aria-hidden="true" />
                        <span>Início</span>
                    </Link>
                    <Link
                        to="/servicos"
                        aria-current={isActive('/servicos') ? 'page' : undefined}
                        className={`flex flex-col items-center justify-center gap-1 text-[11px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white ${
                            isActive('/servicos') ? 'text-vintage-red bg-white/5' : 'text-gray-200 hover:text-white'
                        }`}
                    >
                        <Sparkles size={20} aria-hidden="true" />
                        <span>Serviços</span>
                    </Link>
                    <Link
                        to="/agendar"
                        aria-current={isActive('/agendar') ? 'page' : undefined}
                        className={`flex flex-col items-center justify-center gap-1 text-[11px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white ${
                            isActive('/agendar') ? 'text-vintage-red bg-white/5' : 'text-gray-200 hover:text-white'
                        }`}
                    >
                        <Calendar size={20} aria-hidden="true" />
                        <span>Agendar</span>
                    </Link>
                    <Link
                        to="/login"
                        aria-current={isActive('/login') ? 'page' : undefined}
                        className={`flex flex-col items-center justify-center gap-1 text-[11px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white ${
                            isActive('/login') ? 'text-vintage-red bg-white/5' : 'text-gray-200 hover:text-white'
                        }`}
                    >
                        <User size={20} aria-hidden="true" />
                        <span>{user.isLoggedIn ? user.name?.split(' ')[0] : 'Conta'}</span>
                    </Link>
                </div>
            </nav>
        </div>
    );
};

export default Layout;
