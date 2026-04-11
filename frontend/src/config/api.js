import axios from 'axios';

// Définition de l'URL de base dynamique
// En local, on utilise le Proxy sur 8080. En ligne, on utilise le tunnel.
const BASE_URL = window.location.hostname === 'localhost' 
    ? 'http://localhost:8080' 
    : 'https://ec71448475e066.lhr.life';

// Configuration API centralisée (via Proxy)
const API_GATEWAY = `${BASE_URL}/api/gateway`;
const API_AVAILABILITY = `${BASE_URL}/api/availability`;
const API_PRICING = `${BASE_URL}/api/pricing`;
const API_ORDERS = `${BASE_URL}/api/orders`;
const API_INVOICES = `${BASE_URL}/api/invoices`;
const API_PROFILES = `${BASE_URL}/api/profiles`;
const API_REVIEWS = `${BASE_URL}/api/reviews`;
const API_SUPPORT = `${BASE_URL}/api/support`;
const API_ANALYTICS = `${BASE_URL}/api/analytics`;
const API_NOTIFICATIONS = `${BASE_URL}/api/notifications`;
const API_AUTH = `${BASE_URL}/api/auth`;
const API_TRAJETS = `${BASE_URL}/api/trajets`;

// Instance axios personnalisée
const apiClient = axios.create({
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
    'Bypass-Tunnel-Reminder': 'true', // Requis pour contourner l'avertissement de localtunnel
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
  register: (email, motDePasse, nom, telephone) => apiClient.post(`${API_AUTH}/register`, { email, motDePasse, nom, telephone }),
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
