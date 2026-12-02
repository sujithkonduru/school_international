# How to Use Free Images in Your Components

## 🎯 Quick Start

### Step 1: Import the Images Library
```jsx
import images, { getResponsiveImage, getResponsiveImageSet } from '../data/images'
```

### Step 2: Use in Your Components
```jsx
// Simple usage
<img src={images.home.hero.fallback} alt="Hero section" />

// With responsive sizing
<img src={getResponsiveImage(images.home.hero.fallback, 400, 85)} alt="Hero" />

// With srcSet for different screen sizes
<img 
  {...getResponsiveImageSet(images.home.hero.fallback)}
  alt="Hero section"
/>
```

---

## 📚 Real Component Examples

### Example 1: Home Page Stats Section

**BEFORE:**
```jsx
function StatsSection() {
  return (
    <div>
      <img src="hardcoded-url" alt="stat" />
    </div>
  )
}
```

**AFTER:**
```jsx
import images, { getResponsiveImage } from '../data/images'

function StatsSection() {
  const stats = [
    {
      number: 100,
      label: "% College Acceptance",
      image: images.home.stats.collegeAcceptance
    },
    {
      number: 70,
      label: "Students in Arts",
      image: images.home.stats.artsParticipation
    },
    {
      number: 70,
      label: "Students in Sports",
      image: images.home.stats.sportsParticipation
    }
  ]

  return (
    <section className="p-2xl">
      <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))' }}>
        {stats.map((stat, idx) => (
          <div key={idx} className="text-center">
            <img 
              src={getResponsiveImage(stat.image, 400, 85)}
              alt={stat.label}
              style={{ width: '100%', borderRadius: '0.5rem', marginBottom: '1rem' }}
              loading="lazy"
            />
            <div style={{ fontSize: '2.5rem', fontWeight: 'bold', color: 'var(--gold)' }}>
              {stat.number}%
            </div>
            <p style={{ color: 'var(--gray-600)' }}>{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
```

---

### Example 2: About Page Values Grid

**Component Code:**
```jsx
import images, { getResponsiveImageSet } from '../data/images'

function ValuesGrid() {
  return (
    <section className="p-2xl bg-gray-100">
      <h2 className="text-center mb-xl">Our Values</h2>
      
      <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
        {images.about.values.map((value) => (
          <div key={value.name} className="rounded-lg overflow-hidden shadow-lg">
            <img 
              {...getResponsiveImageSet(value.image)}
              alt={value.name}
              loading="lazy"
              style={{ width: '100%', height: '200px', objectFit: 'cover' }}
            />
            <div className="p-lg">
              <h4 className="text-navy">{value.name}</h4>
              <p className="text-gray-600">Description of this value...</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
```

---

### Example 3: Academics Facilities Gallery

**Component Code:**
```jsx
import images, { getResponsiveImage } from '../data/images'
import { motion } from 'framer-motion'

function FacilitiesGallery() {
  return (
    <section className="p-2xl">
      <h2 className="text-center mb-xl">Our Facilities</h2>
      
      <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
        {images.academics.facilities.map((facility) => (
          <motion.div
            key={facility.name}
            whileHover={{ y: -10 }}
            className="rounded-lg overflow-hidden shadow-lg"
          >
            <img 
              src={getResponsiveImage(facility.image, 400, 85)}
              alt={facility.name}
              loading="lazy"
              style={{ width: '100%', height: '250px', objectFit: 'cover' }}
            />
            <div className="p-lg">
              <h4 className="text-navy">{facility.name}</h4>
              <p className="text-gray-600">Learn more about this facility...</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
```

---

### Example 4: Arts Disciplines Gallery with Lightbox

