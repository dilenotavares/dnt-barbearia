import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useBooking } from '../context/useBooking';
import { User, Lock, Phone } from 'lucide-react';

const Login = () => {
    const [isLogin, setIsLogin] = useState(true);
    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');
    const navigate = useNavigate();
    const { login } = useBooking();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (name && phone) {
            login(name, phone);
            navigate('/');
        }
    };

    return (
        <div className="min-h-screen bg-vintage-cream flex items-center justify-center p-4">
            <div className="bg-white p-8 rounded-lg shadow-2xl w-full max-w-md border-t-4 border-vintage-red">
                <h2 className="text-3xl font-serif text-center text-vintage-blue mb-6">
                    {isLogin ? 'Bem-vindo de volta' : 'Crie sua conta'}
                </h2>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Nome Completo</label>
                        <div className="relative">
                            <User className="absolute left-3 top-3 text-gray-400" size={20} />
                            <input
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-vintage-red focus:border-transparent outline-none"
                                placeholder="Seu nome"
                                required
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Telefone / Senha</label>
                        <div className="relative">
                            {isLogin ? (
                                <Lock className="absolute left-3 top-3 text-gray-400" size={20} />
                            ) : (
                                <Phone className="absolute left-3 top-3 text-gray-400" size={20} />
                            )}
                            <input
                                type={isLogin ? "password" : "tel"}
                                value={phone}
                                onChange={(e) => setPhone(e.target.value)}
                                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-vintage-red focus:border-transparent outline-none"
                                placeholder={isLogin ? "Sua senha" : "(11) 99999-9999"}
                                required
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-vintage-blue text-white font-bold py-3 rounded-lg hover:bg-blue-900 transition-colors shadow-lg uppercase tracking-wide"
                    >
                        {isLogin ? 'Entrar' : 'Cadastrar'}
                    </button>
                </form>

                <div className="mt-6 text-center">
                    <button
                        onClick={() => setIsLogin(!isLogin)}
                        className="text-vintage-red hover:underline font-medium"
                    >
                        {isLogin ? 'Não tem conta? Cadastre-se' : 'Já tem conta? Entre'}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Login;
