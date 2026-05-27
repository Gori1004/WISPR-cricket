import { createFileRoute } from "@tanstack/react-router";
import { HandSection } from "../sections/HandSection";

export const Route = createFileRoute("/hand-stitched")({
  head: () => ({
    meta: [
      { title: "Hand Stitched — WISPR Cricket" },
      { name: "description", content: "Hand stitched cricket balls crafted with traditional techniques." },
    ],
  }),
  component: () => <HandSection />,
});
