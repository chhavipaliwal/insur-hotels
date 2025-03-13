# Insur Hotels - A Modern Hotel Management and Booking Platform

Insur Hotels is a comprehensive hotel management and booking platform that enables hotel administrators to manage their properties while providing guests with a seamless booking experience. The platform combines robust administrative capabilities with an elegant user interface, offering features like real-time weather updates, dynamic content management, and integrated booking systems.

The application is built using Next.js 13+ with TypeScript, featuring a modern tech stack that includes MongoDB for data persistence, AWS S3 for file storage, and NextAuth for authentication. It implements a responsive design using Tailwind CSS and NextUI components, ensuring a consistent experience across devices. The platform provides separate interfaces for administrators and users, with administrators having access to comprehensive hotel management features including room management, booking oversight, and content customization.

## Repository Structure
```
.
├── app/                      # Next.js application routes and API endpoints
│   ├── api/                 # API routes for authentication, hotels, rooms, etc.
│   ├── dashboard/           # Admin dashboard pages and components
│   └── [hotel]/            # Dynamic hotel pages
├── components/              # Reusable React components
│   ├── dashboard/          # Dashboard-specific components
│   ├── sections/           # Page section components
│   └── ui/                 # Common UI components
├── lib/                    # Utility functions and configurations
│   ├── db.ts              # Database connection setup
│   ├── interface.ts       # TypeScript interfaces
│   └── supabaseClient.ts  # Supabase client configuration
├── models/                 # MongoDB models
├── public/                # Static assets
└── docker-compose.yml     # Docker configuration for development
```

## Usage Instructions
### Prerequisites
- Node.js 20.15.1 or higher
- MongoDB database
- AWS S3 bucket for file storage
- Supabase account for additional storage
- Docker (optional, for containerized development)

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd insur-hotels

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local
# Edit .env.local with your configuration

# Start the development server
npm run dev
```

### Quick Start
1. Configure your environment variables:
```env
NEXT_PUBLIC_MONGO_URL=your_mongodb_url
NEXT_PUBLIC_AWS_ACCESS_KEY_ID=your_aws_key
AWS_SECRET_ACCESS_KEY=your_aws_secret
```

2. Start the application:
```bash
npm run dev
```

3. Access the application:
- Frontend: http://localhost:3000
- Dashboard: http://localhost:3000/dashboard

### More Detailed Examples

**Managing Hotels**
```typescript
// Add a new hotel
POST /api/hotels
{
  "name": "Sample Hotel",
  "description": "Luxury hotel in the heart of the city",
  "location": "City Center",
  "coordinates": {
    "latitude": "12.345",
    "longitude": "67.890"
  }
}
```

**Managing Rooms**
```typescript
// Add a new room
POST /api/rooms
{
  "hotelId": "hotel_id",
  "title": "Deluxe Suite",
  "price": 200,
  "maxGuests": 2
}
```

### Troubleshooting

**Common Issues**

1. MongoDB Connection Issues
```bash
# Check MongoDB connection
echo 'db.runCommand("ping")' | mongosh mongodb://localhost:27017/
```

2. S3 Upload Failures
- Verify AWS credentials in .env.local
- Check bucket permissions
- Ensure file size is within limits (50MB for video, 2MB for photos)

3. Authentication Issues
- Clear browser cookies
- Verify NextAuth configuration
- Check user roles in database

## Data Flow
The application follows a structured data flow for hotel management and booking operations.

```ascii
[Client] → [Next.js API Routes] → [MongoDB]
    ↓             ↑                   ↑
[NextAuth] → [AWS S3/Supabase] → [Weather API]
```

Key Component Interactions:
1. Client requests are handled by Next.js API routes
2. Authentication is managed through NextAuth
3. File uploads are processed through AWS S3
4. Hotel data is stored in MongoDB
5. Weather data is fetched from external API
6. Real-time updates use server-side events
7. Image optimization handled by Next.js Image component

## Infrastructure

![Infrastructure diagram](./docs/infra.svg)

### AWS Resources
- S3 Bucket: Stores hotel images and documents
  - Configured with public read access
  - Organized by hotel/room folders

### Docker Configuration
- Development container with Node.js 18 Alpine
- Production-optimized multi-stage build
- Volume mounts for hot reloading
- Exposed port 3000

## Deployment
1. Prerequisites:
   - AWS account with S3 access
   - MongoDB Atlas cluster
   - Node.js hosting platform

2. Environment Setup:
```bash
# Production build
npm run build

# Start production server
npm start
```

3. Docker Deployment:
```bash
# Build production image
docker build -t insur-hotels --target production .

# Run container
docker run -p 3000:3000 insur-hotels
```