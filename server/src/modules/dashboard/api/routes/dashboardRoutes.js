const { Router } = require('express');
const DashboardController = require('../controllers/DashboardController');
const authenticate = require('../../../../core/middleware/authenticate');
const authorize    = require('../../../../core/middleware/authorize');

const router = Router();

router.use(authenticate);
router.get('/', authorize('reports:read'), DashboardController.index);

module.exports = router;
