# BackPack Co. - E-commerce Website with Sanity CMS

A fully functional e-commerce website for a backpack company built with Next.js 14, TypeScript, Tailwind CSS, and Sanity CMS.

## Features

- 🎒 **Product Catalog** - Browse and view detailed product information
- 🎨 **Beautiful UI** - Modern, responsive design with Tailwind CSS
- 📝 **Content Management** - Easy content editing with Sanity CMS
- 🖼️ **Image Optimization** - Next.js Image component for optimized images
- 📱 **Mobile Responsive** - Fully responsive design for all devices
- ⚡ **Fast Performance** - Built with Next.js App Router for optimal speed
- 🔍 **SEO Friendly** - Metadata and semantic HTML for better SEO

## Tech Stack

- **Frontend**: Next.js 14 (App Router), React 18, TypeScript
- **Styling**: Tailwind CSS
- **CMS**: Sanity v3
- **Image Handling**: next-sanity, @sanity/image-url
- **Deployment Ready**: Vercel, Netlify, or any Node.js hosting

## Project Structure

```
├── app/                      # Next.js App Router pages
│   ├── layout.tsx           # Root layout with Header/Footer
│   ├── page.tsx             # Homepage
│   ├── products/            # Products pages
│   ├── about/               # About page
│   ├── contact/             # Contact page
│   └── studio/              # Sanity Studio (CMS)
├── components/              # Reusable React components
│   ├── Header.tsx
│   ├── Footer.tsx
│   ├── Hero.tsx
│   ├── ProductCard.tsx
│   └── Loading.tsx
├── sanity/                  # Sanity CMS configuration
│   ├── schemas/             # Content schemas
│   ├── sanity.config.ts
│   └── sanity.cli.ts
├── lib/                     # Utility functions
│   ├── sanity.ts           # Sanity client
│   └── queries.ts          # GROQ queries
└── types/                   # TypeScript types
    └── index.ts

```

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager
- Sanity account (free at [sanity.io](https://www.sanity.io))

### Installation

1. **Clone and install dependencies:**

```bash
npm install
```

2. **Set up Sanity:**

Create a new Sanity project at [sanity.io](https://www.sanity.io) or use the CLI:

```bash
npm install -g @sanity/cli
sanity login
sanity init
```

Follow the prompts to create a new project. Note your Project ID and Dataset name.

3. **Configure environment variables:**

Create a `.env.local` file in the root directory:

```env
NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SANITY_API_VERSION=2024-03-15
SANITY_API_TOKEN=your_token_here
```

To get your API token:
- Go to [sanity.io/manage](https://www.sanity.io/manage)
- Select your project
- Go to "API" → "Tokens"
- Create a new token with "Editor" permissions

4. **Deploy Sanity Studio:**

The Sanity Studio is already integrated in the Next.js app. You can also deploy it separately:

```bash
cd sanity
sanity deploy
```

### Running the Development Server

Start the Next.js development server:

```bash
npm run dev
```

The website will be available at [http://localhost:3000](http://localhost:3000)

The Sanity Studio CMS will be available at [http://localhost:3000/studio](http://localhost:3000/studio)

## Adding Content

### 1. Access Sanity Studio

Navigate to [http://localhost:3000/studio](http://localhost:3000/studio) in your browser.

### 2. Create Categories

1. Click on "Category" in the sidebar
2. Click "Create new"
3. Add a title (e.g., "Travel Backpacks")
4. Generate a slug
5. Add a description (optional)
6. Publish

### 3. Create Products

1. Click on "Product" in the sidebar
2. Click "Create new"
3. Fill in the product details:
   - **Name**: Product name (e.g., "Explorer Pro 30L")
   - **Slug**: Auto-generated URL slug
   - **Images**: Upload product images
   - **Description**: Product description
   - **Price**: Product price (numeric)
   - **Category**: Select a category
   - **Features**: Add product features (optional)
   - **Specifications**: Add specifications like dimensions, weight, etc. (optional)
   - **In Stock**: Toggle availability
   - **Featured**: Mark as featured to show on homepage
4. Publish

### 4. Configure Homepage

1. Click on "Homepage" in the sidebar
2. Create or edit the homepage document:
   - **Site Title**: Your site name
   - **Hero Title**: Main headline
   - **Hero Subtitle**: Subheadline
   - **Hero Image**: Upload hero image
   - **Featured Products**: Select products to feature
3. Publish

### 5. Set Up About Page

1. Click on "About Page" in the sidebar
2. Create the about page content:
   - **Title**: Page title
   - **Subtitle**: Optional subtitle
   - **Main Image**: Upload an image
   - **Our Story**: Rich text content
   - **Mission Statement**: Mission text
   - **Company Values**: Select or create features
3. Publish

## Content Schemas

### Product Schema
- Name, slug, images, description, price
- Category reference
- Features (array of strings)
- Specifications (label/value pairs)
- Stock status, featured flag

### Category Schema
- Title, slug, description

### Homepage Schema
- Hero section (title, subtitle, image)
- Featured products references

### About Schema
- Title, subtitle, image
- Story (rich text)
- Mission statement
- Company values (features)

## Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Import the project in Vercel
3. Add environment variables in Vercel dashboard
4. Deploy

### Deploy to Netlify

1. Push your code to GitHub
2. Import the project in Netlify
3. Build command: `npm run build`
4. Publish directory: `.next`
5. Add environment variables
6. Deploy

## Customization

### Styling

The site uses Tailwind CSS. Customize colors in `tailwind.config.ts`:

```typescript
colors: {
  primary: {
    // Your brand colors
  }
}
```

### Adding New Schemas

1. Create a new schema file in `sanity/schemas/`
2. Import and add to `schemaTypes` in `sanity/schemas/index.ts`
3. Create corresponding TypeScript types in `types/index.ts`
4. Add GROQ queries in `lib/queries.ts`

### Adding New Pages

1. Create a new folder in `app/`
2. Add a `page.tsx` file
3. The route will be automatically created

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## Troubleshooting

### Images not loading
- Check that your Sanity project ID is correct in `.env.local`
- Ensure `cdn.sanity.io` is added to `next.config.js` domains

### CMS not accessible
- Make sure you're logged in to Sanity: `sanity login`
- Check that the project ID in `.env.local` matches your Sanity project

### Build errors
- Delete `.next` folder and `node_modules`
- Run `npm install` again
- Try `npm run build` again

## Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Sanity Documentation](https://www.sanity.io/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Next.js + Sanity Guide](https://www.sanity.io/guides/nextjs-app-router-live-preview)

## License

MIT License - feel free to use this project for your own purposes.

## Support

For issues or questions:
- Check the documentation
- Review the code comments
- Open an issue on GitHub

---

Built with ❤️ using Next.js and Sanity
