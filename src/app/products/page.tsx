"use client";

import { motion } from "framer-motion";
import { products, siteConfig } from "@/data/siteData";
import { SEOTextBlock } from "@/components/sections/SEOTextBlock";
import Image from "next/image";

export default function ProductsPage() {
    return (
        <main className="pt-24 bg-bg min-h-screen">

            {/* Minimal Typography & Editorial Hero Section */}
            <section className="relative px-4 md:px-8 py-16 md:py-24 z-10 border-b border-border">
                <div className="container mx-auto max-w-7xl">
                    <div className="flex flex-col lg:flex-row gap-12 lg:gap-24 items-center">
                        {/* Text Content */}
                        <div className="w-full lg:w-1/2">
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8 }}
                            >
                                <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary/5 border border-primary/20 rounded-full mb-8">
                                    <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                                    <span className="text-[10px] font-bold tracking-widest text-primary uppercase">Product Catalog</span>
                                </div>

                                <h1 className="text-5xl md:text-6xl lg:text-[80px] font-black text-fg mb-8 tracking-tighter leading-[0.9] font-ibm">
                                    Sterile. <br /> Clinical. <br />
                                    <span className="text-primary italic font-medium">Quality.</span>
                                </h1>

                                <p className="text-muted text-lg md:text-xl leading-relaxed max-w-lg border-l-2 border-primary/30 pl-6">
                                    Engineered for safety and clinical performance. Discover our range of medical bandages, surgical dressings, and orthopedic supports designed for global healthcare procurement.
                                </p>
                            </motion.div>
                        </div>

                        {/* Image Content */}
                        <div className="w-full lg:w-1/2 relative">
                            {/* Decorative background blur to add visual interest */}
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-primary/10 rounded-full blur-[100px] pointer-events-none -z-10" />

                            <motion.div
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.8, delay: 0.2 }}
                                className="relative aspect-square md:aspect-[4/3] w-full rounded-[3rem] overflow-hidden border border-border shadow-soft bg-surface z-10"
                            >
                                <Image
                                    src="/assets/products/product-pop.png"
                                    alt="Sterile Medical Supplies"
                                    fill
                                    className="object-cover"
                                    priority
                                />
                                <div className="absolute inset-0 bg-primary/5 mix-blend-color" />
                            </motion.div>
                        </div>
                    </div>
                </div>

                {/* Scroll Down Indicator */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.5, duration: 1 }}
                    className="absolute bottom-4 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-none"
                >
                    <span className="text-[9px] font-bold tracking-[0.3em] text-muted uppercase">Scroll to Discover</span>
                    <motion.div
                        animate={{ y: [0, 8, 0] }}
                        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                        className="w-5 h-8 border border-muted/50 rounded-full flex justify-center py-1.5"
                    >
                        <span className="w-1 h-1.5 bg-primary/60 rounded-full" />
                    </motion.div>
                </motion.div>
            </section>

            {/* Static Editorial Catalog Layout */}
            <section className="bg-bg relative z-20 py-24 md:py-32 overflow-hidden">
                <div className="container mx-auto px-4 md:px-8 max-w-7xl relative z-10 space-y-32 md:space-y-48">
                    {products.map((cat, idx) => {
                        const isEven = idx % 2 === 0;
                        const encodedMessage = encodeURIComponent(`Hello Real Hygiene, I am interested in inquiring about your bulk export rates for ${cat.name}. Please share product specs and container pricing.`);
                        const whatsappLink = `https://wa.me/${siteConfig.contact.whatsapp.replace(/[^0-9]/g, '')}?text=${encodedMessage}`;

                        return (
                            <div key={cat.slug} id={cat.slug} className="scroll-mt-32">
                                <div className={`flex flex-col lg:flex-row items-center gap-12 lg:gap-0 ${!isEven ? 'lg:flex-row-reverse' : ''}`}>

                                    {/* Large Image Block */}
                                    <div className="w-full lg:w-3/5">
                                        <motion.div
                                            initial={{ opacity: 0, y: 40 }}
                                            whileInView={{ opacity: 1, y: 0 }}
                                            viewport={{ once: true, margin: "-100px" }}
                                            transition={{ duration: 0.8 }}
                                            className="relative aspect-[4/3] w-full rounded-[3rem] overflow-hidden border border-border bg-surface block"
                                        >
                                            <Image
                                                src={cat.image}
                                                alt={cat.name}
                                                fill
                                                className="object-cover hover:scale-105 transition-transform duration-1000"
                                            />
                                        </motion.div>
                                    </div>

                                    {/* Overlapping Content Block (Editorial Style) */}
                                    <div className={`w-full lg:w-2/5 flex flex-col justify-center ${isEven ? 'lg:-ml-20' : 'lg:-mr-20'} z-10`}>
                                        <motion.div
                                            initial={{ opacity: 0, x: isEven ? 40 : -40 }}
                                            whileInView={{ opacity: 1, x: 0 }}
                                            viewport={{ once: true, margin: "-100px" }}
                                            transition={{ duration: 0.8, delay: 0.2 }}
                                            className="bg-surface/95 backdrop-blur-xl border border-border shadow-2xl rounded-[2.5rem] p-8 md:p-12 relative overflow-hidden"
                                        >
                                            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-[100px] pointer-events-none" />

                                            <p className="text-[10px] font-bold tracking-widest text-primary uppercase mb-6 inline-block bg-primary/5 px-4 py-1.5 rounded-full border border-primary/20">
                                                0{idx + 1} // Clinical Supply
                                            </p>

                                            <h2 className="text-3xl md:text-5xl font-black text-fg mb-6 tracking-tight font-ibm">
                                                {cat.name}
                                            </h2>

                                            <p className="text-muted text-lg leading-relaxed mb-8">
                                                {cat.description}
                                            </p>

                                            <div className="mb-10">
                                                <p className="text-[10px] font-bold tracking-widest text-fg/80 uppercase mb-4">Key Specifications</p>
                                                <div className="flex flex-wrap gap-2">
                                                    {cat.items.map((item: string) => (
                                                        <span key={item} className="text-sm font-semibold text-fg bg-bg px-4 py-2 border border-border rounded-xl shadow-sm">
                                                            {item}
                                                        </span>
                                                    ))}
                                                </div>
                                            </div>

                                            {/* Static CTA Button */}
                                            <div className="pt-8 border-t border-border">
                                                <a
                                                    href={whatsappLink}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="inline-flex items-center justify-center gap-3 bg-[#25D366] text-white font-bold px-8 py-4 rounded-full shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 w-full sm:w-auto"
                                                >
                                                    <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M12.031 0C5.383 0 0 5.383 0 12.031c0 2.124.553 4.195 1.604 6.02L.053 24l6.105-1.603A11.97 11.97 0 0012.031 24c6.648 0 12.031-5.383 12.031-12.031C24.062 5.383 18.679 0 12.031 0zm3.832 17.15c-.161.455-.935.845-1.309.893-.374.048-.828.161-2.903-.701-2.497-1.037-4.103-3.6-4.23-3.771-.128-.171-1.01-1.341-1.01-2.559 0-1.218.636-1.817.866-2.074.23-.257.498-.321.664-.321.166 0 .332 0 .476.006.15.006.353-.059.551.417.203.487.695 1.694.755 1.811.059.117.096.256.016.417-.08.16-.123.256-.241.395-.118.14-.246.305-.353.417-.118.118-.246.246-.112.476.134.23 1.54 2.898 3.528 2.624.182-.026.257-.026.353-.133.096-.107.417-.487.524-.653.107-.166.214-.14.364-.086.15.053 1.106.524 1.294.62.187.096.315.14.364.214.048.075.048.428-.113.883z" /></svg>
                                                    <span>Inquire on WhatsApp</span>
                                                </a>
                                            </div>
                                        </motion.div>
                                    </div>

                                </div>
                            </div>
                        );
                    })}
                </div>
            </section>

            <SEOTextBlock
                title="Strict Sterility & Medical-Grade Manufacturing"
                content="Our product catalog represents the cutting-edge of Indian medical manufacturing. Every bandage and dressing shipped by Real Hygiene Pvt. Ltd. is processed in a facility adhering to strict quality control, ISO 9001 GMP, and Schedule-M standards. Our manufacturing infrastructure in Gujarat allows us to ensure uniform porosity, absolutely hygienic conditions, and bulk capabilities, offering direct-factory supply for hospitals and distributors globally."
                className="py-24 bg-surface border-t border-border"
            />

        </main>
    );
}
