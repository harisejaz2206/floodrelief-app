# 🌊 Flood Relief Chiniot - Donation Tracking System

A modern, responsive web application for tracking flood relief donations in Chiniot. Built with Next.js 15, React 19, TypeScript, and Supabase.

## 🚀 Live Demo

[Deploy to Vercel](https://vercel.com/new) | [View Live](https://your-app.vercel.app)

## ✨ Features

- 📝 **Donation Recording**: Record donations with CNIC, name, phone, and donation type
- 🔍 **Quick Search**: Search existing donations by CNIC number
- 📱 **Mobile Responsive**: Optimized for mobile devices
- 🎨 **Modern UI**: Beautiful gradient design with Tailwind CSS
- 🔔 **Toast Notifications**: Real-time feedback with react-hot-toast
- 🔒 **Type Safe**: Full TypeScript implementation
- 🗄️ **Database**: Supabase PostgreSQL with Row Level Security

## 🛠️ Tech Stack

- **Frontend**: Next.js 15, React 19, TypeScript
- **Styling**: Tailwind CSS v4
- **Database**: Supabase PostgreSQL
- **Notifications**: react-hot-toast
- **Deployment**: Vercel

## 📦 Installation

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Supabase account

### Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/floodrelief-app.git
   cd floodrelief-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Variables**
   
   Create `.env.local` file:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

4. **Database Setup**
   
   Run the migration in your Supabase dashboard:
   ```sql
   -- Create donations table
   CREATE TABLE IF NOT EXISTS donations (
     id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
     cnic VARCHAR(15) NOT NULL UNIQUE,
     name VARCHAR(255),
     phone VARCHAR(20),
     donation_type TEXT[] NOT NULL DEFAULT '{}',
     created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
   );

   -- Create indexes
   CREATE INDEX IF NOT EXISTS idx_donations_cnic ON donations(cnic);
   CREATE INDEX IF NOT EXISTS idx_donations_created_at ON donations(created_at DESC);

   -- Enable Row Level Security
   ALTER TABLE donations ENABLE ROW LEVEL SECURITY;

   -- Create policies
   CREATE POLICY "Allow public read access" ON donations FOR SELECT USING (true);
   CREATE POLICY "Allow public insert access" ON donations FOR INSERT WITH CHECK (true);
   CREATE POLICY "Allow public update access" ON donations FOR UPDATE USING (true);

   -- Grant permissions
   GRANT ALL ON donations TO anon;
   GRANT ALL ON donations TO authenticated;
   ```

5. **Run the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🏗️ Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── page.tsx           # Main page
│   ├── layout.tsx         # Root layout with Toaster
│   └── globals.css        # Global styles
├── components/            # Reusable UI components
│   ├── Header.tsx         # App header
│   ├── DonationForm.tsx   # Donation form
│   ├── SearchSection.tsx  # Search functionality
│   └── index.ts          # Component exports
├── lib/                   # Core utilities and API
│   ├── api/
│   │   └── donations.ts  # Supabase API functions
│   ├── types.ts          # TypeScript interfaces
│   ├── utils.ts          # Utility functions
│   ├── supabase.ts       # Supabase client
│   └── index.ts          # Library exports
└── supabase/             # Database configuration
    ├── migrations/       # Database migrations
    └── config.toml       # Supabase config
```

## 📱 Usage

### Recording Donations

1. Enter CNIC number (required)
2. Optionally add name and phone
3. Select donation types (Cash, Food, Clothes, Medicine, Other)
4. Click "Record Donation"

### Searching Donations

1. Enter CNIC number in search field
2. Click "Search" to find existing records
3. View donation details if found

## 🚀 Deployment

### Vercel Deployment

1. **Connect to Vercel**
   - Push code to GitHub
   - Connect repository to Vercel

2. **Environment Variables**
   Add these in Vercel dashboard:
   ```
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

3. **Deploy**
   Vercel will automatically build and deploy your app

### Manual Build

```bash
npm run build
npm start
```

## 🔧 Configuration

### Supabase Setup

1. Create a new Supabase project
2. Run the migration SQL (see Installation section)
3. Get your project URL and anon key
4. Add to environment variables

### Customization

- **Colors**: Modify Tailwind classes in components
- **Database**: Update migration files for schema changes
- **Styling**: Edit `src/app/globals.css`

## 📊 Database Schema

```sql
donations (
  id UUID PRIMARY KEY,
  cnic VARCHAR(15) UNIQUE NOT NULL,
  name VARCHAR(255),
  phone VARCHAR(20),
  donation_type TEXT[] NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE
)
```

## 🔒 Security

- Row Level Security (RLS) enabled
- Public read/write access for donation tracking
- Input validation and sanitization
- Environment variables for sensitive data

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Built for flood relief efforts in Chiniot
- Uses modern web technologies for reliability
- Designed for easy deployment and maintenance

## 📞 Support

For support, email your-email@example.com or create an issue in this repository.

---

**Made with ❤️ for flood relief efforts**