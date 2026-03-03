import type { Metadata } from "next";
import { ContactForm } from "@/components/sections/ContactForm";

export const metadata: Metadata = {
    title: "Contact Us | Request Bulk Quote | Real Hygiene Pvt. Ltd.",
    description:
        "Contact Real Hygiene for bulk medical bandage inquiries, export pricing, clinical specifications, and documentation support. We export from Mahesana, Gujarat to hospitals worldwide.",
};

export default function ContactPage() {
    return (
        <main className="pt-24 min-h-screen bg-surface">
            <ContactForm />
        </main>
    );
}
