import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact — Subash Chaudhary",
  description:
    "Have a project in mind? Send an inquiry to Subash Chaudhary — IT Support Specialist & Web Developer based in Kathmandu, Nepal.",
  alternates: { canonical: "/contact" },
};

export default function ContactLayout({ children }: LayoutProps<"/contact">) {
  return <>{children}</>;
}
