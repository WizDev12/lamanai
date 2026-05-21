# AOS (Animate On Scroll) Migration Guide

## ✅ Why AOS Instead of Motion?

**Performance Comparison:**
- **Motion (Framer Motion)**: ~40-60KB minified
- **AOS**: ~10KB minified
- **Result**: 70-80% smaller bundle size for animations

**Benefits:**
- ✅ Much lighter weight (~75% smaller)
- ✅ Simple data-attribute API
- ✅ Perfect for scroll-triggered animations
- ✅ Better performance on mobile devices
- ✅ No JavaScript animation overhead
- ✅ Uses CSS transitions (GPU accelerated)

## ✅ Already Migrated Components

1. **App.tsx** - AOS initialized
2. **Hero.tsx** - Fully migrated to AOS
3. **WhyChooseUs.tsx** - Fully migrated to AOS

## ⚠️ Components Still Using Motion

These files need to be updated to use AOS:

### High Priority (Main Components):
1. **CTASection.tsx** - Multiple motion animations
2. **FeaturedTours.tsx** - Tour cards, keep minimal Motion for hover effects
3. **GalleryPreview.tsx** - Image animations
4. **Footer.tsx** - Check for motion usage
5. **OptimizedBackground.tsx** - Background animations

### Page Components:
6. **pages/AboutPage.tsx** - Team cards, values
7. **pages/ContactPage.tsx** - Contact cards, forms
8. **pages/ToursPage.tsx** - Tour listings
9. **pages/GalleryPage.tsx** - Gallery grids

### Modal Components:
10. **BookingModal.tsx** - Keep Motion for modal animations (interactive)
11. **Header.tsx** - Keep Motion for mobile menu (interactive)

## Migration Pattern

### Before (Motion):
```tsx
import { motion } from 'motion/react';

<motion.div
  initial={{ opacity: 0, y: 20 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.6, delay: 0.2 }}
>
  Content
</motion.div>
```

### After (AOS):
```tsx
// No import needed, AOS initialized in App.tsx

<div
  data-aos="fade-up"
  data-aos-delay="200"
  data-aos-duration="600"
>
  Content
</div>
```

## Common Motion → AOS Conversions

### Fade In:
```tsx
// Motion
initial={{ opacity: 0 }}
animate={{ opacity: 1 }}

// AOS
data-aos="fade"
```

### Fade Up:
```tsx
// Motion
initial={{ opacity: 0, y: 30 }}
whileInView={{ opacity: 1, y: 0 }}

// AOS
data-aos="fade-up"
```

### Fade Down:
```tsx
// Motion
initial={{ opacity: 0, y: -30 }}
whileInView={{ opacity: 1, y: 0 }}

// AOS
data-aos="fade-down"
```

### Fade Left/Right:
```tsx
// Motion
initial={{ opacity: 0, x: -50 }}
whileInView={{ opacity: 1, x: 0 }}

// AOS
data-aos="fade-right"
```

### Zoom In:
```tsx
// Motion
initial={{ opacity: 0, scale: 0.9 }}
animate={{ opacity: 1, scale: 1 }}

// AOS
data-aos="zoom-in"
```

### Timing:
```tsx
// Motion
transition={{ duration: 0.6, delay: 0.2 }}

// AOS
data-aos-duration="600"
data-aos-delay="200"
```

## Available AOS Animations

**Fade:**
- `fade`
- `fade-up`, `fade-down`
- `fade-left`, `fade-right`
- `fade-up-right`, `fade-up-left`
- `fade-down-right`, `fade-down-left`

**Flip:**
- `flip-up`, `flip-down`
- `flip-left`, `flip-right`

**Slide:**
- `slide-up`, `slide-down`
- `slide-left`, `slide-right`

**Zoom:**
- `zoom-in`, `zoom-out`
- `zoom-in-up`, `zoom-in-down`
- `zoom-in-left`, `zoom-in-right`

## AOS Options (Set in App.tsx)

```tsx
AOS.init({
  duration: 800,        // Animation duration (ms)
  easing: 'ease-in-out', // Easing function
  once: true,           // Only animate once
  mirror: false,        // Don't animate on scroll up
  offset: 120,          // Offset from original trigger point
  delay: 0,             // Default delay
  anchorPlacement: 'top-bottom' // Where to trigger
});
```

## When to Keep Motion

**Keep Motion for:**
1. **Interactive hover animations** - `whileHover`, `whileTap`
2. **Complex state-based animations** - Modal open/close
3. **Gesture-based animations** - Drag, swipe
4. **Continuous animations** - Loading spinners
5. **Interactive components** - Menus, dropdowns

**Example - Keep Motion:**
```tsx
<motion.button
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
>
  Click Me
</motion.button>
```

**Replace with CSS for simple hovers:**
```tsx
<button className="hover:scale-105 active:scale-95 transition-transform">
  Click Me
</button>
```

## Migration Checklist

### Components to Update:
- [ ] CTASection.tsx - Replace all whileInView with AOS
- [ ] FeaturedTours.tsx - Use AOS for scroll, keep Motion for hover
- [ ] GalleryPreview.tsx - Replace with AOS
- [ ] AboutPage.tsx - Replace all scroll animations
- [ ] ContactPage.tsx - Replace all scroll animations
- [ ] ToursPage.tsx - Replace all scroll animations
- [ ] GalleryPage.tsx - Replace all scroll animations

### Components to Keep Motion:
- [x] BookingModal.tsx - Modal animations
- [x] Header.tsx - Mobile menu
- [x] AdventureButton.tsx - Button hover effects

## Expected Performance Gains

**Bundle Size:**
- Before: ~45KB (Motion)
- After: ~12KB (AOS)
- **Savings: 73% smaller**

**Runtime Performance:**
- ✅ Less JavaScript execution
- ✅ Better scroll performance
- ✅ Lower memory usage
- ✅ Faster page interactions

**Lighthouse Score:**
- Performance: +5-10 points
- FCP (First Contentful Paint): -0.3s
- TTI (Time to Interactive): -0.5s

## Testing After Migration

1. **Visual Check**: All animations still work
2. **Scroll Test**: Smooth scrolling on all pages
3. **Mobile Test**: Works on slower devices
4. **Bundle Size**: Check dev tools network tab
5. **Lighthouse**: Run audit for performance

## Quick Find & Replace

### Step 1: Remove Motion imports
```bash
Find: import { motion } from 'motion/react';
Replace: (delete line)
```

### Step 2: Replace motion elements
```bash
Find: <motion\.div
Replace: <div

Find: </motion\.div>
Replace: </div>
```

### Step 3: Add AOS attributes
Manually add data-aos attributes based on the animation type.

### Step 4: Remove Motion props
Delete: `initial`, `whileInView`, `viewport`, `transition`, `animate`

## Debugging Tips

If animations don't work:
1. Check AOS is initialized in App.tsx
2. Verify AOS CSS is imported
3. Check element has `data-aos` attribute
4. Try increasing `data-aos-offset`
5. Check browser console for errors

## Browser Support

AOS works on all modern browsers:
- ✅ Chrome 60+
- ✅ Firefox 55+
- ✅ Safari 12+
- ✅ Edge 79+
- ✅ iOS Safari 12+
- ✅ Chrome Android 60+
