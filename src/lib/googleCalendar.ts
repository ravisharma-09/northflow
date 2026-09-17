import { google, calendar_v3 } from 'googleapis';

export type CalendarMode = 'service-account' | 'oauth' | 'mock' | 'unconfigured';

type CalendarConfig = {
  mode: CalendarMode;
  calendar?: calendar_v3.Calendar;
};

export function getConfiguredCalendar(): CalendarConfig {
  const clientEmail = process.env.GOOGLE_CLIENT_EMAIL;
  const privateKey = process.env.GOOGLE_PRIVATE_KEY;

  if (clientEmail && privateKey) {
    const auth = new google.auth.GoogleAuth({
      credentials: {
        client_email: clientEmail,
        private_key: privateKey.replace(/\\n/g, '\n'),
      },
      scopes: ['https://www.googleapis.com/auth/calendar'],
    });

    return {
      mode: 'service-account',
      calendar: google.calendar({ version: 'v3', auth }),
    };
  }

  const clientId = process.env.GOOGLE_CLIENT_ID;
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET;
  const refreshToken = process.env.GOOGLE_REFRESH_TOKEN;

  if (clientId && clientSecret && refreshToken) {
    const auth = new google.auth.OAuth2(clientId, clientSecret);
    auth.setCredentials({ refresh_token: refreshToken });

    return {
      mode: 'oauth',
      calendar: google.calendar({ version: 'v3', auth }),
    };
  }

  const mockEnabled = process.env.CALENDAR_MOCK === 'true' || process.env.NODE_ENV !== 'production';
  return { mode: mockEnabled ? 'mock' : 'unconfigured' };
}

export function getCalendarErrorMessage(error: unknown, action: string) {
  const message = error instanceof Error ? error.message : String(error);

  if (message.includes('invalid_grant')) {
    return `Google Calendar authentication has expired. An administrator must reconnect Google Calendar before ${action}.`;
  }

  if (message.includes('insufficient authentication scopes')) {
    return `Google Calendar is missing permission to ${action}. An administrator must reconnect it with calendar access.`;
  }

  if (message.includes('not configured')) {
    return `Google Calendar is not configured for production. An administrator must add the calendar credentials before ${action}.`;
  }

  if (
    message.includes('PrismaClient') ||
    message.includes('ENOTFOUND') ||
    message.includes('database') ||
    message.includes('tenant/user')
  ) {
    return 'Google Calendar is connected, but the CRM database is unavailable. Please try again later or contact the site administrator.';
  }

  return action === 'loading availability'
    ? 'Failed to fetch availability.'
    : 'Failed to create the booking.';
}
