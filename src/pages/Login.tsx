import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useBooking } from '../context/useBooking';
import { User, Lock, Phone, Eye, EyeOff, AlertCircle, CheckCircle2 } from 'lucide-react';

const formatPhone = (value: string) => {
    const digits = value.replace(/\D/g, '').slice(0, 11);
    if (digits.length <= 2) return digits;
    if (digits.length <= 7) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
};

const Login = () => {
    const [isLogin, setIsLogin] = useState(true);
    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [infoMessage, setInfoMessage] = useState<string | null>(null);

    const navigate = useNavigate();
    const { login, user, logout } = useBooking();

    const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setPhone(formatPhone(e.target.value));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);
        setInfoMessage(null);

        const phoneDigits = phone.replace(/\D/g, '');
        if (phoneDigits.length < 10) {
            setError('Informe um número de telefone válido com DDD (mínimo 10 dígitos).');
            return;
        }

        if (password.length < 6) {
            setError('A senha deve ter pelo menos 6 caracteres.');
            return;
        }

        if (!isLogin) {
            if (name.trim().length < 3) {
                setError('Informe seu nome completo (mínimo 3 caracteres).');
                return;
            }
            if (password !== confirmPassword) {
                setError('As senhas não coincidem. Verifique e tente novamente.');
                return;
            }
            login(name.trim(), phone);
            navigate('/');
            return;
        }

        // Modo Login: usa nome salvo caso exista ou identificação pelo telefone
        const displayName = name.trim() || `Cliente ${phone.slice(-4)}`;
        login(displayName, phone);
        navigate('/');
    };

    const handleForgotPassword = () => {
        setError(null);
        setInfoMessage('Para redefinir sua senha, entre em contato pelo WhatsApp informando seu telefone cadastrado.');
    };

    if (user.isLoggedIn) {
        return (
            <div className="min-h-[calc(100dvh-140px)] bg-vintage-cream flex items-center justify-center p-4">
                <div className="bg-white p-6 sm:p-8 rounded-xl shadow-2xl w-full max-w-md border-t-4 border-vintage-blue text-center">
                    <div className="w-16 h-16 bg-vintage-blue text-white rounded-full flex items-center justify-center mx-auto mb-4">
                        <User size={32} aria-hidden="true" />
                    </div>
                    <h1 className="text-2xl font-serif text-vintage-blue mb-2">Minha Conta</h1>
                    <p className="text-gray-700 font-semibold">{user.name}</p>
                    <p className="text-gray-600 text-sm mb-6">{user.phone}</p>
                    <div className="space-y-3">
                        <button
                            type="button"
                            onClick={() => navigate('/agendar')}
                            className="w-full btn-primary"
                        >
                            Novo Agendamento
                        </button>
                        <button
                            type="button"
                            onClick={logout}
                            className="w-full py-3 min-h-[44px] rounded-lg border-2 border-vintage-blue text-vintage-blue font-bold hover:bg-vintage-blue hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vintage-blue"
                        >
                            Sair da Conta
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-[calc(100dvh-140px)] bg-vintage-cream flex items-center justify-center p-4">
            <div className="bg-white p-6 sm:p-8 rounded-xl shadow-2xl w-full max-w-md border-t-4 border-vintage-red">
                <h1 className="text-2xl sm:text-3xl font-serif text-center text-vintage-blue mb-2">
                    {isLogin ? 'Bem-vindo de volta' : 'Crie sua conta'}
                </h1>
                <p className="text-center text-sm text-gray-600 mb-6">
                    {isLogin
                        ? 'Acesse com seu telefone e senha para gerenciar seus horários.'
                        : 'Cadastre-se rapidamente para agendar seu próximo corte.'}
                </p>

                {error && (
                    <div
                        role="alert"
                        className="mb-4 p-3 rounded-lg bg-red-50 border border-red-300 text-red-800 text-sm flex items-start gap-2"
                    >
                        <AlertCircle size={18} className="shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{error}</span>
                    </div>
                )}

                {infoMessage && (
                    <div
                        role="status"
                        aria-live="polite"
                        className="mb-4 p-3 rounded-lg bg-blue-50 border border-blue-300 text-vintage-blue text-sm flex items-start gap-2"
                    >
                        <CheckCircle2 size={18} className="shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{infoMessage}</span>
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                    {!isLogin && (
                        <div>
                            <label htmlFor="auth-name" className="block text-sm font-semibold text-gray-800 mb-1">
                                Nome Completo
                            </label>
                            <div className="relative">
                                <User className="absolute left-3 top-3.5 text-gray-500" size={20} aria-hidden="true" />
                                <input
                                    id="auth-name"
                                    type="text"
                                    autoComplete="name"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    className="w-full min-h-[44px] pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-vintage-red focus:border-transparent outline-none text-gray-900"
                                    placeholder="Seu nome completo"
                                    required
                                />
                            </div>
                        </div>
                    )}

                    <div>
                        <label htmlFor="auth-phone" className="block text-sm font-semibold text-gray-800 mb-1">
                            Telefone (WhatsApp)
                        </label>
                        <div className="relative">
                            <Phone className="absolute left-3 top-3.5 text-gray-500" size={20} aria-hidden="true" />
                            <input
                                id="auth-phone"
                                type="tel"
                                inputMode="tel"
                                autoComplete="tel"
                                value={phone}
                                onChange={handlePhoneChange}
                                className="w-full min-h-[44px] pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-vintage-red focus:border-transparent outline-none text-gray-900"
                                placeholder="(91) 99999-9999"
                                required
                            />
                        </div>
                    </div>

                    <div>
                        <div className="flex items-center justify-between mb-1">
                            <label htmlFor="auth-password" className="block text-sm font-semibold text-gray-800">
                                Senha
                            </label>
                            {isLogin && (
                                <button
                                    type="button"
                                    onClick={handleForgotPassword}
                                    className="text-xs font-semibold text-vintage-blue hover:underline py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vintage-blue rounded"
                                >
                                    Esqueci minha senha
                                </button>
                            )}
                        </div>
                        <div className="relative">
                            <Lock className="absolute left-3 top-3.5 text-gray-500" size={20} aria-hidden="true" />
                            <input
                                id="auth-password"
                                type={showPassword ? 'text' : 'password'}
                                autoComplete={isLogin ? 'current-password' : 'new-password'}
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full min-h-[44px] pl-10 pr-12 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-vintage-red focus:border-transparent outline-none text-gray-900"
                                placeholder="Mínimo 6 caracteres"
                                minLength={6}
                                required
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword((prev) => !prev)}
                                aria-label={showPassword ? 'Ocultar senha' : 'Mostrar senha'}
                                aria-pressed={showPassword}
                                className="absolute right-2 top-1.5 p-2 min-w-[40px] min-h-[40px] text-gray-600 hover:text-vintage-blue rounded-md inline-flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vintage-blue"
                            >
                                {showPassword ? <EyeOff size={20} aria-hidden="true" /> : <Eye size={20} aria-hidden="true" />}
                            </button>
                        </div>
                    </div>

                    {!isLogin && (
                        <div>
                            <label htmlFor="auth-confirm-password" className="block text-sm font-semibold text-gray-800 mb-1">
                                Confirmar Senha
                            </label>
                            <div className="relative">
                                <Lock className="absolute left-3 top-3.5 text-gray-500" size={20} aria-hidden="true" />
                                <input
                                    id="auth-confirm-password"
                                    type={showPassword ? 'text' : 'password'}
                                    autoComplete="new-password"
                                    value={confirmPassword}
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                    className="w-full min-h-[44px] pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-vintage-red focus:border-transparent outline-none text-gray-900"
                                    placeholder="Repita sua senha"
                                    minLength={6}
                                    required
                                />
                            </div>
                        </div>
                    )}

                    <button
                        type="submit"
                        className="w-full min-h-[48px] bg-vintage-blue text-white font-bold py-3 rounded-lg hover:bg-blue-900 transition-colors shadow-lg uppercase tracking-wide focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-vintage-blue"
                    >
                        {isLogin ? 'Entrar' : 'Cadastrar'}
                    </button>
                </form>

                <div className="mt-6 text-center">
                    <button
                        type="button"
                        onClick={() => {
                            setIsLogin(!isLogin);
                            setError(null);
                            setInfoMessage(null);
                        }}
                        className="text-vintage-red hover:underline font-semibold py-2 px-3 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vintage-red rounded"
                    >
                        {isLogin ? 'Não tem conta? Cadastre-se' : 'Já tem conta? Entre'}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Login;
