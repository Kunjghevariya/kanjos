# KUNJ OS

<div align="center">

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![License](https://img.shields.io/badge/license-Apache--2.0-green.svg)
![React](https://img.shields.io/badge/React-19.0.0-61DAFB?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8.2-3178C6?logo=typescript)

**Next-generation futuristic developer portfolio for Kunj Ghevariya**

</div>

---

## ✨ Features

- 🎨 Cinematic UI with smooth animations (GSAP, Motion)
- 🎮 Interactive 3D hero section (Three.js, React Three Fiber)
- 🤖 AI-powered chatbot (Gemini API with local fallback)
- 📱 Fully responsive design
- ♿ WCAG compliant accessibility
- 🔒 Secure API implementation
- 🎯 SEO optimized
- 🧪 Comprehensive test coverage
- ⚡ Performance optimized

## 🚀 Quick Start

```bash
# Clone repository
git clone https://github.com/Kunjghevariya/kunjos.git
cd kunjos

# Install dependencies
npm install

# (Optional) Set up AI features
cp .env.example .env.local
# Add your Gemini API key to .env.local: VITE_GEMINI_API_KEY=your_key

# Start development server
npm run dev
```

Open http://localhost:3000

## 📦 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |
| `npm run lint:fix` | Fix ESLint errors |
| `npm run format` | Format code with Prettier |
| `npm run type-check` | Run TypeScript type checking |
| `npm run test` | Run tests |
| `npm run test:coverage` | Generate test coverage |

## 🏗️ Tech Stack

- **Frontend**: React 19, TypeScript, Vite, Tailwind CSS v4
- **3D & Animation**: Three.js, React Three Fiber, Drei, GSAP, Motion, Lenis
- **AI**: Google Generative AI (Gemini)
- **Testing**: Vitest, Testing Library
- **Code Quality**: ESLint, Prettier, Husky

## 📁 Project Structure

```
kunjos/
├── api/                    # Serverless API functions
├── public/                 # Static assets
├── src/
│   ├── components/         # React components
│   │   ├── 3d/            # Three.js components
│   │   └── sections/      # Page sections
│   ├── lib/               # Utilities
│   └── test/              # Test setup
└── ...config files
```

## 🔐 Environment Variables

Create `.env.local` for AI features:

```env
VITE_GEMINI_API_KEY=your_api_key_here
```

Get API key: https://makersuite.google.com/app/apikey

> The AI assistant works in local fallback mode without an API key.

## 🚀 Deployment

### Vercel (Recommended)

```bash
npm run build
# Deploy the dist/ folder to Vercel
```

Or use the Vercel button:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/Kunjghevariya/kunjos)

### Other Platforms

Works with Netlify, Cloudflare Pages, AWS Amplify, or any static hosting.

## 🎨 Customization

1. **Content**: Edit files in `src/components/sections/`
2. **Branding**: Update `index.html` and `public/favicon.svg`
3. **Styles**: Modify `src/index.css`
4. **Metadata**: Change `package.json`

## 🐛 Troubleshooting

### AI Chatbot Not Working

The chatbot uses Gemini 2.0 models. If you see errors:

1. Check your API key in `.env.local`
2. Verify quota at https://ai.dev/rate-limit
3. The chatbot will use local fallback if API fails

### Port Already in Use

```bash
lsof -ti:3000 | xargs kill -9
# Or use different port
npm run dev -- --port 3001
```

### Build Errors

```bash
npm run clean
rm -rf node_modules package-lock.json
npm install
npm run build
```

## 📊 Performance

Target metrics achieved:
- ⚡ First Contentful Paint: < 1.5s
- 🎯 Largest Contentful Paint: < 2.5s
- 🚀 Time to Interactive: < 3.5s

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

Apache-2.0 License - see [LICENSE](LICENSE) file

## 👤 Author

**Kunj Ghevariya**

- Website: [kunjghevariya.com](https://kunjghevariya.com)
- GitHub: [@Kunjghevariya](https://github.com/Kunjghevariya)
- LinkedIn: [kunjghevariya](https://linkedin.com/in/kunjghevariya)
- Email: kunj.ghevariya@gmail.com

## ⭐ Show your support

Give a ⭐️ if this project helped you!

---

<div align="center">

**Built with ❤️ by Kunj Ghevariya**

</div>
