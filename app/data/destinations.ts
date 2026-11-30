export interface Destination {
  id: string;
  location: string;
  title: string;
  description: string;
  image: string;
  duration?: string;
  link?: string;
}

export const destinationsData: Destination[] = [
  {
    id: "1",
    location: "VARANSI - UTTAR PRADESH",
    title: "Varanasi Ghats: Sunrise Boat Ride & Ganga Aarti Guide",
    description:
      "Explore the Varanasi Ghats: enjoy a sunrise boat ride on the Ganges, watch the evening Ganga Aarti at Dashashwamedh Ghat and discover ancient traditions.",
    image:
      "https://res.cloudinary.com/df4axdsuf/image/upload/v1786524474/gurth-bramall-stb2vJYb_es-unsplash.jpg_y3rhpn.jpg",
    duration: "0:18",
    link: "/packages",
  },
  {
    id: "2",
    location: "LEH - LADAKH",
    title: "Leh Ladakh Tour: Pangong Lake, Nubra Valley & More",
    description:
      "Discover Leh Ladakh's rugged mountains, winding roads and vast valleys. Explore Pangong Lake, Nubra Valley and plan your ultimate adventure.",
    image:
      "https://res.cloudinary.com/df4axdsuf/image/upload/v1786524460/vamshi-vangapally-fH-BSvYeX5g-unsplash.jpg_wm3hp5.jpg",
    duration: "0:18",
    link: "/packages",
  },
  {
    id: "3",
    location: "LAKSHADWEEP - INDIA",
    title: "Which Lakshadweep Island Has the Best Beach?",
    description:
      "Compare Agatti, Bangaram and Kadmat for white sand, snorkeling and stay options, plus how to get your Lakshadweep permit",
    image:
      "https://res.cloudinary.com/df4axdsuf/image/upload/v1786524462/margo-evardson-s86oSsYUxOY-unsplash.jpg_w96qhq.jpg",
    duration: "0:18",
    link: "/packages",
  },
  {
    id: "4",
    location: "SPITI VALLEY - HIMACHAL PRADESH",
    title: "Is Spiti Valley Worth Visiting? What to Expect",
    description:
      "Cold desert, mud-brick villages and monasteries with almost no crowds. Find out who Spiti suits, what it costs and what to pack.",
    image:
      "https://res.cloudinary.com/df4axdsuf/image/upload/v1786524476/yasser-mir-WSOE5jOtJY4-unsplash.jpg_tifgtz.jpg",
    duration: "0:18",
    link: "/packages",
  },
  {
    id: "5",
    location: "GULMARG - JAMMU & KASHMIR",
    title: "Gulmarg in Winter: Skiing, Gondola & Snow Guide",
    description:
      "Gulmarg turns into Kashmir's ski capital between December and March. Ride the Gondola to Apharwat Peak, hit the slopes, and base yourself 50 km from Srinagar.",
    image:
      "https://res.cloudinary.com/df4axdsuf/image/upload/v1786524479/darshan-chudasama-v1oGBUnXVDs-unsplash.jpg_y18qie.jpg",
    duration: "0:18",
    link: "/packages",
  },
  {
  id: "6",
  location: "RISHIKESH - UTTARAKHAND",
  title: "Rishikesh Boating: Rates, Timings & Best Spots",
  description:
    "A boat ride in Rishikesh usually runs from Ram Jhula to Laxman Jhula and takes about 30 minutes. Check the best time to go, what it costs and where to board.",
  image:
    "https://res.cloudinary.com/df4axdsuf/image/upload/v1786524468/vince-fleming-jmwlyZDxu80-unsplash.jpg_zuhpiy.jpg",
  duration: "0:18",
  link: "/packages",
},
];
