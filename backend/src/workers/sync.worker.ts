import cron from 'node-cron';
import { gmailService } from '../services/gmail.service';
import { notionService } from '../services/notion.service';

// Run every 5 minutes
cron.schedule('*/5 * * * *', async () => {
  console.log('Running Gmail to Notion Sync Worker...', new Date().toISOString());
  
  try {
    const messages = await gmailService.listMessagesWithLabel('👉 Notion');
    
    if (messages.length === 0) {
      console.log('No new messages found with label "👉 Notion".');
      return;
    }

    console.log(`Found ${messages.length} messages to process.`);

    for (const msg of messages) {
      if (!msg.id) continue;

      try {
        const details = await gmailService.getMessageDetails(msg.id);
        console.log(`Processing message: ${details.subject}`);

        await notionService.createPage(details);
        console.log(`Successfully created Notion page for: ${details.subject}`);

        await gmailService.removeLabel(msg.id, '👉 Notion');
        console.log(`Removed label from message: ${msg.id}`);
      } catch (error) {
        console.error(`Error processing message ${msg.id}:`, error);
      }
    }
  } catch (error) {
    console.error('Error in Sync Worker:', error);
  }
});

console.log('Sync Worker initialized (Every 5 minutes)');
