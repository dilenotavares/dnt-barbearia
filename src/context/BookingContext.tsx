import { useState, useEffect, type ReactNode } from 'react';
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

const BOOKING_STORAGE_KEY = 'dnt_barbearia_booking_v1';
const USER_STORAGE_KEY = 'dnt_barbearia_user_v1';

const loadInitialBooking = (): BookingState => {
    try {
        const raw = localStorage.getItem(BOOKING_STORAGE_KEY);
        if (!raw) return { service: null, barber: null, date: null, timeSlot: null };
        const parsed = JSON.parse(raw);
        return {
            service: parsed.service ?? null,
            barber: parsed.barber ?? null,
            date: parsed.date ? new Date(parsed.date) : null,
            timeSlot: parsed.timeSlot ?? null,
        };
    } catch {
        return { service: null, barber: null, date: null, timeSlot: null };
    }
};

const loadInitialUser = (): UserState => {
    try {
        const raw = localStorage.getItem(USER_STORAGE_KEY);
        if (!raw) return { isLoggedIn: false, name: null, phone: null };
        const parsed = JSON.parse(raw);
        return {
            isLoggedIn: Boolean(parsed.isLoggedIn),
            name: parsed.name ?? null,
            phone: parsed.phone ?? null,
        };
    } catch {
        return { isLoggedIn: false, name: null, phone: null };
    }
};

export const BookingProvider = ({ children }: { children: ReactNode }) => {
    const [booking, setBooking] = useState<BookingState>(loadInitialBooking);
    const [user, setUser] = useState<UserState>(loadInitialUser);

    useEffect(() => {
        try {
            localStorage.setItem(
                BOOKING_STORAGE_KEY,
                JSON.stringify({
                    ...booking,
                    date: booking.date ? booking.date.toISOString() : null,
                })
            );
        } catch {
            // Ignora erro de quota ou modo privado restrito
        }
    }, [booking]);

    useEffect(() => {
        try {
            localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user));
        } catch {
            // Ignora erro de quota ou modo privado restrito
        }
    }, [user]);

    const setService = (service: Service) => setBooking((prev) => ({ ...prev, service }));
    const setBarber = (barber: Barber) => setBooking((prev) => ({ ...prev, barber }));
    const setDate = (date: Date) => setBooking((prev) => ({ ...prev, date }));
    const setTimeSlot = (time: string) => setBooking((prev) => ({ ...prev, timeSlot: time }));

    const clearBooking = () => setBooking({ service: null, barber: null, date: null, timeSlot: null });

    const login = (name: string, phone: string) => setUser({ isLoggedIn: true, name, phone });
    const logout = () => setUser({ isLoggedIn: false, name: null, phone: null });

    return (
        <BookingContext.Provider
            value={{ booking, user, setService, setBarber, setDate, setTimeSlot, clearBooking, login, logout }}
        >
            {children}
        </BookingContext.Provider>
    );
};
