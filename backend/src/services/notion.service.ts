import { Client } from '@notionhq/client';
import dotenv from 'dotenv';

dotenv.config();

export class NotionService {
  private notion: Client;

  constructor() {
    this.notion = new Client({
      auth: process.env.NOTION_API_KEY,
    });
  }

  async createPage(data: { subject: string; from: string; body: string; link: string }) {
    const databaseId = process.env.NOTION_DATABASE_ID;
    if (!databaseId) throw new Error('NOTION_DATABASE_ID is not defined');

    const response = await this.notion.pages.create({
      parent: { database_id: databaseId },
      properties: {
        Name: {
          title: [
            {
              text: {
                content: data.subject || 'New Task from Gmail',
              },
            },
          ],
        },
        From: {
          rich_text: [
            {
              text: {
                content: data.from || 'Unknown',
              },
            },
          ],
        },
        Link: {
          url: data.link,
        },
      },
      children: [
        {
          object: 'block',
          type: 'paragraph',
          paragraph: {
            rich_text: [
              {
                type: 'text',
                text: {
                  content: data.body.substring(0, 2000), // Notion has character limits
                },
              },
            ],
          },
        },
      ],
    });
    return response;
  }
}

export const notionService = new NotionService();
