import { useState, type ReactNode } from 'react';
import type { Service, Barber } from '../data/mock';
import { BookingContext } from './useBooking';

interface BookingState {
    service: Service | null;
    barber: Barber | null;
    date: Date | null;
    timeSlot: string | null;
}

interface UserState {
    isLoggedIn: boolean;
    name: string | null;
    phone: string | null;
}

export interface BookingContextType {
    booking: BookingState;
    user: UserState;
    setService: (service: Service) => void;
    setBarber: (barber: Barber) => void;
    setDate: (date: Date) => void;
    setTimeSlot: (time: string) => void;
    clearBooking: () => void;
    login: (name: string, phone: string) => void;
    logout: () => void;
}

export const BookingProvider = ({ children }: { children: ReactNode }) => {
    const [booking, setBooking] = useState<BookingState>({
        service: null,
        barber: null,
        date: null,
        timeSlot: null,
    });

    const [user, setUser] = useState<UserState>({
        isLoggedIn: false,
        name: null,
        phone: null,
    });

    const setService = (service: Service) => setBooking(prev => ({ ...prev, service }));
    const setBarber = (barber: Barber) => setBooking(prev => ({ ...prev, barber }));
    const setDate = (date: Date) => setBooking(prev => ({ ...prev, date }));
    const setTimeSlot = (time: string) => setBooking(prev => ({ ...prev, timeSlot: time }));

    const clearBooking = () => setBooking({ service: null, barber: null, date: null, timeSlot: null });

    const login = (name: string, phone: string) => setUser({ isLoggedIn: true, name, phone });
    const logout = () => setUser({ isLoggedIn: false, name: null, phone: null });

    return (
        <BookingContext.Provider value={{ booking, user, setService, setBarber, setDate, setTimeSlot, clearBooking, login, logout }}>
            {children}
        </BookingContext.Provider>
    );
};
