import hotelImg from "../assets/market/hospitalitySeo/img1.avif";
import clinicImg from "../assets/market/healthseo/img1.avif";
import homeServicesImg from "../assets/market/automobileHome/technician-working.avif";
import furnitureImg from "../assets/market/automobileHome/furniture.avif";

// Sample projects shown on the Portfolio page and the home page "Our Latest Projects" section.
// These are illustrative examples only; none has a live link.
export const projects = [
    {
        id: 1,
        slug: "boutique-hotel-booking-platform",
        title: "Boutique Hotel Booking Platform",
        shortDesc: "Room booking and guest management system",
        image: hotelImg,
        description:
            "A direct booking platform for a group of boutique hotels. Guests can check room availability, compare rates, and book securely, while hotel staff manage rooms, pricing, reservations, and guest requests from a single dashboard.",
        client: "Sample Client",
        featured: true,
        technologies: ["React", "Node.js", "Express.js", "MongoDB", "Stripe"],
        whyTech: [
            "React for a fast, app-like booking experience",
            "Node.js and Express.js for real-time room availability APIs",
            "MongoDB for flexible room, rate, and reservation data",
            "Stripe for secure deposits and payments"
        ],
        specifications: [
            "Room search with live availability calendar",
            "Seasonal pricing and promo codes",
            "Front desk and admin dashboards",
            "Email booking confirmations and reminders",
            "Occupancy and revenue reports",
            "Mobile responsive design"
        ],
        liveLink: "",
    },

    {
        id: 2,
        slug: "healthcare-clinic-portal",
        title: "Healthcare Clinic Portal",
        shortDesc: "Patient appointments and records portal",
        image: clinicImg,
        description:
            "A patient portal for a group of outpatient clinics. Patients can book appointments, fill in intake forms online, and view visit summaries, while clinic staff manage schedules, doctors, and patient communication through a secure admin panel.",
        client: "Sample Client",
        featured: true,
        technologies: ["React", "Node.js", "PostgreSQL", "Tailwind CSS"],
        whyTech: [
            "React for an accessible, easy-to-use patient interface",
            "Node.js for secure appointment and records APIs",
            "PostgreSQL for reliable relational patient data",
            "Tailwind CSS for a clean, consistent UI"
        ],
        specifications: [
            "Online appointment booking by doctor and location",
            "Digital intake and consent forms",
            "Role-based access for patients, doctors, and staff",
            "Appointment reminders and notifications",
            "Admin dashboard with daily schedules",
            "Responsive design for mobile and desktop"
        ],
        liveLink: "",
    },

    {
        id: 3,
        slug: "home-services-marketplace",
        title: "Home Services Marketplace",
        shortDesc: "Platform connecting homeowners with local pros",
        image: homeServicesImg,
        description:
            "A marketplace where homeowners can find, compare, and book local service professionals such as plumbers, electricians, and cleaners. Providers manage their profiles, availability, and quotes, and customers can leave reviews after each job.",
        client: "Sample Client",
        featured: true,
        technologies: ["Next.js", "Node.js", "MongoDB", "Google Maps API", "Tailwind CSS"],
        whyTech: [
            "Next.js for SEO-friendly service and location pages",
            "Node.js APIs for bookings, quotes, and messaging",
            "MongoDB for flexible provider and job data",
            "Google Maps API for location-based search"
        ],
        specifications: [
            "Search providers by service and location",
            "Quote requests and online booking",
            "Provider profiles with ratings and reviews",
            "In-app messaging between customers and providers",
            "Admin panel for provider verification",
            "Mobile responsive design"
        ],
        liveLink: "",
    },

    {
        id: 4,
        slug: "furniture-ecommerce-store",
        title: "Furniture E-Commerce Store",
        shortDesc: "Online furniture and home decor store",
        image: furnitureImg,
        description:
            "An online store for a furniture and home decor brand, with product pages for sofas, tables, lighting, and decor. Customers can filter by room, style, and price, and the owner manages products, inventory, orders, and delivery slots from an admin dashboard.",
        client: "Sample Client",
        featured: false,
        technologies: ["React", "Node.js", "Express.js", "MongoDB", "Stripe"],
        whyTech: [
            "React for fast product browsing and checkout",
            "Node.js and Express.js for order and inventory APIs",
            "MongoDB for product catalog and order history",
            "Stripe for secure online payments"
        ],
        specifications: [
            "Product catalog with room, style, and price filters",
            "Delivery slot booking at checkout",
            "Secure checkout and payment integration",
            "Order tracking and email notifications",
            "Admin dashboard with sales reports",
            "SEO optimized product pages"
        ],
        liveLink: "",
    },
];
