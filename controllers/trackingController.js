const Lead =
  require('../models/Lead');

exports.trackLead =
  async (req, res) => {

    try {

      const input =
        req.params.trackingId
          .trim();

      let query = {};

      /* Email Search */
      if (
        input.includes('@')
      ) {

        query.email = input;

      } else {

        /* Tracking ID Search */
        query.trackingId = input;
      }

      const lead =
        await Lead.findOne(query);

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

      console.log(error);

      res.status(500).json({

        message:
          error.message,
      });
    }
  };