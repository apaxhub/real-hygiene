// ============================================================
//  REAL HYGIENE – Single Source of Truth Data Layer
// ============================================================

export const siteConfig = {
    brandName: "Real Hygiene",
    tagline: "Sterile Medical & Orthopedic Supplies Manufacturer",
    subtext: "Quality Surgical & Wound Care Products from Mahesana, Gujarat",
    description:
        "Real Hygiene Pvt. Ltd. is a dependable source of sterile medical bandages and orthopedic/surgical dressings for healthcare facilities and international distributors seeking quality and consistency. Operating since the early 2000s in GIDC Ranasan, Vijapur.",
    location: {
        city: "Vijapur",
        district: "Mahesana",
        state: "Gujarat",
        country: "India",
        pincode: "382028",
        nearBy: "Gujarat",
        address: "D-246/247, GIDC Ranasan, Ta-Vijapur, Dist. Mehsana, Gujarat - 382028, India",
    },
    contact: {
        phone: "+91-2763-2284413",
        email: "contact@realhygiene.com",
        whatsapp: "+91-2763-2284413",
    },
    social: {
        linkedin: "#",
        instagram: "#",
        facebook: "#",
    },
};

export const products = [
    {
        slug: "plaster-of-paris-bandage",
        name: "Plaster of Paris Bandage",
        description: "Fast setting time with low skin irritation risks. Moisture-proof packaging for bulk export orders.",
        items: ["Fast Setting", "Low Irritation", "Moisture-Proof Packaging"],
        seoKeywords: ["export surgical bandages", "bulk orthopedic bandage supplier", "sterile medical dressing exporter"],
        color: "bg-surface",
        accent: "#E4E4E7",
        image: "/assets/products/product-pop.png",
    },
    {
        slug: "elastic-adhesive-bandage",
        name: "Elastic Adhesive Bandage",
        description: "Breathable with uniform porosity. Suitable for mobile support and surgical applications.",
        items: ["Breathable", "Uniform Porosity", "Surgical Applications"],
        seoKeywords: ["medical bandage manufacturer India", "orthopedic dressing exporter Gujarat", "bulk elastic adhesive bandage export"],
        color: "bg-surface",
        accent: "#E4E4E7",
        image: "/assets/products/product-elastic.png",
    },
    {
        slug: "chlorhexidine-gauze-dressing",
        name: "Chlorhexidine Gauze Dressing",
        description: "Non-adherent antiseptic dressing engineered for burns, bed sores and skin grafts.",
        items: ["Non-Adherent", "Antiseptic", "Burn & Graft Care"],
        seoKeywords: ["sterile surgical supplies supplier India", "chlorhexidine gauze dressing bulk", "antiseptic dressings exporter"],
        color: "bg-surface",
        accent: "#E4E4E7",
        image: "/assets/products/product-chlorhexidine.png",
    },
    {
        slug: "cotton-crepe-bandage",
        name: "Cotton Crepe Bandage",
        description: "High stretch, pressure support and breathable cotton construction. Clinically accepted for rehabilitation.",
        items: ["High Stretch", "Pressure Support", "Breathable Cotton"],
        seoKeywords: ["cotton crepe bandage manufacturer", "rehabilitation supports India", "hospital medical supplies"],
        color: "bg-surface",
        accent: "#E4E4E7",
        image: "/assets/products/product-crepe.png",
    },
    {
        slug: "eye-pad-combine-dressing",
        name: "Eye Pad & Combine Dressing",
        description: "Sterile absorbent cotton pads and dressings essential for post-operative care and clinical protection.",
        items: ["Sterile Absorbent", "Post-Operative Care", "Clinical Protection"],
        seoKeywords: ["sterile eye pad manufacturer", "combine dressing exporter", "post-operative care supplies"],
        color: "bg-surface",
        accent: "#E4E4E7",
        image: "/assets/products/product-eyepad.png",
    },
    {
        slug: "iv-cannula-fixator",
        name: "I.V. Cannula Fixator",
        description: "Convenient grip and circulation-friendly design to secure IV cannulas safely and comfortably.",
        items: ["Circulation-Friendly", "Convenient Grip", "Secure Fixation"],
        seoKeywords: ["iv cannula fixator supplier", "medical consumables export", "hospital dressing export supplier"],
        color: "bg-surface",
        accent: "#E4E4E7",
        image: "/assets/products/product-cannula.png",
    }
];

