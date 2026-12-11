import bachaZoukWeekender from "../assets/instructors/bachazouk.webp";
import freedom from "../assets/instructors/freedom.png";
import ana from "../assets/instructors/ana.jpeg";

// ==========================================
// ALL EVENTS
// ==========================================

const allEvents = [
  {
    id: 1,

    eventStart: "2026-12-05",
    eventEnd: "2026-12-06",

    day: "Saturday – Sunday",
    date: "December 5–6, 2026",

    type: "WEEKEND INTENSIVE",
    title: "Las Vegas BachaZouk Weekender",

    subtitle: "Last Weekender for 2026 at Freedom Dance Studio!",

    instructor: "Guest BachaZouk Artists",

    category: "BachaZouk",

    time: "December 5–6, 2026",
    duration: "2 Days",
    level: "To Be Announced",

    location: "Freedom Dance Studio",
    address: "3110 E. Sunset Rd., Suite C, Las Vegas, NV 89120",

    image: bachaZoukWeekender,
    imageFit: "contain",

    schedule: [],

    price: "$99 Early Bird",
    regularPrice: "$129",

    earlyBirdDeadline: "2026-12-03T23:59:00-08:00",

    priceDetails:
      "Early Bird Full Pass: $99 (Ends December 3 at 11:59 PM) • Regular Full Pass: $129",

    stylingPrices: null,

    highlight: "LAST WEEKENDER OF 2026!",

    announcement:
      "Our final dance weekender of 2026 at Freedom Dance Studio. Don't miss it!",

    description:
      "Get ready for the LAS VEGAS BACHAZOUK WEEKENDER, December 5–6, 2026! Freedom Dance Company proudly presents the LAST WEEKENDER OF 2026 at Freedom Dance Studio! Join us for two exciting days dedicated exclusively to BachaZouk. Experience connection, creativity, musicality, technique, and partnerwork while learning from our guest artists. This is your final opportunity to experience a Freedom Dance Studio weekender in 2026! Take advantage of our Early Bird Full Pass for only $99 before December 3 at 11:59 PM. Regular Full Pass: $129. Workshop schedules and additional details will be announced soon. DON'T MISS IT!",

    button: "Get Your Pass",

    showInHero: true,
    featured: true,

    url: "weekend",
  },

  // ==========================================
  // CHRISTMAS DINNER
  // ==========================================

  {
    id: 2,

    eventStart: "2026-12-20",
    eventEnd: "2026-12-20",

    day: "Sunday",
    date: "December 20, 2026",

    type: "LIVE CONCERT",
    title: "Christmas Dinner",

    instructor: "Freedom Live Band",

    category: "Live Music / Jazz / Latin / Swing / Big Band",

    time: "5:00 PM",
    duration: "Live Concert",
    level: "Open to Everyone",

    location: "Viva Tequila Vegas, 891 DeMarco Dr, Henderson, NV",

    image: freedom,
    imageFit: "contain",

    rehearsal: {
      day: "Saturday, December 12 and Saturday, December 19",
      time: "6:00 PM – 8:00 PM",
      location: "Freedom Dance Studio",
      description:
        "Two rehearsals for participating musicians. Contact Steven to get the printed music for your instrument.",
    },

    price: "$20 Advance",
    regularPrice: "$40 at the Door",

    priceDetails:
      "$20 per person through Thursday, December 17 at 5:00 PM Las Vegas time • $40 at the door",

    description:
      "Join us for Christmas Dinner with the Freedom Live Band on Sunday, December 20, 2026, at 5:00 PM at Viva Tequila Vegas. Come listen to live jazz, Latin music, swing, and big band classics, grab a bite and a drink, and dance with us! Bring your friends and family to celebrate the holidays. Text Stevenson at (725) 724-0962 for advance tickets.",

    button: "Get Your Tickets",

    showInHero: true,
    featured: true,

    url: "band",
  },

  // ==========================================
  // TRADITIONAL BACHATA WORKSHOP
  // ==========================================

  {
    id: 3,

    eventStart: "2026-12-13",
    eventEnd: "2026-12-13",

    day: "Sunday",
    date: "December 13, 2026",

    type: "DANCE WORKSHOP",

    title: "Traditional Bachata Workshop with Anya",

    instructor: "Anya",

    category: "Traditional Bachata / Dominican Bachata",

    time: "3:00 PM – 5:00 PM",

    duration: "2 Hours",

    level: "Beginner Friendly",

    location:
      "Freedom Dance Studio – 3110 E Sunset Rd, Suite C, Las Vegas, NV 89120",

    image: ana,
    imageFit: "contain",

    schedule: [
      {
        id: 1,

        title: "Fundamentals and Basic Movements",

        time: "3:00 PM – 4:00 PM",

        duration: "1 Hour",

        instructor: "Anya",

        level: "Beginner Friendly",

        price: "$20",

        description:
          "Learn the foundations of traditional Dominican Bachata, including basic steps, rhythm, footwork, and fundamental movements.",
      },
      {
        id: 2,

        title: "Traditional Bachata Partner Work",

        time: "4:00 PM – 5:00 PM",

        duration: "1 Hour",

        instructor: "Anya",

        level: "Beginner Friendly",

        price: "$20",

        description:
          "Develop your partner dancing skills through traditional Bachata movements, connection, and lead and follow techniques.",
      },
    ],

    price: "$35 Early Sign-Up",

    regularPrice: "$20 Per Class",

    priceDetails:
      "Early Sign-Up: $35 for both workshops • Single Workshop: $20 per class",

    description:
      "Discover the roots of Bachata at Freedom Dance Studio! Join Anya on Sunday, December 13, 2026, for an exciting two-hour Traditional Bachata Workshop. Explore the fundamentals, basic movements, rhythm, footwork, and partner work of Dominican Bachata. This beginner-friendly experience is perfect for anyone looking to start their dance journey or strengthen their traditional Bachata foundations. Take advantage of our early sign-up special and enjoy both workshops for only $35, or attend a single workshop for $20. Come learn, connect, and experience the beauty and culture of traditional Bachata with us!",

    button: "Register Now",

    showInHero: true,
    featured: true,

    url: "traditional-bachata",
  },
];