**Component Code:**
```jsx
import { useState } from 'react'
import images, { getResponsiveImage } from '../data/images'
import { motion } from 'framer-motion'

function ArtsGallery() {
  const [selected, setSelected] = useState(null)

  return (
    <section className="p-2xl">
      <h2 className="text-center mb-xl">Art Forms & Disciplines</h2>
      
      <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '1rem' }}>
        {images.arts.disciplines.map((discipline) => (
          <motion.div
            key={discipline.name}
            whileHover={{ scale: 1.05 }}
            onClick={() => setSelected(discipline)}
            className="rounded-lg overflow-hidden cursor-pointer shadow-md"
          >
            <img 
              src={getResponsiveImage(discipline.image, 300, 85)}
              alt={discipline.name}
              loading="lazy"
              style={{ width: '100%', height: '200px', objectFit: 'cover' }}
            />
            <div className="p-md text-center">
              <h4 className="text-navy">{discipline.name}</h4>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Lightbox Modal */}
      {selected && (
        <div onClick={() => setSelected(null)} style={{
          position: 'fixed',
          inset: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.9)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000
        }}>
          <div onClick={e => e.stopPropagation()} style={{ maxWidth: '90vw', maxHeight: '90vh' }}>
            <img 
              src={getResponsiveImage(selected.image, 1200, 88)}
              alt={selected.name}
              style={{ width: '100%', height: 'auto' }}
            />
            <p style={{ color: 'white', textAlign: 'center', marginTop: '1rem' }}>{selected.name}</p>
          </div>
        </div>
      )}
    </section>
  )
}
```

---

### Example 5: Athletics Sports Cards

**Component Code:**
```jsx
import images, { getResponsiveImage } from '../data/images'
import { motion } from 'framer-motion'

function SportsList() {
  return (
    <section className="p-2xl">
      <h2 className="text-center mb-xl">Our Sports</h2>
      
      <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
        {images.athletics.sports.map((sport) => (
          <motion.div
            key={sport.name}
            whileHover={{ y: -10, boxShadow: '0 20px 25px rgba(0,0,0,0.1)' }}
            className="rounded-lg overflow-hidden bg-white shadow-md"
          >
            <img 
              src={getResponsiveImage(sport.image, 400, 85)}
              alt={sport.name}
              loading="lazy"
              style={{ width: '100%', height: '250px', objectFit: 'cover' }}
            />
            <div className="p-lg">
              <h3 className="text-navy mb-sm">{sport.name}</h3>
              <p className="text-gray-600">Join our competitive team and develop your athletic potential.</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
```

---

### Example 6: News & Events Grid with Images

**Component Code:**
```jsx
import images, { getResponsiveImageSet } from '../data/images'
import { motion } from 'framer-motion'

function NewsGrid() {
  return (
    <section className="p-2xl">
      <h2 className="text-center mb-xl">Latest News</h2>
      
      <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
        {images.news.articles.map((article) => (
          <motion.div
            key={article.title}
            whileHover={{ y: -5 }}
            className="rounded-lg overflow-hidden bg-white shadow-md"
          >
            <img 
              {...getResponsiveImageSet(article.image)}
              alt={article.title}
              loading="lazy"
              style={{ width: '100%', height: '200px', objectFit: 'cover' }}
            />
            <div className="p-lg">
              <h4 className="text-navy mb-sm">{article.title}</h4>
              <p className="text-gray-600 text-sm mb-md">Brief description of the news article...</p>
              <a href="#" className="text-gold font-semibold">Read More →</a>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
```

---

### Example 7: Team Member Cards with Avatars

**Component Code:**
```jsx
import images from '../data/images'

function TeamMembers() {
  const team = [
    {
      name: 'Dr. Sarah Johnson',
      role: 'Principal',
      avatar: images.home.testimonials[0]
    },
    {
      name: 'Mr. James Smith',
      role: 'Head of Academics',
      avatar: images.home.testimonials[1]
    },
    {
      name: 'Ms. Emily Davis',
      role: 'Director of Arts',
      avatar: images.home.testimonials[2]
    }
  ]

  return (
    <section className="p-2xl">
      <h2 className="text-center mb-xl">Meet Our Leadership</h2>
      
      <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
        {team.map((member) => (
          <div key={member.name} className="text-center">
            <img 
              src={member.avatar}
              alt={member.name}
              loading="lazy"
              style={{
                width: '150px',
                height: '150px',
                borderRadius: '50%',
                objectFit: 'cover',
                margin: '0 auto 1rem',
                border: '4px solid var(--gold)'
              }}
            />
            <h4 className="text-navy">{member.name}</h4>
            <p className="text-gold text-sm font-semibold">{member.role}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
```

