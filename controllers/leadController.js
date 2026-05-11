const Lead = require('../models/Lead');

const ActivityLog =
  require('../models/ActivityLog');

const Notification =
  require('../models/Notification');

const socketService =
  require('../utils/socketService');

const crypto =
  require('crypto');

/* Generate Tracking ID */
const generateTrackingId = () => {

  return (
    'TRK-' +
    crypto
      .randomBytes(4)
      .toString('hex')
      .toUpperCase()
  );
};

/* Create Lead */
exports.createLead =
  async (req, res) => {

    try {

      const {
        name,
        email,
        phone,
        company,
        source,
        notes,
      } = req.body;

      const trackingId =
        generateTrackingId();

      const lead =
        new Lead({

          trackingId,

          name,

          email,

          phone,

          company,

          source:
            source || 'website',

          notes,

          status: 'new',
        });

      await lead.save();

      /* Activity Log */
      await ActivityLog.create({

        action:
          'Lead Created',

        description:
          `New lead submitted from ${
            source || 'website'
          }.`,

        leadId:
          lead._id,
      });

      /* Notification */
      const notification =
        await Notification.create({

          title:
            'New Lead',

          message:
            `${name} submitted a new inquiry.`,

          type:
            'info',

          leadId:
            lead._id,
        });

      /* Socket Events */
      const io =
        socketService.getIO();

      io.emit(
        'lead_created',
        lead
      );

      io.emit(
        'notification',
        notification
      );

      res.status(201).json({

        message:
          'Lead created successfully',

        trackingId,

        lead,
      });

    } catch (error) {

      console.log(error);

      res.status(500).json({

        message:
          error.message,
      });
    }
  };

/* Get Leads */
exports.getLeads =
  async (req, res) => {

    try {

      const {
        search,
        status,
      } = req.query;

      let query = {};

      if (search) {

        query.$or = [

          {
            name: {
              $regex: search,
              $options: 'i',
            },
          },

          {
            email: {
              $regex: search,
              $options: 'i',
            },
          },

          {
            company: {
              $regex: search,
              $options: 'i',
            },
          },

          {
            trackingId: {
              $regex: search,
              $options: 'i',
            },
          },
        ];
      }

      if (
        status &&
        status !== 'all'
      ) {

        query.status =
          status;
      }

      const leads =
        await Lead.find(query)
          .sort({
            createdAt: -1,
          });

      res.status(200).json(
        leads
      );

    } catch (error) {

      res.status(500).json({
        message:
          error.message,
      });
    }
  };

/* Get Lead By ID */
exports.getLeadById =
  async (req, res) => {

    try {

      const lead =
        await Lead.findById(
          req.params.id
        );

      if (!lead) {

        return res
          .status(404)
          .json({
            message:
              'Lead not found',
          });
      }

      res.status(200).json(
        lead
      );

    } catch (error) {

      res.status(500).json({
        message:
          error.message,
      });
    }
  };

/* Update Lead */
exports.updateLead =
  async (req, res) => {

    try {

      const { id } =
        req.params;

      const updateData =
        req.body;

      const lead =
        await Lead.findById(id);

      if (!lead) {

        return res
          .status(404)
          .json({
            message:
              'Lead not found',
          });
      }

      Object.assign(
        lead,
        updateData
      );

      await lead.save();

      /* Activity Log */
      await ActivityLog.create({

        action:
          'Lead Updated',

        description:
          `Lead status updated to ${lead.status}`,

        leadId:
          lead._id,

        adminId:
          req.userId,
      });

      /* Socket Event */
      const io =
        socketService.getIO();

      io.emit(
        'lead_updated',
        lead
      );

      res.status(200).json(
        lead
      );

    } catch (error) {

      res.status(500).json({
        message:
          error.message,
      });
    }
  };

/* Delete Lead */
exports.deleteLead =
  async (req, res) => {

    try {

      const { id } =
        req.params;

      const lead =
        await Lead.findByIdAndDelete(
          id
        );

      if (!lead) {

        return res
          .status(404)
          .json({
            message:
              'Lead not found',
          });
      }

      const io =
        socketService.getIO();

      io.emit(
        'lead_deleted',
        id
      );

      res.status(200).json({

        message:
          'Lead deleted successfully',
      });

    } catch (error) {

      res.status(500).json({
        message:
          error.message,
      });
    }
  };

/* Dashboard Stats */
exports.getDashboardStats =
  async (req, res) => {

    try {

      const total =
        await Lead.countDocuments();

      const newLeads =
        await Lead.countDocuments({
          status: 'new',
        });

      const contacted =
        await Lead.countDocuments({
          status: 'contacted',
        });

      const converted =
        await Lead.countDocuments({
          status: 'converted',
        });

      const sevenDaysAgo =
        new Date();

      sevenDaysAgo.setDate(
        sevenDaysAgo.getDate() - 7
      );

      const recentLeads =
        await Lead.find({
          createdAt: {
            $gte:
              sevenDaysAgo,
          },
        });

      res.status(200).json({

        total,

        new:
          newLeads,

        contacted,

        converted,

        recentLeads,
      });

    } catch (error) {

      res.status(500).json({
        message:
          error.message,
      });
    }
  };