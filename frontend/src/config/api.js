import axios from 'axios';

// Configuration API centralisée
const API_GATEWAY = 'http://localhost:8070/api/gateway';
const API_AVAILABILITY = 'http://localhost:8083/api/availability';
const API_PRICING = 'http://localhost:8084/api/pricing';
const API_ORDERS = 'http://localhost:8085/api/orders';
const API_INVOICES = 'http://localhost:8086/api/invoices';
const API_PROFILES = 'http://localhost:8087/api/profiles';
const API_REVIEWS = 'http://localhost:8088/api/reviews';
const API_SUPPORT = 'http://localhost:8089/api/support';
const API_ANALYTICS = 'http://localhost:8090/api/analytics';
const API_NOTIFICATIONS = 'http://localhost:8091/api/notifications';
const API_AUTH = 'http://localhost:8081/api/auth';
const API_TRAJETS = 'http://localhost:8082/api/trajets';

// Instance axios personnalisée
const apiClient = axios.create({
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Ajouter le token d'authentification à chaque requête
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('authToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Services d'authentification
export const authService = {
  login: (email, motDePasse) => apiClient.post(`${API_AUTH}/login`, { email, motDePasse }),
  register: (email, motDePasse, nom) => apiClient.post(`${API_AUTH}/register`, { email, motDePasse, nom }),
  logout: () => localStorage.removeItem('authToken'),
};

// Services de réservation
export const reservationService = {
  getTrajets: () => apiClient.get(`${API_TRAJETS}`),
  searchTrajets: (villeDepart, villeArrivee, date) => 
    apiClient.get(`${API_TRAJETS}?depart=${villeDepart}&arrivee=${villeArrivee}&date=${date}`),
};

// Services de disponibilité
export const availabilityService = {
  getAvailability: (trajetId) => apiClient.get(`${API_AVAILABILITY}/${trajetId}`),
  reserveSeats: (trajetId, seats) => apiClient.post(`${API_AVAILABILITY}/reserve`, { trajetId, seats }),
};

// Services de tarification
export const pricingService = {
  calculatePrice: (trajetId, departureDate, travelClass, basePrice, promotionCode) =>
    apiClient.post(`${API_PRICING}/calculate`, {
      trajetId,
      departureDate,
      travelClass,
      basePrice,
      promotionCode,
    }),
};

// Services de commandes
export const orderService = {
  createOrder: (userId, trajetId, seats, totalPrice) =>
    apiClient.post(`${API_ORDERS}`, { userId, trajetId, seats, totalPrice }),
  getOrdersByUser: (userId) => apiClient.get(`${API_ORDERS}/user/${userId}`),
  updateOrderStatus: (orderId, status) =>
    apiClient.put(`${API_ORDERS}/${orderId}/status/${status}`),
};

// Services de facturation
export const facturationService = {
  createInvoice: (orderId, userId, amount) =>
    apiClient.post(`${API_INVOICES}`, { orderId, userId, amount }),
  getInvoicesByUser: (userId) => apiClient.get(`${API_INVOICES}/user/${userId}`),
};

// Services de profil utilisateur
export const profileService = {
  saveProfile: (userId, fullName, email, phone, preferredClass, favoriteItineraries, paymentMethod) =>
    apiClient.post(`${API_PROFILES}`, {
      userId,
      fullName,
      email,
      phone,
      preferredClass,
      favoriteItineraries,
      paymentMethod,
    }),
  getProfile: (userId) => apiClient.get(`${API_PROFILES}/user/${userId}`),
};

// Services d'avis
export const reviewService = {
  createReview: (trajetId, userId, rating, comment) =>
    apiClient.post(`${API_REVIEWS}`, { trajetId, userId, rating, comment }),
  getReviewsByTrajet: (trajetId) => apiClient.get(`${API_REVIEWS}/trajet/${trajetId}`),
};

// Services de support
export const supportService = {
  createTicket: (userId, subject, description) =>
    apiClient.post(`${API_SUPPORT}/tickets`, { userId, subject, description }),
  listTickets: () => apiClient.get(`${API_SUPPORT}/tickets`),
  updateTicket: (ticketId, response, status) =>
    apiClient.put(`${API_SUPPORT}/tickets/${ticketId}`, { response, status }),
};

// Services d'analytics
export const analyticsService = {
  logEvent: (eventType, userId, trajetId, details) =>
    apiClient.post(`${API_ANALYTICS}/events`, { eventType, userId, trajetId, details }),
  getTopTrajets: () => apiClient.get(`${API_ANALYTICS}/top-trajets`),
};

// Services de notifications
export const notificationService = {
  sendEmail: (to, subject, body) =>
    apiClient.post(`${API_NOTIFICATIONS}/email`, { to, subject, body }),
  sendSms: (phoneNumber, message) =>
    apiClient.post(`${API_NOTIFICATIONS}/sms`, { phoneNumber, message }),
};

export default apiClient;
