# Deployment

This project is configured for easy deployment on modern cloud platforms.

## Backend Deployment (Render)

### Prerequisites
- GitHub repository
- Render account
- PostgreSQL database

### Steps
1. **Create PostgreSQL Database**
   - Go to Render Dashboard → New → PostgreSQL
   - Note the connection string

2. **Create Web Service**
   - Go to Render Dashboard → New → Web Service
   - Connect your GitHub repository
   - Choose the `backend` folder as root directory
   - Set the following:
     - **Build Command**: `npm install && npm run build`
     - **Start Command**: `npm start`
     - **Environment**: Node.js

3. **Environment Variables**
   ```
   NODE_ENV=production
   DATABASE_URL=<your-postgresql-connection-string>
   ```

4. **Deploy**
   - Click "Create Web Service"
   - Wait for deployment to complete
   - Note the service URL

## Frontend Deployment (Vercel)

### Prerequisites
- GitHub repository
- Vercel account
- Backend API URL

### Steps
1. **Connect Repository**
   - Go to Vercel Dashboard → New Project
   - Import your GitHub repository
   - Choose the `frontend` folder as root directory

2. **Configuration**
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Root Directory**: `frontend`

3. **Environment Variables**
   ```
   VITE_API_URL=<your-backend-url>
   ```

4. **Deploy**
   - Click "Deploy"
   - Wait for deployment to complete

## Alternative Deployment Options

### Backend Alternatives
- **Railway**: Similar to Render, good PostgreSQL integration
- **Heroku**: Classic PaaS option
- **DigitalOcean App Platform**: Good performance and pricing
- **AWS Elastic Beanstalk**: If you prefer AWS ecosystem

### Frontend Alternatives
- **Netlify**: Great for static sites, similar to Vercel
- **GitHub Pages**: Free option for static sites
- **Surge.sh**: Simple deployment for static sites
- **AWS Amplify**: If you're using AWS ecosystem

## Environment Setup Checklist

### Backend
- [ ] PostgreSQL database created
- [ ] DATABASE_URL environment variable set
- [ ] NODE_ENV set to 'production'
- [ ] Build and start commands configured
- [ ] Health check endpoint accessible

### Frontend
- [ ] VITE_API_URL pointing to backend
- [ ] Build command configured
- [ ] Output directory set correctly
- [ ] CORS configured on backend

## Post-Deployment Testing

1. **Health Check**
   ```bash
   curl https://your-backend-url/health
   ```

2. **API Endpoints**
   ```bash
   # Get schedules
   curl "https://your-backend-url/api/schedules?start_date=2025-09-01&end_date=2025-09-07"
   
   # Create schedule
   curl -X POST https://your-backend-url/api/schedules \
     -H "Content-Type: application/json" \
     -d '{"date":"2025-09-01","start_time":"09:00","end_time":"10:00","is_recurring":true}'
   ```

3. **Frontend**
   - Visit your frontend URL
   - Test creating, editing, and deleting schedules
   - Verify week navigation works
   - Check mobile responsiveness

## Troubleshooting

### Common Issues
1. **CORS Errors**: Update backend CORS configuration with your frontend domain
2. **Database Connection**: Verify DATABASE_URL is correct and database is accessible
3. **Build Failures**: Check Node.js version compatibility
4. **API Not Found**: Verify backend URL in frontend environment variables

### Logs Access
- **Render**: View logs in service dashboard
- **Vercel**: View function logs in project dashboard

## Performance Monitoring
- Set up health checks on both services
- Monitor response times and error rates
- Set up alerts for downtime

## Security Considerations
- Backend CORS configured for production domains only
- Database connections use SSL in production
- Environment variables properly secured
- No sensitive data in client-side code