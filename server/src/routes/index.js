const { Router } = require('express');

const authRoutes      = require('../modules/auth/api/routes/authRoutes');
const dashboardRoutes = require('../modules/dashboard/api/routes/dashboardRoutes');
const orderRoutes     = require('../modules/orders/api/routes/orderRoutes');
const customerRoutes  = require('../modules/customers/api/routes/customerRoutes');
const reportRoutes    = require('../modules/reports/api/routes/reportRoutes');
const settingsRoutes  = require('../modules/settings/api/routes/settingsRoutes');

const router = Router();

router.use('/auth',      authRoutes);
router.use('/dashboard', dashboardRoutes);
router.use('/orders',    orderRoutes);
router.use('/customers', customerRoutes);
router.use('/reports',   reportRoutes);
router.use('/settings',  settingsRoutes);

// Health check
router.get('/health', (_req, res) =>
  res.json({ success: true, message: 'OneFund API is running.', timestamp: new Date().toISOString() })
);

module.exports = router;
