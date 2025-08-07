# SmileCraft Dental - Modern Dental Clinic Landing Page

A beautiful, modern, and mobile-first dental clinic landing page built with React, TypeScript, Tailwind CSS, and Framer Motion.

## 🚀 Features

### ✨ Hero Section
- **Parallax background** with scroll-based animations
- **Sticky scroll behavior** keeping hero visible until threshold
- **Fading blur circles** with staggered animations
- **Animated headlines** with fade + slide-in effects
- **Scroll-based text color shift** using `scrollYProgress`
- **3D tilt hover effects** on buttons and cards
- **Gradient pulse animations** on keywords
- **Responsive parallax layer stacking**

### 🧩 Section-Based Scroll Interactions
- **Bento grid layout** for treatments with filterable categories
- **Scroll reveal animations** with staggered text/image effects
- **Sticky containers** for key sections
- **Performance-optimized** animations using `whileInView`

### 🛠️ Website Sections

#### 1. ✅ Treatments Offered
- Filterable grid by category (general, cosmetic, orthodontic, surgical)
- Hover tilt + icon animations for each card
- Bento grid layout with featured treatment highlighting

#### 2. ✅ Our Doctors & Branches
- Filterable grid by location
- Doctor cards with qualifications, experience, and ratings
- Motion entrance animations per doctor

#### 3. ✅ Testimonials
- Grid layout with individual testimonial cards
- Featured testimonial carousel with navigation
- Scroll reveal animations from below

#### 4. ✅ Blog
- Clean grid layout with scroll fade-in
- Card hover effects with tilt + image zoom
- Category and date badges

#### 5. ✅ Contact Us
- Google Sheets integration for lead capture
- Form validation and submission handling
- Branch information display
- Emergency contact section

#### 6. ✅ WhatsApp Button (Floating)
- Sticky/fixed WhatsApp button with pulse animation
- Dynamic WhatsApp link with pre-filled message
- Hover tooltip and rotation effects

## 🎨 Design Features

- **Mobile-first responsive design**
- **Modern gradient color schemes** suitable for dental clinics
- **Glass morphism effects** with backdrop blur
- **Smooth transitions** and micro-interactions
- **Accessible design** with proper contrast ratios
- **Performance optimized** animations

## 🛠️ Tech Stack

- **React 18** with TypeScript
- **Tailwind CSS** for styling
- **Framer Motion** for animations
- **Lucide React** for icons
- **Google Sheets Apps Script** for form handling

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd smilecraft-dental
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

## 🔧 Configuration

### Google Sheets Integration

To enable the contact form functionality:

1. Create a Google Sheet to store form submissions
2. Create a Google Apps Script with the following code:

```javascript
function doPost(e) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  const data = e.parameter;
  
  sheet.appendRow([
    new Date(),
    data.name,
    data.email,
    data.mobile,
    data.message,
    data.branch
  ]);
  
  return ContentService.createTextOutput('Success');
}
```

3. Deploy the script as a web app
4. Update the `scriptURL` in `src/components/Contact.tsx`

### Customization

- **Colors**: Update the color scheme in `tailwind.config.js`
- **Content**: Modify data in `src/data/index.ts`
- **Animations**: Adjust animation parameters in component files
- **Images**: Replace placeholder images with actual clinic photos

## 📱 Responsive Design

The website is fully responsive and optimized for:
- Mobile devices (320px+)
- Tablets (768px+)
- Desktop (1024px+)
- Large screens (1280px+)

## ⚡ Performance

- **Lazy loading** for images and components
- **Optimized animations** using `whileInView`
- **Minimal bundle size** with tree shaking
- **Efficient re-renders** with React.memo where appropriate

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Netlify
1. Connect your repository to Netlify
2. Set build command: `npm run build`
3. Set publish directory: `build`

### Deploy to Vercel
1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`

## 📄 License

This project is licensed under the MIT License.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📞 Support

For support or questions, please contact us at support@smilecraftdental.com

---

**Built with ❤️ for modern dental clinics**
