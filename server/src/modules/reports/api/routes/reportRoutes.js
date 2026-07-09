const { Router } = require('express');
const ReportsController = require('../controllers/ReportsController');
const authenticate = require('../../../../core/middleware/authenticate');
const authorize    = require('../../../../core/middleware/authorize');
const { query, param } = require('express-validator');
const validate = require('../../../../core/middleware/validate');

const router = Router();

router.use(authenticate);
router.use(authorize('reports:read'));

router.get('/dashboard',           ReportsController.dashboard);
router.get('/monthly-revenue',     [query('year').optional().isInt({ min: 2000, max: 2100 })], validate, ReportsController.monthlyRevenue);
router.get('/orders-analytics',    ReportsController.ordersAnalytics);
router.get('/customer-analytics',  ReportsController.customerAnalytics);
router.get('/export/:format',
  [
    param('format').isIn(['pdf', 'excel']).withMessage('Format must be pdf or excel'),
    query('startDate').optional().isISO8601(),
    query('endDate').optional().isISO8601(),
  ],
  validate,
  ReportsController.export
);

module.exports = router;
