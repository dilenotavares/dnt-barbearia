export interface Barber {
    id: number;
    name: string;
    specialty: string;
    image: string;
}

export interface Service {
    id: number;
    name: string;
    price: number;
    duration: number; // em minutos
    description: string;
    category: 'hair' | 'beard' | 'face' | 'combo';
}

export interface Product {
    id: number;
    name: string;
    price: number;
    image: string;
    description: string;
}

export const BARBERS: Barber[] = [
    { id: 1, name: 'Carlos "O Mestre"', specialty: 'Cortes Clássicos', image: 'https://images.unsplash.com/photo-1580518337843-f959e992563b?auto=format&fit=crop&q=80&w=400' },
    { id: 2, name: 'André "Navalha"', specialty: 'Barba & Design', image: 'https://images.unsplash.com/photo-1618077360395-f3068be8e001?auto=format&fit=crop&q=80&w=400' },
    { id: 3, name: 'Felipe "Fade"', specialty: 'Degradê & Moderno', image: 'https://images.unsplash.com/photo-1605497788044-5a32c7078486?auto=format&fit=crop&q=80&w=400' },
    { id: 4, name: 'Roberto "Tesoura"', specialty: 'Acabamentos', image: 'https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&q=80&w=400' },
    { id: 5, name: 'Dileno "Style"', specialty: 'Coloração & Tratamentos', image: './public/dileno.png?auto=format&fit=crop&q=80&w=400'},
];

export const SERVICES: Service[] = [
    { id: 1, name: 'Corte Clássico', price: 50, duration: 30, description: 'Tesoura e máquina, acabamento tradicional.', category: 'hair' },
    { id: 2, name: 'Corte Moderno (Fade)', price: 50, duration: 45, description: 'Degradê perfeito, estilo urbano.', category: 'hair' },
    { id: 3, name: 'Barba Completa', price: 50, duration: 30, description: 'Barbear tradicional com toalha quente e massagem.', category: 'beard' },
    { id: 4, name: 'Design de Barba', price: 50, duration: 30, description: 'Contornos definidos e alinhamento.', category: 'beard' },
    { id: 5, name: 'Acabamento (Pezinho)', price: 25, duration: 15, description: 'Pescoço, bochechas e sobrancelhas.', category: 'face' },
    { id: 6, name: 'Camuflagem de Brancos', price: 50, duration: 30, description: 'Coloração natural para barba ou cabelo.', category: 'combo' },
    { id: 7, name: 'Tratamento Facial', price: 50, duration: 30, description: 'Limpeza, esfoliação e remoção de cravos.', category: 'face' },
    { id: 8, name: 'Combo (Cabelo + Barba)', price: 90, duration: 60, description: 'Serviço completo com desconto.', category: 'combo' },
];

export const PRODUCTS: Product[] = [
    { id: 1, name: 'Pomada Modeladora', price: 45.00, image: './public/pomada-modeladora.png', description: 'Alta fixação e brilho moderado.' },
    { id: 2, name: 'Óleo Para Barba', price: 35.00, image: './public//oleoparabarba.jpg', description: 'Hidrata e macia os fios.' }, // Using placeholder images
    { id: 3, name: 'Loção Pós-Barba', price: 30.00, image: './public/locaoposbarba.jpg', description: 'Refrescante e cicatrizante.' },
];
