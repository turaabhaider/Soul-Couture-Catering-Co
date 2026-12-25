export interface MenuCategoryItem {
  id: string;
  title: string;
  highlightNote: string;
  description: string;
  image: string;
}

export interface CateringEventItem {
  id: string;
  title: string;
  description: string;
  image: string;
}

export interface GalleryPhoto {
  id: string;
  title: string;
  category: string;
  image: string;
  span?: string;
}

export const BRAND_INFO = {
  name: "Soul Couture Catering Co.",
  formerName: "J's Catering",
  chef: "Jasmine Hicks-Dees",
  email: "jscateringtoledo@gmail.com",
  emailHref: "mailto:jscateringtoledo@gmail.com",
  location: "Toledo, Ohio",
  serviceArea: "Ohio, Michigan, and Indiana",
  facebookName: "Soul Couture Catering Co. (formerly J's Catering)",
  facebookUrl: "https://www.facebook.com/jscateringtol/",
  voyageSearchUrl:
    "https://www.google.com/search?q=Voyage+Michigan+Jasmine+Hicks-Dees+Soul+Couture",
};

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Our Story", href: "#story" },
  { label: "Menu", href: "#menu" },
  { label: "Catering", href: "#catering" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

export const EVENT_TYPES = [
  "Graduation",
  "Birthday",
  "Family Gathering",
  "Private Event",
  "Corporate / Group Event",
  "Everyday Meal Inquiry",
  "Other",
];

export const MENU_CATEGORIES: MenuCategoryItem[] = [
  {
    id: "soul-food-favorites",
    title: "Soul Food Favorites",
    highlightNote: "Everyday & Family Plates",
    description:
      "Comforting, flavorful everyday meals and family meal plates rooted in Southern soul-food tradition.",
    image:
      "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "signature-pasta",
    title: "Signature Pasta & Specialty Dishes",
    highlightNote: "Featured: Jerk Chicken Alfredo",
    description:
      "Creative kitchen favorites including Jerk Chicken Alfredo, crafted with bold seasoning and rich presentation.",
    image:
      "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "chefs-specialties",
    title: "Chef's Specialties",
    highlightNote: "Rotating Chef Creations",
    description:
      "Featured creations and rotating chef-inspired dishes developed by Executive Chef Jasmine Hicks-Dees.",
    image:
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "desserts",
    title: "Desserts & Sweet Creations",
    highlightNote: "Featuring Peach Cobbler",
    description:
      "Celebrating our dessert roots with warm peach cobbler and handcrafted sweet finishes.",
    image:
      "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "family-meal-plates",
    title: "Family Meal Plates",
    highlightNote: "Table-Ready Comfort",
    description:
      "Generous meal options designed for households looking for delicious everyday food.",
    image:
      "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "celebration-catering",
    title: "Celebration Catering",
    highlightNote: "Events & Milestones",
    description:
      "Catering spreads tailored for family gatherings, graduation celebrations, and special occasions.",
    image:
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=900&q=80",
  },
];

export const CATERING_EVENTS: CateringEventItem[] = [
  {
    id: "graduations",
    title: "Graduation Celebrations",
    description:
      "Dedicated graduation catering packages crafted to anchor milestone tables and family open houses.",
    image:
      "https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "birthdays",
    title: "Birthday Parties",
    description:
      "Warm, memorable spreads suited for intimate dinners and lively birthday celebrations.",
    image:
      "https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "family-gatherings",
    title: "Family Gatherings",
    description:
      "Comforting soul-food trays that bring relatives together around one table.",
    image:
      "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "private-events",
    title: "Private Events & Group Meals",
    description:
      "Thoughtful catering and group meals for special occasions, hosts, and gatherings.",
    image:
      "https://images.unsplash.com/photo-1530062845289-91c601e79f6d?auto=format&fit=crop&w=900&q=80",
  },
];

export const CHEF_TIMELINE = [
  {
    stage: "Dessert Roots",
    title: "Where It Began",
    detail:
      "Chef Jasmine started her culinary journey with desserts such as peach cobbler, building a foundation on warmth and scratch-made comfort.",
  },
  {
    stage: "J's Catering",
    title: "Community & Table Craft",
    detail:
      "Expanded into everyday soul-food plates, specialty dishes, and event catering for families and celebrations around Toledo.",
  },
  {
    stage: "Soul Couture Catering Co.",
    title: "Refreshed Luxury Identity",
    detail:
      "Continues that journey with elevated presentation, signature flavors, and tri-state hospitality across Ohio, Michigan, and Indiana.",
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: "g1",
    title: "Soul-Food Meal Plates",
    category: "Placeholder Showcase",
    image:
      "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=900&q=80",
    span: "md:row-span-2",
  },
  {
    id: "g2",
    title: "Jerk Chicken Alfredo Inspiration",
    category: "Signature Pasta",
    image:
      "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "g3",
    title: "Graduation Catering Spreads",
    category: "Celebrations",
    image:
      "https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "g4",
    title: "Peach Cobbler & Desserts",
    category: "Sweet Creations",
    image:
      "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "g5",
    title: "Chef's Specialty Plating",
    category: "Kitchen Craft",
    image:
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=80",
  },
];

export const SOCIAL_FEED_ITEMS = [
  {
    id: "sf1",
    label: "Daily & Family Plates",
    image:
      "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: "sf2",
    label: "Signature Dishes",
    image:
      "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: "sf3",
    label: "Catering & Graduations",
    image:
      "https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: "sf4",
    label: "Desserts & Cobblers",
    image:
      "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=700&q=80",
  },
];