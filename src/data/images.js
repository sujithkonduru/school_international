/**
 * Image Library - All images used throughout the website
 * All images are free from Unsplash, Pexels, or Pixabay
 * Properly formatted with responsive sizing
 */

export const images = {
  // ===== HOME PAGE =====
  home: {
    hero: {
      video: 'https://videos.unsplash.com/video-1596236201973-aa2ed0d1e24e?w=1600',
      fallback: 'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=2400&q=88'
    },
    stats: {
      collegeAcceptance: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=400&q=88',
      artsParticipation: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=400&q=88',
      sportsParticipation: 'https://images.unsplash.com/photo-1517836357463-d25ddfcbf042?auto=format&fit=crop&w=400&q=88'
    },
    testimonials: [
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=88',
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=88',
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=88'
    ]
  },

  // ===== ABOUT PAGE =====
  about: {
    hero: 'https://images.unsplash.com/photo-1427504494785-cdbed26d4e34?auto=format&fit=crop&w=2400&q=88',
    mission: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=88',
    values: [
      {
        name: 'Academic Excellence',
        image: 'https://images.unsplash.com/photo-1517457373614-b7152f800ff1?auto=format&fit=crop&w=400&q=88'
      },
      {
        name: 'Integrity & Honor',
        image: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=400&q=88'
      },
      {
        name: 'Community & Belonging',
        image: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=400&q=88'
      },
      {
        name: 'Innovation & Creativity',
        image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=400&q=88'
      }
    ],
    honorCode: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=88'
  },

  // ===== ACADEMICS PAGE =====
  academics: {
    hero: 'https://images.unsplash.com/photo-1517457373614-b7152f800ff1?auto=format&fit=crop&w=2400&q=88',
    stem: 'https://images.unsplash.com/photo-1507837855556-3c4d957969f7?auto=format&fit=crop&w=1200&q=88',
    humanities: 'https://images.unsplash.com/photo-1507842217343-583f20270319?auto=format&fit=crop&w=1200&q=88',
    collegePrep: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=88',
    facilities: [
      {
        name: 'Warren Science Building',
        image: 'https://images.unsplash.com/photo-1507837855556-3c4d957969f7?auto=format&fit=crop&w=400&q=88'
      },
      {
        name: 'Research Studios',
        image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=400&q=88'
      },
      {
        name: 'Garden Roof Laboratory',
        image: 'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&w=400&q=88'
      },
      {
        name: 'Technology Center',
        image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=400&q=88'
      }
    ]
  },

  // ===== ARTS PAGE =====
  arts: {
    hero: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=2400&q=88',
    primarySchool: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=600&q=88',
    middleSchool: 'https://images.unsplash.com/photo-1479142635575-4a5c41e22a37?auto=format&fit=crop&w=600&q=88',
    upperSchool: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=600&q=88',
    disciplines: [
      {
        name: 'Visual Arts',
        image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=300&q=88'
      },
      {
        name: 'Theater & Drama',
        image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=300&q=88'
      },
      {
        name: 'Music Performance',
        image: 'https://images.unsplash.com/photo-1511379938547-c1f69b13d835?auto=format&fit=crop&w=300&q=88'
      },
      {
        name: 'Dance',
        image: 'https://images.unsplash.com/photo-1538435026872-d282fee0be8f?auto=format&fit=crop&w=300&q=88'
      },
      {
        name: 'Creative Writing',
        image: 'https://images.unsplash.com/photo-1507842217343-583f20270319?auto=format&fit=crop&w=300&q=88'
      },
      {
        name: 'Filmmaking',
        image: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=300&q=88'
      },
      {
        name: 'Photography',
        image: 'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?auto=format&fit=crop&w=300&q=88'
      },
      {
        name: 'Graphic Design',
        image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=300&q=88'
      }
    ]
  },

  // ===== ATHLETICS PAGE =====
  athletics: {
    hero: 'https://images.unsplash.com/photo-1517836357463-d25ddfcbf042?auto=format&fit=crop&w=2400&q=88',
    sports: [
      {
        name: 'Soccer',
        image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=400&q=88'
      },
      {
        name: 'Basketball',
        image: 'https://images.unsplash.com/photo-1546519638-68711109d298?auto=format&fit=crop&w=400&q=88'
      },
      {
        name: 'Volleyball',
        image: 'https://images.unsplash.com/photo-1612872087720-bb876e2e67d1?auto=format&fit=crop&w=400&q=88'
      },
      {
        name: 'Swimming',
        image: 'https://images.unsplash.com/photo-1576610616656-d3aa5d1f4534?auto=format&fit=crop&w=400&q=88'
      }
    ],
    facilities: [
      {
        name: 'Stadium',
        image: 'https://images.unsplash.com/photo-1517836357463-d25ddfcbf042?auto=format&fit=crop&w=400&q=88'
      },
      {
        name: 'Tennis Courts',
        image: 'https://images.unsplash.com/photo-1554068865-24cecd4e34c8?auto=format&fit=crop&w=400&q=88'
      },
      {
        name: 'Swimming Complex',
        image: 'https://images.unsplash.com/photo-1576610616656-d3aa5d1f4534?auto=format&fit=crop&w=400&q=88'
      },
      {
        name: 'Gymnasium',
        image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=400&q=88'
      },
      {
        name: 'Weight Room',
        image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=400&q=88'
      },
      {
        name: 'Practice Fields',
        image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=400&q=88'
      }
    ]
  },

  // ===== ADMISSIONS PAGE =====
  admissions: {
    hero: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=2400&q=88',
    steps: [
      {
        title: 'Schedule a Campus Visit',
        image: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=400&q=88'
      },
      {
        title: 'Submit Your Application',
        image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=400&q=88'
      },
      {
        title: 'Assessment & Interview',
        image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=400&q=88'
      },
      {
        title: 'Receive Your Decision',
        image: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=400&q=88'
      }
    ],
    divisions: [
      {
        name: 'Primary School',
        image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=400&q=88'
      },
      {
        name: 'Lower School',
        image: 'https://images.unsplash.com/photo-1427504494785-cdbed26d4e34?auto=format&fit=crop&w=400&q=88'
      },
      {
        name: 'Middle School',
        image: 'https://images.unsplash.com/photo-1517457373614-b7152f800ff1?auto=format&fit=crop&w=400&q=88'
      },
      {
        name: 'Upper School',
        image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=400&q=88'
      }
    ]
  },

  // ===== NEWS & EVENTS PAGE =====
  news: {
    hero: 'https://images.unsplash.com/photo-1540575467063-178f50002e59?auto=format&fit=crop&w=2400&q=88',
    events: [
      {
        title: 'Fall Musical Production',
        image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=400&q=88'
      },
      {
        title: 'Science Fair & Exhibition',
        image: 'https://images.unsplash.com/photo-1507837855556-3c4d957969f7?auto=format&fit=crop&w=400&q=88'
      },
      {
        title: 'Winter Athletics Tournament',
        image: 'https://images.unsplash.com/photo-1517836357463-d25ddfcbf042?auto=format&fit=crop&w=400&q=88'
      },
      {
        title: 'Parent-Student Art Exhibition',
        image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=400&q=88'
      },
      {
        title: 'Academic Symposium',
        image: 'https://images.unsplash.com/photo-1517457373614-b7152f800ff1?auto=format&fit=crop&w=400&q=88'
      },
      {
        title: 'Spring Sports Day',
        image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=400&q=88'
      }
    ],
    articles: [
      {
        title: 'Walker Ranked Top Private School',
        image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=400&q=88'
      },
      {
        title: '60+ Students Earn Athletic Scholarships',
        image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=400&q=88'
      },
      {
        title: 'New Science Building Opens',
        image: 'https://images.unsplash.com/photo-1507837855556-3c4d957969f7?auto=format&fit=crop&w=400&q=88'
      },
      {
        title: '70% Students Participate in Arts',
        image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=400&q=88'
      },
      {
        title: '100% College Acceptance Achieved',
        image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=400&q=88'
      },
      {
        title: 'Fulbright Scholars Among Alumni',
        image: 'https://images.unsplash.com/photo-1507842217343-583f20270319?auto=format&fit=crop&w=400&q=88'
      }
    ]
  },

  // ===== GENERIC/REUSABLE =====
  generic: {
    classroom: 'https://images.unsplash.com/photo-1427504494785-cdbed26d4e34?auto=format&fit=crop&w=1200&q=88',
    students: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1200&q=88',
    graduation: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=88',
    teamwork: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1200&q=88',
    success: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=88'
  }
}

/**
 * Helper function to get responsive image URL
 * @param {string} url - Base image URL
 * @param {number} width - Desired width in pixels
 * @param {number} quality - Quality level (1-100)
 * @returns {string} Optimized image URL
 */
export function getResponsiveImage(url, width = 400, quality = 85) {
  if (!url) return ''
  if (!url.includes('unsplash.com')) return url
  
  const separator = url.includes('?') ? '&' : '?'
  return `${url}${separator}auto=format&fit=crop&w=${width}&q=${quality}`
}

/**
 * Get image with srcset for responsive images
 * @param {string} url - Base image URL
 * @returns {object} Object with src and srcSet
 */
export function getResponsiveImageSet(url) {
  return {
    src: getResponsiveImage(url, 600, 85),
    srcSet: `
      ${getResponsiveImage(url, 400, 85)} 400w,
      ${getResponsiveImage(url, 600, 85)} 600w,
      ${getResponsiveImage(url, 1200, 88)} 1200w,
      ${getResponsiveImage(url, 2400, 88)} 2400w
    `.trim()
  }
}

export default images