---

## 🔧 Helper Functions Usage

### getResponsiveImage()
For simple image with specific size:
```jsx
<img src={getResponsiveImage(images.home.hero.fallback, 600, 85)} alt="..." />
```

### getResponsiveImageSet()
For responsive images with srcSet:
```jsx
<img 
  {...getResponsiveImageSet(images.home.hero.fallback)}
  alt="..."
/>
```

---

## 📱 Adding to Existing Pages

### Update HomePage.jsx
```jsx
import images, { getResponsiveImage } from '../data/images'

// In your HeroSection or component:
<img 
  src={getResponsiveImage(images.home.hero.fallback, 2400, 88)}
  alt="Students learning"
/>
```

### Update AboutPage.jsx
```jsx
import images from '../data/images'

// In values section:
{images.about.values.map(value => (
  <img key={value.name} src={value.image} alt={value.name} />
))}
```

### Update AcademicsPage.jsx
```jsx
import images from '../data/images'

// In facilities section:
{images.academics.facilities.map(facility => (
  <img key={facility.name} src={facility.image} alt={facility.name} />
))}
```

---

## ✨ Best Practices

### 1. Always use `loading="lazy"`
```jsx
<img src={url} alt="description" loading="lazy" />
```

### 2. Always provide alt text
```jsx
<img src={url} alt="Descriptive text for accessibility" />
```

### 3. Use responsive images
```jsx
<img {...getResponsiveImageSet(url)} alt="..." />
```

### 4. Set proper dimensions
```jsx
<img src={url} alt="..." style={{ width: '100%', height: 'auto', aspectRatio: '16/9' }} />
```

### 5. Use objectFit for consistency
```jsx
<img 
  src={url} 
  alt="..." 
  style={{ 
    width: '100%', 
    height: '300px', 
    objectFit: 'cover' 
  }} 
/>
```

---

## 🎨 Image Organization Tips

### By Page:
- `images.home` → Home page images
- `images.about` → About page images
- `images.academics` → Academics page images
- `images.arts` → Arts page images
- `images.athletics` → Athletics page images
- `images.admissions` → Admissions page images
- `images.news` → News & Events page images
- `images.generic` → Reusable images

### By Type:
- `hero` → Large banner images
- `stats` → Statistics/metrics images
- `facilities` → Building/room images
- `disciplines` → Category images
- `sports` → Sports/activities images
- `articles` → Blog/news article images

---

## 🚀 Quick Implementation Checklist

- [ ] Import `images` from `../data/images`
- [ ] Replace all hardcoded image URLs with `images.section.subsection`
- [ ] Add `loading="lazy"` to all images below the fold
- [ ] Add descriptive `alt` text to all images
- [ ] Use `getResponsiveImage()` for optimal sizing
- [ ] Use `getResponsiveImageSet()` for srcSet support
- [ ] Test on mobile and desktop
- [ ] Check image loading performance
- [ ] Verify all images display correctly

---

## 📸 To Add More Images

1. Find a free image on Unsplash/Pexels/Pixabay
2. Copy the image URL
3. Add it to `src/data/images.js` in the appropriate section
4. Use it in your component

Example:
```javascript
// In src/data/images.js
export const images = {
  newSection: {
    newImage: 'https://images.unsplash.com/photo-xxx?auto=format&fit=crop&w=1200&q=88'
  }
}

// In your component
import images from '../data/images'
<img src={images.newSection.newImage} alt="..." />
```

---

## ✅ All Images Are:
- ✅ Free to use
- ✅ High quality
- ✅ Properly licensed
- ✅ Responsive-ready
- ✅ CDN delivered
- ✅ Fast loading
- ✅ Well organized

Ready to implement amazing images throughout your site! 🎉
