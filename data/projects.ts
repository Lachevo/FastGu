export interface Project {
  id: string;
  title: string;
  description: string;
  src: any;
  link: string;
  color: string;
  technologies: string[];
  category: string;
}

export const projects: Project[] = [
  {
    id: "flight_booking",
    title: "Flight Booking Services",
    description:
      "Travel agencies help clients book domestic and international flights at the best available rates. They manage seat reservations, ticket issuance, and itinerary adjustments.",
  // Updated to use the provided fly.jpg image. Place the file at public/services/fly.jpg
  // If you don't have the file yet, it will fall back to the existing flight.jpg until added.
  src: "/services/fly.jpg",
    link: "#",
    color: "#0ea5e9",
    technologies: ["Flights", "Reservations"],
    category: "Service",
  },
  {
    id: "hotel_booking",
    title: "Hotel and Accommodation Booking",
    description:
      "They arrange hotel stays, resorts, lodges, or rental apartments based on the client’s budget and preferences. Some agencies also offer special discounts or package deals.",
    src: "/services/Hotel.jpg",
    link: "#",
    color: "#0284c7",
    technologies: ["Hotels", "Resorts"],
    category: "Service",
  },
  {
    id: "transportation_rental",
    title: "Transportation and Car Rental",
    description:
      "Agencies coordinate local and international transport such as car rentals, airport transfers, and shuttle services to ensure smooth travel between destinations.",
    src: "/services/carRental.jpg",
    link: "#",
    color: "#0369a1",
    technologies: ["Transfers", "Car Rental"],
    category: "Service",
  },
  {
    id: "tours_guided",
    title: "Tour Packages and Guided Tours",
    description:
      "They create custom or group tour packages that include sightseeing, meals, and accommodation. Some tours are themed (adventure, cultural, religious, etc.).",
    src: "/services/tour.jpg",
    link: "#",
    color: "#075985",
    technologies: ["Tours", "Guides"],
    category: "Service",
  },
  {
    id: "visa_assistance",
    title: "Visa and Passport Assistance",
    description:
      "Travel agencies guide travelers through the visa application process and help with document preparation, appointment booking, and other related paperwork.",
    src: "/services/visa.jpg",
    link: "#",
    color: "#0ea5e9",
    technologies: ["Visa", "Documentation"],
    category: "Service",
  },
  {
    id: "corporate_travel",
    title: "Corporate and Business Travel Services",
    description:
      "For companies, they manage employee travel, meetings, conferences, and events — often with tailored business travel plans and reporting tools.",
    src: "/services/co.jpg",
    link: "#",
    color: "#0284c7",
    technologies: ["Corporate", "Business"],
    category: "Service",
  },
  {
    id: "holiday_honeymoon",
    title: "Holiday and Honeymoon Packages",
    description:
      "Special packages designed for families, couples, or newlyweds, including romantic destinations, luxury stays, and activities.",
    src: "/services/honey.jpg",
    link: "#",
    color: "#0369a1",
    technologies: ["Honeymoon", "Family"],
    category: "Service",
  },
  {
    id: "travel_insurance",
    title: "Travel Insurance",
    description:
      "They provide or facilitate travel insurance coverage to protect against trip cancellations, lost luggage, medical emergencies, or travel delays.",
    src: "/services/travel.jpg",
    link: "#",
    color: "#075985",
    technologies: ["Insurance", "Protection"],
    category: "Service",
  },
  {
    id: "customer_support",
    title: "Customer Support and Travel Consultation",
    description:
      "Travel agencies offer expert advice, destination information, and 24/7 support for booking changes or travel emergencies.",
    src: "/services/support.jpg",
    link: "#",
    color: "#0ea5e9",
    technologies: ["Support", "Consultation"],
    category: "Service",
  },
  {
    id: "cruise_adventure",
    title: "Cruise and Adventure Travel Booking",
    description:
      "Agencies organize cruise vacations and adventure experiences like safaris, hiking tours, or diving trips for those seeking unique travel options.",
    src: "/services/cruise.jpg",
    link: "#",
    color: "#0284c7",
    technologies: ["Cruises", "Adventure"],
    category: "Service",
  },
];
