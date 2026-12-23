/* 
  ==========================================================================
  HOTEL GOLDEN IN — BOOKING SERVICE (BACKEND-READY MOCK API)
  ==========================================================================
*/

/**
 * Calculates total night difference between check-in and check-out strings (YYYY-MM-DD)
 */
export function calculateNights(checkInDateStr, checkOutDateStr) {
  if (!checkInDateStr || !checkOutDateStr) return 1;
  const start = new Date(checkInDateStr);
  const end = new Date(checkOutDateStr);
  const diffTime = end.getTime() - start.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays > 0 ? diffDays : 1;
}

/**
 * Calculates complete pricing breakdown
 */
export function calculatePricingBreakdown(roomPricePerNight, nights, numberOfRooms = 1) {
  const roomSubtotal = roomPricePerNight * nights * numberOfRooms;
  const taxesAndFees = Math.round(roomSubtotal * 0.12); // 12% local occupancy tax & luxury service fee
  const totalAmount = roomSubtotal + taxesAndFees;

  return {
    pricePerNight: roomPricePerNight,
    nights,
    numberOfRooms,
    roomSubtotal,
    taxesAndFees,
    totalAmount,
  };
}

/**
 * Form validation helper
 */
export function validateBookingForm(formData) {
  const errors = {};

  if (!formData.checkIn) {
    errors.checkIn = 'Check-in date is required.';
  }

  if (!formData.checkOut) {
    errors.checkOut = 'Check-out date is required.';
  } else if (formData.checkIn && new Date(formData.checkOut) <= new Date(formData.checkIn)) {
    errors.checkOut = 'Check-out date must be after check-in date.';
  }

  if (!formData.guestName || formData.guestName.trim().length < 2) {
    errors.guestName = 'Please enter your full name.';
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!formData.email || !emailRegex.test(formData.email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!formData.phone || formData.phone.trim().length < 6) {
    errors.phone = 'Please enter a valid phone number.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

/**
 * Submits hotel booking (simulates database/API request)
 */
export async function submitHotelBooking(bookingPayload) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      // Simulate 98% success rate
      const isSuccess = true;
      if (isSuccess) {
        const referenceId = 'HGI-' + Math.floor(100000 + Math.random() * 900000);
        resolve({
          success: true,
          bookingReference: referenceId,
          timestamp: new Date().toISOString(),
          details: bookingPayload,
        });
      } else {
        reject(new Error('Unable to process booking reservation at this time. Please try again.'));
      }
    }, 1200); // 1.2s delay for realistic loading state
  });
}
