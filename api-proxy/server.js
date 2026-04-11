const express = require('express');
const { createProxyMiddleware } = require('http-proxy-middleware');
const cors = require('cors');

const app = express();

// Activer CORS pour que le frontend Vercel puisse se connecter
app.use(cors({
  origin: '*', // Permet à tout le monde de s'y connecter (n'oubliez pas de restreindre plus tard)
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'Bypass-Tunnel-Reminder']
}));

// Route par défaut
app.get('/', (req, res) => {
  res.send('Mini Togo API Proxy is running!');
});

// Définitions des routes vers les microservices locaux
const getTarget = (port) => `http://localhost:${port}`;

const proxyOptions = (port) => ({
  target: getTarget(port),
  changeOrigin: true,
  pathRewrite: function (path, req) { return path; },
  logLevel: 'info',
  onProxyReq: (proxyReq, req, res) => {
    // Écraser l'Origin pour duper Spring Boot (CORS)
    proxyReq.setHeader('Origin', 'http://localhost:5173');
    proxyReq.setHeader('Referer', 'http://localhost:5173');
  },
  onProxyRes: (proxyRes, req, res) => {
    // Supprimer les headers CORS renvoyés par Spring Boot
    delete proxyRes.headers['access-control-allow-origin'];
    delete proxyRes.headers['access-control-allow-credentials'];
    delete proxyRes.headers['access-control-allow-methods'];
    delete proxyRes.headers['access-control-allow-headers'];
    // Forcer l'autorisation pour Vercel (en plus du middleware cors)
    proxyRes.headers['Access-Control-Allow-Origin'] = '*';
  }
});

// Middleware des services
app.use('/api/auth', createProxyMiddleware(proxyOptions(8081)));
app.use('/api/trajets', createProxyMiddleware(proxyOptions(8082)));
app.use('/api/availability', createProxyMiddleware(proxyOptions(8083)));
app.use('/api/pricing', createProxyMiddleware(proxyOptions(8084)));
app.use('/api/orders', createProxyMiddleware(proxyOptions(8085)));
app.use('/api/invoices', createProxyMiddleware(proxyOptions(8086)));
app.use('/api/profiles', createProxyMiddleware(proxyOptions(8087)));
app.use('/api/reviews', createProxyMiddleware(proxyOptions(8088)));
app.use('/api/support', createProxyMiddleware(proxyOptions(8089)));
app.use('/api/analytics', createProxyMiddleware(proxyOptions(8090)));
app.use('/api/notifications', createProxyMiddleware(proxyOptions(8091)));

const PORT = 8080;
app.listen(PORT, '0.0.0.0', () => {
    console.log(`✅ API Proxy unifié démarré sur http://localhost:${PORT}`);
    console.log(`Toutes les requêtes Vercel passeront par ici et seront dispatchées vers les microservices.`);
});
