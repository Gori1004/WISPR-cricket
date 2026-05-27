import { createFileRoute } from "@tanstack/react-router";
import { AboutSection } from "../sections/AboutSection";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — WISPR Cricket" },
      { name: "description", content: "The world of cricket — built on heritage, made for the game." },
    ],
  }),
  component: () => <AboutSection />,
});
