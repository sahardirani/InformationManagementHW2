# Deployment Guide for Render.com

## Issues Fixed

### 1. Static File MIME Type Issues
- **Problem**: Render.com was serving CSS and JS files with incorrect MIME types (`text/plain` instead of `text/css` and `application/javascript`)
- **Solution**: Added explicit MIME type headers in Express static file configuration

### 2. Tailwind CSS CDN Warning
- **Problem**: Tailwind CDN shows production warning
- **Solution**: Added Tailwind configuration to suppress warnings and ensure proper styling

### 3. Missing Error Handling
- **Problem**: No proper error handling for 404s and server errors
- **Solution**: Added error handling middleware

## Files Modified

### `server.js`
- Added explicit MIME type headers for static files
- Added error handling middleware
- Added 404 handler

### `views/discover.ejs`
- Added Tailwind configuration to suppress CDN warnings
- Maintained CDN for simplicity while fixing warnings

### `package.json`
- Added build scripts for Tailwind CSS
- Added postinstall script for Render.com

## New Files Added

### `render.yaml`
- Render.com service configuration
- Specifies Node.js environment and build commands

### `.renderignore`
- Excludes unnecessary files from deployment
- Reduces deployment size and time

### `tailwind.config.js` & `postcss.config.js`
- Tailwind CSS configuration files
- Ready for future local CSS builds

## Deployment Steps

1. **Push changes to your repository**
   ```bash
   git add .
   git commit -m "Fix Render.com deployment issues"
   git push origin main
   ```

2. **Redeploy on Render.com**
   - Go to your Render.com dashboard
   - Click "Manual Deploy" → "Deploy latest commit"
   - Or the deployment will trigger automatically

3. **Verify the fixes**
   - Check that CSS and JS files load without MIME type errors
   - Verify Tailwind CSS warnings are gone
   - Test all functionality

## Environment Variables

Make sure these are set in your Render.com dashboard:
- `NODE_ENV=production`
- `PORT=10000` (or let Render.com set it automatically)

## Troubleshooting

### If static files still don't load:
1. Check the Render.com build logs
2. Verify the `public` directory is included in deployment
3. Check file permissions

### If Tailwind styles are missing:
1. The CDN should work, but if not, you can build CSS locally:
   ```bash
   npm run build
   ```
2. Commit the generated `public/styles.css` file

### If you get 404 errors:
1. Check that all routes are properly defined
2. Verify the database is accessible
3. Check server logs for specific errors

## Performance Notes

- The current setup uses Tailwind CDN for simplicity
- For better performance, consider building CSS locally and committing the built file
- The database seeding happens automatically on first run
- Static files are served with proper caching headers
