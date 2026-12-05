export const BLOG_DIR = '_posts/blog';
export const PROJECTS_DIR = '_posts/projects';

export const EXAMPLE_PATH = 'blog';
export const CMS_NAME = "Johnny's Blog";

// Get environment variables with fallbacks
// Example for constants.ts
console.log('Attempting to read GH_API_TOKEN from process.env');
export const GH_API_TOKEN = process.env.GH_API_TOKEN || '';
// Log the value (check length, not the token itself if logs are public)
console.log('GH_API_TOKEN is set:', !!GH_API_TOKEN);
console.log('GH_API_TOKEN length:', GH_API_TOKEN.length);

export const GOOGLE_ANALYTICS_ID = process.env.GOOGLE_ANALYTICS_ID || '';