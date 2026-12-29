export type Category = {
  name: string;
  count: number;
  bg: string;
};

export type EventItem = {
  id: string;
  category: string;
  title: string;
  date: string;
  venue: string;
  price: number;
  seatsLeft: number;
  bg: string;
  icon: string;
};

export const categories: Category[] = [
  { name: "Tech",     count: 12, bg: "bg-primary-100" },
  { name: "Workshop", count: 8,  bg: "bg-purple-300" },
  { name: "Music",    count: 8,  bg: "bg-yellow-200" },
  { name: "Business", count: 8,  bg: "bg-zinc-300" },
  { name: "Food",     count: 8,  bg: "bg-rose-300" },
];

export const events: EventItem[] = [
  { id: "react-colombo", category: "Tech",     title: "React Colombo Meetup",       date: "FRI, 12 DEC · 6:00 PM", venue: "Trace Expert City, Colombo",  price: 1500, seatsLeft: 48,  bg: "bg-primary-100", icon: "tech"     },
  { id: "galle-photo",   category: "Workshop", title: "Galle Fort Photo Walk",      date: "SAT, 13 DEC · 7:00 AM", venue: "Clock Tower, Galle Fort",     price: 2500, seatsLeft: 6,   bg: "bg-yellow-200",  icon: "workshop" },
  { id: "kandy-drums",   category: "Music",    title: "Kandy Drummers Live",        date: "SAT, 13 DEC · 7:30 PM", venue: "Lakeside Hall, Kandy",        price: 3000, seatsLeft: 120, bg: "bg-purple-300",  icon: "music"    },
  { id: "startup-pitch", category: "Business", title: "Startup Pitch Night",        date: "TUE, 16 DEC · 6:30 PM", venue: "Innovation Hub, Colombo 03",  price: 0,    seatsLeft: 0,   bg: "bg-zinc-200",   icon: "business" },
  { id: "watercolour",   category: "Workshop", title: "Watercolour for Beginners",  date: "SAT, 20 DEC · 10:00 AM", venue: "Beach Road Studio, Negombo", price: 3500, seatsLeft: 14,  bg: "bg-yellow-200",  icon: "workshop" },
  { id: "jaffna-food",   category: "Food",     title: "Jaffna Food Festival",       date: "SUN, 21 DEC · 4:00 PM", venue: "Old Park, Jaffna",            price: 500,  seatsLeft: 300, bg: "bg-rose-200",    icon: "food"     },
  { id: "nodejs-study",  category: "Tech",     title: "Node.js Study Group",        date: "WED, 24 DEC · 6:00 PM", venue: "WSO2 Auditorium, Colombo 03", price: 0,    seatsLeft: 30,  bg: "bg-primary-100", icon: "tech"     },
  { id: "sunset-jazz",   category: "Music",    title: "Sunset Jazz on the Beach",   date: "SAT, 27 DEC · 5:30 PM", venue: "Unawatuna Beach, Galle",      price: 4000, seatsLeft: 9,   bg: "bg-purple-300",  icon: "music"    },
  { id: "pottery",       category: "Workshop", title: "Pottery Weekend",            date: "SUN, 28 DEC · 9:00 AM", venue: "Hill Studio, Kandy",          price: 5000, seatsLeft: 10,  bg: "bg-yellow-200",  icon: "workshop" },
];