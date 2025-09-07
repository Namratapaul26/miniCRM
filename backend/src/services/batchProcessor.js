const Campaign = require('../models/Campaign');
const CommunicationLog = require('../models/CommunicationLog');

// Batch size for processing delivery receipts
const BATCH_SIZE = 50;
// Time window for batching (in milliseconds)
const BATCH_WINDOW = 5000;

// Store pending batches
const pendingBatches = new Map();

// Start the batch processor
const start = () => {
  console.log('Batch processor started');
  // Initialize any necessary resources or start any required processes
  return true;
};

// Process a batch of delivery receipts
const processBatch = async (campaignId, batch) => {
  try {
    console.log(`Processing batch for campaign ${campaignId} with ${batch.length} receipts`);
    
    // Update communication logs
    const updates = batch.map(({ customerId, status, channels }) => ({
      updateOne: {
        filter: { campaign: campaignId, customer: customerId },
        update: {
          $set: {
            status,
            deliveredAt: status === 'delivered' ? new Date() : undefined,
            channels
          }
        }
      }
    }));

    await CommunicationLog.bulkWrite(updates);

    // Update campaign stats
    const campaign = await Campaign.findById(campaignId);
    if (campaign) {
      const deliveredCount = batch.filter(item => item.status === 'delivered').length;
      campaign.stats.delivered += deliveredCount;
      await campaign.save();
    }

    console.log(`Successfully processed batch for campaign ${campaignId}`);
  } catch (error) {
    console.error(`Error processing batch for campaign ${campaignId}:`, error);
    throw error;
  }
};

// Add a delivery receipt to the batch
const addToBatch = async (campaignId, customerId, status, channels = {}) => {
  try {
    // Initialize batch if it doesn't exist
    if (!pendingBatches.has(campaignId)) {
      pendingBatches.set(campaignId, []);
      
      // Set up batch processing timer
      setTimeout(async () => {
        const batch = pendingBatches.get(campaignId);
        if (batch && batch.length > 0) {
          pendingBatches.delete(campaignId);
          await processBatch(campaignId, batch);
        }
      }, BATCH_WINDOW);
    }

    // Add receipt to batch
    const batch = pendingBatches.get(campaignId);
    batch.push({ customerId, status, channels });

    // Process batch if it reaches the size limit
    if (batch.length >= BATCH_SIZE) {
      pendingBatches.delete(campaignId);
      await processBatch(campaignId, batch);
    }
  } catch (error) {
    console.error('Error adding to batch:', error);
    throw error;
  }
};

module.exports = {
  addToBatch,
  processBatch,
  start
}; 