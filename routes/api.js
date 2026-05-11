const express = require('express');

const router = express.Router();

const leadController =
  require('../controllers/leadController');

const trackingController =
  require('../controllers/trackingController');

/* Public Routes */

router.post(
  '/leads',
  leadController.createLead
);

router.get(
  '/tracking/:trackingId',
  trackingController.trackLead
);

/* Leads */

router.get(
  '/leads',
  leadController.getLeads
);

router.get(
  '/leads/dashboard-stats',
  leadController.getDashboardStats
);

router.get(
  '/leads/:id',
  leadController.getLeadById
);

router.put(
  '/leads/:id',
  leadController.updateLead
);

router.delete(
  '/leads/:id',
  leadController.deleteLead
);

module.exports = router;