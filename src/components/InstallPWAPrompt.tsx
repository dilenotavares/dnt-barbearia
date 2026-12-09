import { useEffect, useState } from 'react';
import { Download, Share, X, RefreshCw, Smartphone } from 'lucide-react';
import { useRegisterSW } from 'virtual:pwa-register/react';

interface BeforeInstallPromptEvent extends Event {
    prompt: () => Promise<void>;
    userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

const DISMISS_KEY = 'dnt_pwa_prompt_dismissed_v1';

const isIOSDevice = () => {
    if (typeof window === 'undefined') return false;
    const ua = window.navigator.userAgent;
    return /iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
};

const isStandaloneMode = () => {
    if (typeof window === 'undefined') return false;
    return (
        window.matchMedia('(display-mode: standalone)').matches ||
        (window.navigator as Navigator & { standalone?: boolean }).standalone === true
    );
};

const InstallPWAPrompt = () => {
    const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
    const [showIOSGuide, setShowIOSGuide] = useState(() => !isStandaloneMode() && isIOSDevice());
    const [showManualModal, setShowManualModal] = useState(false);
    const [dismissed, setDismissed] = useState(() => {
        try {
            return localStorage.getItem(DISMISS_KEY) === 'true';
        } catch {
            return false;
        }
    });

    const {
        needRefresh: [needRefresh, setNeedRefresh],
        updateServiceWorker,
    } = useRegisterSW();

    useEffect(() => {
        if (isStandaloneMode() || dismissed || isIOSDevice()) return;

        const handleBeforeInstall = (e: Event) => {
            e.preventDefault();
            setDeferredPrompt(e as BeforeInstallPromptEvent);
        };

        window.addEventListener('beforeinstallprompt', handleBeforeInstall);
        return () => window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
    }, [dismissed]);

    useEffect(() => {
        const handleOpenInstall = async () => {
            if (deferredPrompt) {
                await deferredPrompt.prompt();
                const choice = await deferredPrompt.userChoice;
                if (choice.outcome === 'accepted') {
                    setDeferredPrompt(null);
                }
                return;
            }
            setShowManualModal(true);
        };

        window.addEventListener('open-pwa-install', handleOpenInstall);
        return () => window.removeEventListener('open-pwa-install', handleOpenInstall);
    }, [deferredPrompt]);

    useEffect(() => {
        if (!showManualModal) return;
        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') setShowManualModal(false);
        };
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [showManualModal]);

    const handleInstallAndroid = async () => {
        if (!deferredPrompt) return;
        await deferredPrompt.prompt();
        const choice = await deferredPrompt.userChoice;
        if (choice.outcome === 'accepted') {
            setDeferredPrompt(null);
        }
    };

    const handleDismiss = () => {
        setDismissed(true);
        setDeferredPrompt(null);
        setShowIOSGuide(false);
        try {
            localStorage.setItem(DISMISS_KEY, 'true');
        } catch {
            // Ignora erro de armazenamento
        }
    };

    return (
        <>
            {/* Banner de atualização do Service Worker */}
            {needRefresh && (
                <div
                    role="status"
                    aria-live="polite"
                    className="fixed top-20 left-4 right-4 md:left-auto md:right-6 md:w-96 z-50 bg-vintage-blue text-white p-4 rounded-xl shadow-2xl border-2 border-vintage-red flex items-center justify-between gap-3"
                >
                    <div className="text-sm">
                        <p className="font-bold">Atualização disponível</p>
                        <p className="text-xs text-gray-200">Recarregue para usar a versão mais recente.</p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                        <button
                            type="button"
                            onClick={() => updateServiceWorker(true)}
                            className="bg-vintage-red hover:bg-red-700 text-white text-xs font-bold px-3 py-2 min-h-[40px] rounded-lg inline-flex items-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                        >
                            <RefreshCw size={14} aria-hidden="true" />
                            Atualizar
                        </button>
                        <button
                            type="button"
                            onClick={() => setNeedRefresh(false)}
                            aria-label="Fechar aviso de atualização"
                            className="p-2 min-w-[40px] min-h-[40px] text-gray-200 hover:text-white rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                        >
                            <X size={18} aria-hidden="true" />
                        </button>
                    </div>
                </div>
            )}

            {/* Prompt de instalação Android / Desktop */}
            {deferredPrompt && !dismissed && (
                <aside
                    aria-label="Instalar aplicativo"
                    className="fixed bottom-20 md:bottom-6 left-4 right-4 md:right-auto md:w-96 z-40 bg-white text-vintage-dark p-4 rounded-xl shadow-2xl border-t-4 border-vintage-red flex items-center justify-between gap-3"
                >
                    <div className="min-w-0">
                        <p className="font-bold text-vintage-blue text-sm">Instale o App Seu Logotipo</p>
                        <p className="text-xs text-gray-600">Acesso rápido na sua tela inicial, mesmo offline.</p>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                        <button
                            type="button"
                            onClick={handleInstallAndroid}
                            className="bg-vintage-red hover:bg-red-700 text-white text-xs font-bold px-3.5 py-2.5 min-h-[44px] rounded-lg inline-flex items-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vintage-red"
                        >
                            <Download size={16} aria-hidden="true" />
                            Baixar App
                        </button>
                        <button
                            type="button"
                            onClick={handleDismiss}
                            aria-label="Dispensar instalação do aplicativo"
                            className="p-2 min-w-[44px] min-h-[44px] text-gray-500 hover:text-gray-800 rounded-lg inline-flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vintage-blue"
                        >
                            <X size={18} aria-hidden="true" />
                        </button>
                    </div>
                </aside>
            )}

            {/* Guia educativo de instalação para iOS Safari */}
            {showIOSGuide && !dismissed && (
                <aside
                    aria-label="Instalar aplicativo no iPhone ou iPad"
                    className="fixed bottom-20 left-4 right-4 z-40 bg-white text-vintage-dark p-4 rounded-xl shadow-2xl border-t-4 border-vintage-blue"
                >
                    <div className="flex items-start justify-between gap-3">
                        <div className="text-xs sm:text-sm">
                            <p className="font-bold text-vintage-blue mb-1">Instale na Tela de Início (iOS)</p>
                            <p className="text-gray-700 leading-relaxed">
                                Toque em{' '}
                                <span className="inline-flex items-center font-semibold text-vintage-blue">
                                    <Share size={14} className="mx-1" aria-hidden="true" /> Compartilhar
                                </span>{' '}
                                no Safari e escolha <strong>"Adicionar à Tela de Início"</strong>.
                            </p>
                        </div>
                        <button
                            type="button"
                            onClick={handleDismiss}
                            aria-label="Fechar guia de instalação iOS"
                            className="p-2 min-w-[44px] min-h-[44px] text-gray-500 hover:text-gray-800 rounded-lg shrink-0 inline-flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vintage-blue"
                        >
                            <X size={18} aria-hidden="true" />
                        </button>
                    </div>
                </aside>
            )}

            {/* Modal acionado pelo botão "Baixar App" */}
            {showManualModal && (
                <div
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="install-modal-title"
                    className="fixed inset-0 z-[70] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
                >
                    <div className="bg-white rounded-xl shadow-2xl max-w-md w-full p-6 border-t-4 border-vintage-red relative">
                        <button
                            type="button"
                            onClick={() => setShowManualModal(false)}
                            aria-label="Fechar janela de instalação"
                            className="absolute top-3 right-3 p-2 min-w-[44px] min-h-[44px] text-gray-500 hover:text-gray-800 rounded-lg inline-flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vintage-blue"
                        >
                            <X size={20} aria-hidden="true" />
                        </button>

                        <div className="flex items-center gap-3 mb-4">
                            <div className="bg-vintage-blue text-white p-3 rounded-full shrink-0" aria-hidden="true">
                                <Smartphone size={24} />
                            </div>
                            <h2 id="install-modal-title" className="text-xl font-serif font-bold text-vintage-blue">
                                Baixar App Seu Logotipo
                            </h2>
                        </div>

                        <p className="text-sm text-gray-700 mb-4">
                            Instale o aplicativo diretamente no seu celular para agendar mais rápido e acessar mesmo offline:
                        </p>

                        <div className="space-y-3 text-sm">
                            <div className="p-3 rounded-lg bg-vintage-cream/70 border border-gray-200">
                                <p className="font-bold text-vintage-blue mb-1">Android (Chrome / Edge)</p>
                                <p className="text-gray-700">
                                    Toque no menu <strong>⋮</strong> do navegador e selecione{' '}
                                    <strong>"Instalar aplicativo"</strong> ou <strong>"Adicionar à tela inicial"</strong>.
                                </p>
                            </div>
                            <div className="p-3 rounded-lg bg-vintage-cream/70 border border-gray-200">
                                <p className="font-bold text-vintage-blue mb-1">iPhone / iPad (Safari)</p>
                                <p className="text-gray-700">
                                    Toque em{' '}
                                    <span className="inline-flex items-center font-semibold text-vintage-blue">
                                        <Share size={14} className="mx-1" aria-hidden="true" /> Compartilhar
                                    </span>{' '}
                                    e escolha <strong>"Adicionar à Tela de Início"</strong>.
                                </p>
                            </div>
                        </div>

                        <button
                            type="button"
                            onClick={() => setShowManualModal(false)}
                            className="mt-6 w-full btn-secondary"
                        >
                            Entendi
                        </button>
                    </div>
                </div>
            )}
        </>
    );
};

export default InstallPWAPrompt;