export const certifications = [
    {
        name: "Clinical Grade & Sterile Tested",
        fullName: "Hygienic Manufacturing & Quality Control",
        icon: "ShieldCheck",
        image: "/assets/certifications/cert-1.png"
    },
];

export const exportMarkets = [
    { name: "UAE", region: "Middle East", location: [23.4241, 53.8478], size: 0.05, flag: "🇦🇪" },
    { name: "Saudi Arabia", region: "Middle East", location: [23.8859, 45.0792], size: 0.05, flag: "🇸🇦" },
    { name: "Kenya", region: "Africa", location: [-1.2921, 36.8219], size: 0.05, flag: "🇰🇪" },
    { name: "Nigeria", region: "Africa", location: [9.0820, 8.6753], size: 0.05, flag: "🇳🇬" },
    { name: "Bangladesh", region: "South Asia", location: [23.6850, 90.3563], size: 0.05, flag: "🇧🇩" },
    { name: "Sri Lanka", region: "South Asia", location: [7.8731, 80.7718], size: 0.05, flag: "🇱🇰" },
    { name: "Vietnam", region: "Southeast Asia", location: [14.0583, 108.2772], size: 0.05, flag: "🇻🇳" },
    { name: "Poland", region: "Eastern Europe", location: [51.9194, 19.1451], size: 0.05, flag: "🇵🇱" },
    { name: "Romania", region: "Eastern Europe", location: [45.9432, 24.9668], size: 0.05, flag: "🇷🇴" },
];

export const whyChooseUs = [
    {
        title: "Sterile & Clinical Grade",
        description: "Focus on absolute sterility, clinical performance and product reliability in every batch.",
        icon: "ShieldCheck",
    },
    {
        title: "Bulk Export Ready",
        description: "Serving hospitals, clinics, and healthcare distributors across the Middle East, Africa, Asia, and beyond.",
        icon: "Globe",
    },
    {
        title: "Established Manufacturing",
        description: "Decades-long experience with facility credibility located in GIDC Ranasan, Mahesana.",
        icon: "Factory",
    },
    {
        title: "Dependable Supplier",
        description: "We are a trusted source for essential wound care materials, backed by professional quality checks.",
        icon: "Handshake",
    },
];

export const exportProcess = [
    { step: 1, title: "Precision Manufacturing", description: "Hygienic and standardized production of bandages and dressings." },
    { step: 2, title: "Sterility Assurance", description: "Rigorous clinical testing to ensure safety, breathability, and reliable performance." },
    { step: 3, title: "Medical-Grade Packaging", description: "Secure packaging tailored for bulk shipping to maintain absolute sterility." },
    { step: 4, title: "Customs & Documentation", description: "Providing full regulatory and compliance documentation for global distributors." },
    { step: 5, title: "Global Logistics", description: "Dependable supply chain execution for uninterrupted hospital procurement." },
];

export const blogPosts = [
    {
        title: "Best Practices in Sterile Wound Care Sourcing",
        category: "Insights",
        date: "Jan 2024",
        excerpt: "How procurement teams prioritize uniform porosity and skin-friendly materials.",
    },
    {
        title: "Our Quality Control Manufacturing Process",
        category: "Quality",
        date: "Feb 2024",
        excerpt: "A look inside the rigorous quality checks behind our orthopedic bandages.",
    },
    {
        title: "Meeting Bulk Hospital Demands Globally",
        category: "Export",
        date: "Mar 2024",
        excerpt: "How Real Hygiene acts as a dependable supplier to international healthcare buyers.",
    },
    {
        title: "Choosing the Right Plaster of Paris Delivery",
        category: "Guide",
        date: "Mar 2024",
        excerpt: "Essential clinical criteria for fast-setting and durable fracture management.",
    },
];

