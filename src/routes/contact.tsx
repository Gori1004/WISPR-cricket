import { createFileRoute } from "@tanstack/react-router";
import { ContactSection } from "../sections/ContactSection";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — WISPR Cricket" },
      { name: "description", content: "Get in touch with the WISPR Cricket team." },
    ],
  }),
  component: () => <ContactSection />,
});
