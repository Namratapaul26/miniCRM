const cron = require('node-cron');
const Campaign = require('../models/Campaign');
const { sendCampaignNotification, processCampaignDelivery } = require('./campaignService');

// Function to check and update scheduled campaigns
async function checkScheduledCampaigns() {
  try {
    const now = new Date();
    const campaigns = await Campaign.find({ status: 'scheduled', scheduleTime: { $lte: now } });
    
    for (const campaign of campaigns) {
      try {
        // Update campaign status to running
        campaign.status = 'running';
        await campaign.save();
        
        console.log(`Campaign ${campaign._id} started running at scheduled time: ${campaign.scheduleTime}`);
        
        // Send notification using existing campaign notification function
        await sendCampaignNotification(campaign, 'activated');

        // Start processing messages
        await processCampaignDelivery(campaign._id);
        
        console.log(`Started message delivery for campaign ${campaign._id}`);
      } catch (error) {
        console.error(`Error processing campaign ${campaign._id}:`, error);
      }
    }
  } catch (error) {
    console.error('Error checking scheduled campaigns:', error);
  }
}

// Schedule the check to run every minute
cron.schedule('* * * * *', checkScheduledCampaigns);

// Initial check when service starts
checkScheduledCampaigns();

module.exports = {
  checkScheduledCampaigns
}; 