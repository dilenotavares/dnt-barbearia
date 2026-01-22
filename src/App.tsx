import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Login from './pages/Login';
import { BookingProvider } from './context/BookingContext';

import Booking from './pages/Booking';
import Services from './pages/Services';
import Payment from './pages/Payment';
import Confirmation from './pages/Confirmation';

function App() {
  return (
    <BookingProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="login" element={<Login />} />
            <Route path="agendar" element={<Booking />} />
            <Route path="servicos" element={<Services />} />
            <Route path="pagamento" element={<Payment />} />
            <Route path="confirmacao" element={<Confirmation />} />
          </Route>
        </Routes>
      </Router>
    </BookingProvider>
  );
}

export default App;
