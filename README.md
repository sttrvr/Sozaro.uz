# Sozaro.uz News Website

This is a news website built with Next.js 14, TypeScript, and Tailwind CSS.

## Features

- News articles organized by categories
- Video content section
- Image gallery
- Responsive design
- User authentication and registration
- Admin panel for content management

## User Authentication

Users can register and login to submit news articles for review:

- **Login Page**: `/login` - Users can register or login with their credentials
- **User Dashboard**: `/user` - Registered users can submit news articles
- **Submission History**: `/user/submissions` - Users can view their submitted articles

### User Roles

1. **Administrators**:
   - Login with admin credentials (admin@example.com / admin)
   - Manage all content (news, videos, gallery)
   - Review and approve user submissions

2. **Registered Users**:
   - Register with name, email, and password
   - Submit news articles for admin review
   - View submission history and status

## Admin Panel

The admin panel allows authorized users to manage news articles, videos, and gallery items.

### Access

To access the admin panel, navigate to `/admin` in your browser.

### Authentication

The admin panel supports two authentication methods:

1. **Local Authentication** (default for development):
   - Username: `admin`
   - Password: `admin`

2. **Supabase Authentication** (for production):
   - Configure Supabase credentials in `.env.local`
   - Use your Supabase email and password

### Managing Content

Once logged in, administrators can manage:

- **News Articles**: Create, read, update, and delete news items
- **User Submissions**: Review and approve news submitted by users
- **Videos**: Manage video content with thumbnails, durations, and view counts
- **Gallery**: Add and remove images from the gallery

## Environment Variables

The project uses the following environment variables:

```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

These are configured in the `.env.local` file.

## Development

To run the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:3000`.

## Deployment

To build for production:

```bash
npm run build
```

To start the production server:

```bash
npm run start
```

## Technologies Used

- Next.js 14 with App Router
- TypeScript
- Tailwind CSS
- React
- Supabase (for authentication and database)