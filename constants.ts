
import { SiteData, Category } from './types';

export const INITIAL_DATA: SiteData = {
  adminPassword: '090889',
  menu: [
    {
      id: '1',
      name: 'Pan-Seared Scallops',
      description: 'Served with a saffron risotto and citrus reduction.',
      price: 24,
      category: 'Appetizers',
      imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB5QZ59n3BQcyEPr3KM8ZAiLyJ9BzvtG1Gd8E2iuYGQReZls0WT2-ZdqqHfm2Y-Wv8VEIznRFBFhpx4uvBKx92W9IGvaEWaQ0apVJG9PW5dTg6tbH9xHocy6T-MsxLni_55jgWpg8q2dnI0mwTlvb76HZeinyqt5IfFk8rj7oZnBmuqchU7ipdScyLNoDM9IOvNTxpYsfB3izvgeobhrbEK68TNUnlU9nAzUsQHBDWVQJwDtcZQrxxcHTjWslxRDL03M3ybpxuns6IQ'
    },
    {
      id: '2',
      name: 'Classic Caesar Salad',
      description: 'Crisp romaine, parmesan, croutons, and our signature dressing.',
      price: 16,
      category: 'Soups & Salads',
      imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBrmkyeRPppT9OAV5OvQr11Wsl45fzfv24hvPN0RrrXi-ZQYa52X_74MfgrKhSnlO7cabgKO2yqWrEj4YgbfZOy3VdkC-h_Cq5yZfbBFLPAz29sH7AqUxrZ-fEW6R0Z9h4OGMhGNVP2pgvohBZ8KiZ_URRqYNAZGuzb-OEI1OpmgyL38UDyEeMg4TSiEi5wGSE78CexsZmGrysjmpON9Mx8A3QDEnlMiNUO3bllsep_zKMrSiMYiYqFq-nFbwTRw07bsCYbpYhV5AsR'
    },
    {
      id: '3',
      name: 'Filet Mignon',
      description: '8oz center-cut, served with grilled asparagus and mashed potatoes.',
      price: 45,
      category: 'Main Courses',
      imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBw2mgNEm409M5vEjJsRwWaHMV5bIItTnJLgO_7v5YY45B3MD0B3Z3bNg7nyt4w1jVCouYkQ7gSYsBNN5GiNJ7F2FQ19DSOd2BPEnsoHAQvMymHDPa8_YYLH7Ro-rHFGSV7IICSxkAiO6tSBUWUfKz3zcWa7bxTcsJ31_546OeHzjkSgsLIOFSKk5yM4uwJkHywl8FWFbU0kjSCywQJx4FNST4fVeAJ8E9rcH_bEP0asO3nyacDmUFGGiR7xEyXhK0uMcjT-OMRqoA_'
    },
    {
      id: '4',
      name: 'Chocolate Lava Cake',
      description: 'Warm molten chocolate cake with a scoop of vanilla bean ice cream.',
      price: 12,
      category: 'Desserts',
      imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCYwafeib8rNW2RBoLYqxlmINHG56BOvkwJ0L7bLA30Dv8-ji6mJwSvVpUhGY7kaP36qF5PpKzi2ex2VhsNItBSeMUMqxw1f0IhKs1e3GgVFDm2vbVmVVcNFXkAgNUs8wMjpL50RhFSCkejPZsjUAeRcZehwqh24VfySjeDGxaniGs15ULRTudaS1GZmtWWD_SOexgr4hgkgbUECbibf7J7wjogngiyyGvHQY8hNE8-6M8Vb2Ob2Wlj5-YbILxErTNpNcc8N2aIYGGN'
    }
  ],
  reservations: [],
  blog: [
    {
      id: 'b1',
      title: 'The Secret to Our Saffron Risotto',
      excerpt: 'Discover why our signature risotto is a guest favorite...',
      content: 'Long form content here about risotto and sourcing our saffron from organic farms.',
      date: '2024-10-20',
      imageUrl: 'https://picsum.photos/seed/risotto/800/400',
      published: true
    }
  ],
  hours: {
    weekday: 'Mon - Fri: 5pm - 11pm',
    weekend: 'Sat - Sun: 4pm - 12am'
  },
  seo: {
    home: { title: 'Fiesta Cafe | Culinary Excellence', description: 'Experience the best dining in town.', keywords: 'restaurant, fine dining, fiesta cafe' },
    menu: { title: 'Our Menu | Fiesta Cafe', description: 'Browse our exquisite seasonal menu.', keywords: 'menu, scallops, filet mignon' }
  },
  design: {
    primaryColor: '#ec4913',
    secondaryColor: '#221510',
    backgroundColor: '#221510',
    fontFamily: 'Work Sans',
    borderRadius: '0.5rem'
  },
  homepage: {
    heroTitle: 'Experience Culinary Excellence',
    heroSubtitle: 'Where every dish tells a story of tradition and passion.',
    heroImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCqwywFkPZqgAG9wyq8G6cZCZqyuLRerl6VexlXhaPxbxRMuUiVL4iOr_jlFloxKk0-UVE7kijfZ6LBqjcOWgTDlWvJPteIDGGYYj4ybtYi08AEO95DxAXTlxNNsO5lc9eIZONnNbshCGt3qeMT9i_gB_28teEZvaaMTMin0f5MBzTqMsCuz8Q7M4HFlGozvm82T5a9uHfjkS_DYGY60c-v-WNlnHfuasVJEc7EVEJ2Fo030RAF3PL4tIQ4zszhjYI6dSqisFAJzxtn',
    aboutTitle: 'A Legacy of Flavor',
    aboutText1: 'Fiesta Cafe began with a simple dream: to create a dining experience that blends timeless tradition with modern culinary innovation.',
    aboutText2: 'Our mission is to provide an unforgettable experience where every guest feels like family.',
    aboutImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCQnwgA_kT5xohbluXSI54l4gw_ioJb4F0E7VetokoOJbke0J8AZaYZTOwknqDUlylX6mld9Asrh9DhEnadq2TPgo1H7aVogd5ujraMcCp-saLn38F55IeTRHniO2CemaSLjVQyAOS8qGspWec4lV7GVf7rEZzmJNHp4rf7S_0ppszstick3L8jM5BYLKV2oqOoL1Cw9eI9stNLK3SxoeT2O0WbDqjZoNaOrj3RueSt8F4XxWbA7Zqive70v8lr_YeAOHFzekujeoSG',
    testimonialText: 'An unforgettable dining experience. The ambiance is matched only by the exquisite quality of the food.',
    testimonialAuthor: 'Alex Thompson'
  },
  contactSubmissions: []
};

export const CATEGORIES: Category[] = ['Appetizers', 'Soups & Salads', 'Main Courses', 'Desserts', 'Beverages'];
