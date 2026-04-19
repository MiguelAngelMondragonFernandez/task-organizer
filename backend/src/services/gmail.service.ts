import { google } from 'googleapis';
import { OAuth2Client } from 'google-auth-library';
import dotenv from 'dotenv';

dotenv.config();

const SCOPES = ['https://www.googleapis.com/auth/gmail.modify'];

export class GmailService {
  private oauth2Client: OAuth2Client;

  constructor() {
    this.oauth2Client = new google.auth.OAuth2(
      process.env.GMAIL_CLIENT_ID,
      process.env.GMAIL_CLIENT_SECRET,
      process.env.GMAIL_REDIRECT_URI
    );
  }

  getAuthUrl(): string {
    return this.oauth2Client.generateAuthUrl({
      access_type: 'offline',
      scope: SCOPES,
    });
  }

  async setTokens(code: string) {
    const { tokens } = await this.oauth2Client.getToken(code);
    this.oauth2Client.setCredentials(tokens);
    // In a real app, save tokens to a database
    return tokens;
  }

  async listMessagesWithLabel(label: string = '👉 Notion') {
    const gmail = google.gmail({ version: 'v1', auth: this.oauth2Client });
    const res = await gmail.users.messages.list({
      userId: 'me',
      q: `label:"${label}"`,
    });
    return res.data.messages || [];
  }

  async getMessageDetails(messageId: string) {
    const gmail = google.gmail({ version: 'v1', auth: this.oauth2Client });
    const res = await gmail.users.messages.get({
      userId: 'me',
      id: messageId,
    });
    
    const payload = res.data.payload;
    const headers = payload?.headers;
    const subject = headers?.find(h => h.name === 'Subject')?.value;
    const from = headers?.find(h => h.name === 'From')?.value;
    
    // Simple body extraction (can be improved)
    let body = '';
    if (payload?.body?.data) {
      body = Buffer.from(payload.body.data, 'base64').toString();
    } else if (payload?.parts) {
      const part = payload.parts.find(p => p.mimeType === 'text/plain');
      if (part?.body?.data) {
        body = Buffer.from(part.body.data, 'base64').toString();
      }
    }

    return {
      id: messageId,
      subject,
      from,
      body,
      link: `https://mail.google.com/mail/u/0/#inbox/${messageId}`
    };
  }

  async removeLabel(messageId: string, labelName: string = '👉 Notion') {
    const gmail = google.gmail({ version: 'v1', auth: this.oauth2Client });
    
    // First, find the label ID by name
    const labelsRes = await gmail.users.labels.list({ userId: 'me' });
    const label = labelsRes.data.labels?.find(l => l.name === labelName);
    
    if (label?.id) {
      await gmail.users.messages.modify({
        userId: 'me',
        id: messageId,
        requestBody: {
          removeLabelIds: [label.id],
        },
      });
    }
  }
}

export const gmailService = new GmailService();
