import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Introduction from './components/Introduction';
import MainServices from './components/MainServices';
import RestaurantPreview from './components/RestaurantPreview';
import BanquetPreview from './components/BanquetPreview';
import GalleryPreview from './components/GalleryPreview';
import Testimonials from './components/Testimonials';
import LocationContact from './components/LocationContact';
import Footer from './components/Footer';

import RoomsPage from './pages/RoomsPage';
import RoomDetailsPage from './pages/RoomDetailsPage';
import BookingPage from './pages/BookingPage';

import RestaurantPage from './pages/RestaurantPage';
import MenuPage from './pages/MenuPage';
import ReservationPage from './pages/ReservationPage';

import BanquetPage from './pages/BanquetPage';
import AdminDashboard from './pages/AdminDashboard';

import SearchModal from './components/SearchModal';
import BookingModal from './components/BookingModal';
import ImageLightboxModal from './components/ImageLightboxModal';

// Scroll to top helper on route change
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

// Main Homepage View
function HomePage({ onOpenBooking, onOpenLightbox }) {
  return (
    <>
      <Hero onOpenBooking={onOpenBooking} />
      <Introduction />
      <MainServices onOpenBooking={onOpenBooking} />
      <RestaurantPreview onOpenBooking={onOpenBooking} />
      <BanquetPreview onOpenBooking={onOpenBooking} />
      <GalleryPreview onOpenLightbox={onOpenLightbox} />
      <Testimonials />
      <LocationContact />
    </>
  );
}

export default function App() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingType, setBookingType] = useState('room');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);

  const handleOpenBooking = (type = 'room') => {
    setBookingType(type);
    setBookingOpen(true);
  };

  const handleOpenLightbox = (image) => {
    setSelectedImage(image);
    setLightboxOpen(true);
  };

  return (
    <BrowserRouter>
      <ScrollToTop />
      <div style={{ backgroundColor: '#0a0b0d', color: '#ffffff', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        {/* Universal Navbar */}
        <Navbar
          onOpenSearch={() => setSearchOpen(true)}
          onOpenBooking={handleOpenBooking}
        />

        {/* Route Views */}
        <main style={{ flex: 1 }}>
          <Routes>
            <Route
              path="/"
              element={
                <HomePage
                  onOpenBooking={handleOpenBooking}
                  onOpenLightbox={handleOpenLightbox}
                />
              }
            />
            {/* Rooms Routes */}
            <Route path="/rooms" element={<RoomsPage />} />
            <Route path="/rooms/:id" element={<RoomDetailsPage />} />
            <Route path="/booking" element={<BookingPage />} />

            {/* Restaurant Routes */}
            <Route path="/restaurant" element={<RestaurantPage />} />
            <Route path="/restaurant/menu" element={<MenuPage />} />
            <Route path="/restaurant/reservation" element={<ReservationPage />} />

            {/* Banquet Route */}
            <Route path="/banquet" element={<BanquetPage />} />

            {/* Admin Dashboard Route */}
            <Route path="/admin" element={<AdminDashboard />} />
          </Routes>
        </main>

        {/* Universal Footer */}
        <Footer />

        {/* Global Modals */}
        <SearchModal
          isOpen={searchOpen}
          onClose={() => setSearchOpen(false)}
        />

        <BookingModal
          isOpen={bookingOpen}
          onClose={() => setBookingOpen(false)}
          initialType={bookingType}
        />

        <ImageLightboxModal
          isOpen={lightboxOpen}
          onClose={() => setLightboxOpen(false)}
          image={selectedImage}
        />
      </div>
    </BrowserRouter>
  );
}