// ==========================================
// AUTOMATIC EVENT EXPIRATION SYSTEM
// ==========================================

const TIME_ZONE = "America/Los_Angeles";

// Get the current date in Las Vegas.
// Always returns YYYY-MM-DD.

export const getLasVegasDate = (date = new Date()) => {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(date);

  const year = parts.find((part) => part.type === "year").value;
  const month = parts.find((part) => part.type === "month").value;
  const day = parts.find((part) => part.type === "day").value;

  return `${year}-${month}-${day}`;
};

// ==========================================
// CHECK IF AN EVENT HAS EXPIRED
// ==========================================

export const isEventExpired = (event) => {
  const today = getLasVegasDate();

  const endDate = event.eventEnd || event.eventStart;

  if (!endDate) return true;

  return endDate < today;
};

// ==========================================
// GET ACTIVE AND UPCOMING EVENTS
// ==========================================

export const getUpcomingEvents = () => {
  return allEvents
    .filter((event) => !isEventExpired(event))
    .sort((a, b) => a.eventStart.localeCompare(b.eventStart));
};

// ==========================================
// GET FEATURED EVENTS
// ==========================================

export const getFeaturedEvents = () => {
  return getUpcomingEvents().filter((event) => event.featured === true);
};

// ==========================================
// GET HERO EVENTS
// ==========================================

export const getHeroEvents = () => {
  return getUpcomingEvents().filter((event) => event.showInHero === true);
};

// ==========================================
// GET EVENT BY ID
// ==========================================

export const getEventById = (id) => {
  return getUpcomingEvents().find((event) => String(event.id) === String(id));
};

// ==========================================
// GET EVENT BY URL
// ==========================================

export const getEventByUrl = (url) => {
  return getUpcomingEvents().find((event) => event.url === url);
};

// ==========================================
// MAIN EXPORTS
// ==========================================
// Only active and upcoming events are exported.
// Expired events will not appear in these arrays.
// Existing website imports remain compatible.
// ==========================================

export const events = getUpcomingEvents();

export const featuredEvents = getFeaturedEvents();

export const heroEvents = getHeroEvents();

export default events;
