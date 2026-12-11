import edourdo from "../assets/instructors/edourdo.jpg";
import luis from "../assets/instructors/luis1.jpg";
import luz from "../assets/instructors/luz.png";
import Rodolfo from "../assets/instructors/Rodolfo.jpeg";
import Sandra from "../assets/instructors/sandra2.jpeg";

// ==================================================
// INDEPENDENT CLASSES
// SINGLE SOURCE OF TRUTH
// ==================================================

export const independentClasses = [
  {
    id: "independent-luis-reparto-monday",
    day: "Monday",
    date: "Every Monday",
    time: "5:00 PM",
    dance: "Reparto",
    title: "Reparto",
    instructor: "Luis",
    drop: "$20",
    level: "Open Level",
    category: "Reparto",
    type: "independent",
    phone: "",
    instagram: "",
    description: "",
    video: "",
    image: luis,
  },
  {
    id: "independent-sandra-salsa-wednesday",
    day: "Wednesday",
    date: "Every Wednesday",
    time: "6:00 PM – 7:00 PM",
    dance: "Salsa On2",
    title: "Salsalogía Training",
    instructor: "Sandra",
    image: Sandra,
    level: "Open Level",
    category: "Salsa / Latin",
    type: "independent",
    phone: "",
    instagram: "",
    description:
      "An intensive Salsa On2 training focused on mambo footwork, fundamentals, timing, technique, styling, presence, expression, and joy. Each 4-week session builds choreography while keeping a strong focus on solid fundamentals.",
    video: "",
  },

  {
    id: "independent-rodolfo-rueda",
    day: "Thursday",
    date: "Every Thursday",
    time: "6:30 PM",
    dance: "Salsa Rueda de Casino",
    title: "Salsa Rueda de Casino",
    instructor: "Rodolfo",
    drop: "$15",
    level: "Open Level",
    category: "Salsa / Rueda",
    type: "independent",
    phone: "",
    instagram: "",
    description: "",
    video: "",
    image: Rodolfo,
  },

  {
    id: "independent-luz-twerk",
    day: "Friday",
    date: "Every Friday",
    time: "6:30 PM – 8:30 PM",
    dance: "Twerk",
    title: "Twerk",
    instructor: "Luz",
    drop: "$15",
    level: "Open Level",
    category: "Twerk",
    type: "independent",
    phone: "",
    instagram: "",
    description: "",
    video: "",
    image: luz,
  },

  {
    id: "independent-luis-reparto-sunday",
    day: "Sunday",
    date: "Every Sunday",
    time: "5:30 PM – 6:30 PM",
    dance: "Reparto",
    title: "Reparto",
    instructor: "Luis",
    drop: "$20",
    level: "Open Level",
    category: "Reparto",
    type: "independent",
    phone: "",
    instagram: "",
    description: "",
    video: "",
    image: luis,
  },

  {
    id: "independent-eduardo-hiphop",
    day: "Sunday",
    date: "Every Sunday",
    time: "6:30 PM – 7:30 PM",
    dance: "Hip-Hop",
    title: "Hip-Hop",
    instructor: "Eduardo",
    drop: "$15",
    level: "Open Level",
    category: "Hip-Hop",
    type: "independent",
    phone: "",
    instagram: "",
    description: "",
    video: "",
    image: edourdo,
  },

  {
    id: "independent-santi-afrodance",
    day: "Tuesday",
    date: "Every Tuesday",
    time: "7:00 PM",
    dance: "AfroDance",
    title: "AfroDance",
    instructor: "Santi",
    drop: "$15",
    monthly: "$40",
    level: "Open Level",
    category: "AfroDance",
    type: "independent",
    phone: "",
    instagram: "",
    description:
      "Join Santi every Tuesday at 7:00 PM for an energetic AfroDance class at Freedom Dance Studio! Explore African-inspired dance movements, improve your rhythm, coordination, and confidence while having fun. All levels are welcome. Drop-in $15 or monthly membership $40.",
    video: "",
    // image: santi,
  },
];

export default independentClasses;
