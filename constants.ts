
export const SUPABASE_URL = 'https://cbhcxfrlgxyoxnrxuckq.supabase.co';
export const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNiaGN4ZnJsZ3h5b3hucnh1Y2txIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQ2MTAyNzMsImV4cCI6MjA4MDE4NjI3M30.8SfEnkHRHkKszhCTFuZx8b2BK3bvx_zshSQFuBnY0tE';

export const WHOP_MONTHLY_URL = 'https://whop.com/checkout/plan_JPQMsN4iOmmQx';
export const WHOP_YEARLY_URL = 'https://whop.com/checkout/plan_DahVxJjWNGSWO';

// Mock data for initial visualization if DB is empty
export const MOCK_WORKFLOWS = [
  {
    id: '1',
    title: 'Customer Support AI Agent',
    description: 'A complete n8n workflow that handles customer support tickets using OpenAI and connects to Zendesk. Features sentiment analysis and auto-tagging.',
    thumbnail_url: 'https://picsum.photos/600/400?random=1',
    is_free: true,
    file_url: '#',
    category: 'customer-support',
    documentation: `1. Import the JSON file into n8n.
2. Set up your OpenAI credentials node.
3. Configure the Zendesk trigger with your API key.
4. Test the sentiment analysis node with sample text.
5. Activate the workflow.`
  },
  {
    id: '2',
    title: 'Lead Scraping & Enrichment Bot',
    description: 'Automate your lead generation. Scrapes LinkedIn, enriches data via Clearbit, and pushes qualified leads directly to HubSpot.',
    thumbnail_url: 'https://picsum.photos/600/400?random=2',
    is_free: false,
    file_url: '#',
    category: 'marketing',
    whop_checkout_url: WHOP_MONTHLY_URL,
    documentation: `### Setup Instructions
1. **LinkedIn Scraper**: Add your session cookie in the HTTP Request node.
2. **Clearbit**: Add your API key in the enrichment node.
3. **HubSpot**: Authenticate using OAuth2.

**Note**: Ensure your LinkedIn account has 2FA disabled for the scraper to work efficiently, or use a dedicated service.`
  },
  {
    id: '3',
    title: 'Content Repurposing Engine',
    description: 'Turn one YouTube video into 10 tweets, a blog post, and a LinkedIn article. Uses Whisper for transcription and GPT-4 for formatting.',
    thumbnail_url: 'https://picsum.photos/600/400?random=3',
    is_free: false,
    file_url: '#',
    category: 'marketing',
    whop_checkout_url: WHOP_MONTHLY_URL,
    documentation: `Step 1: Get your YouTube Data API Key.
Step 2: Add your OpenAI API Key.
Step 3: Run the workflow with a video URL.
Step 4: The output will be saved to your Google Drive.`
  },
  {
    id: '4',
    title: 'Email Marketing Automator',
    description: 'Simple but effective workflow to clean email lists and schedule campaigns based on user timezone.',
    thumbnail_url: 'https://picsum.photos/600/400?random=4',
    is_free: true,
    file_url: '#',
    category: 'marketing',
    documentation: `Connect your SMTP server credentials.
Upload your CSV list to the Read File node.
The workflow will validate emails and schedule sending.`
  }
];
