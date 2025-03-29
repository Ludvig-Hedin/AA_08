interface BrowserUseConfig {
  apiUrl: string;
  timeout?: number;
}

interface BrowserSession {
  id: string;
  url: string;
  createdAt: Date;
  status: 'active' | 'closed';
}

export class BrowserUseAdapter {
  private config: BrowserUseConfig;
  
  constructor(config: BrowserUseConfig) {
    this.config = {
      timeout: 30000, // 30 sekunder standardtimeout
      ...config
    };
  }

  /**
   * Skapa en ny webbläsarsession
   */
  async createSession(startUrl: string = 'https://www.google.com'): Promise<BrowserSession> {
    try {
      const response = await fetch(`${this.config.apiUrl}/session`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ url: startUrl })
      });

      if (!response.ok) {
        throw new Error(`Failed to create browser session: ${response.statusText}`);
      }

      const data = await response.json();
      return {
        id: data.id,
        url: data.url,
        createdAt: new Date(data.createdAt),
        status: data.status
      };
    } catch (error) {
      console.error('Error creating browser session:', error);
      throw error;
    }
  }

  /**
   * Navigera till en URL i en befintlig session
   */
  async navigate(sessionId: string, url: string) {
    try {
      const response = await fetch(`${this.config.apiUrl}/session/${sessionId}/navigate`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ url })
      });

      if (!response.ok) {
        throw new Error(`Failed to navigate: ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error navigating:', error);
      throw error;
    }
  }
}

// Skapa en standardinstans konfigurerad för lokal utveckling
export const browserUse = new BrowserUseAdapter({
  apiUrl: process.env.BROWSER_USE_API_URL || 'http://localhost:3001/api'
});