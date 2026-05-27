import { createFileRoute } from "@tanstack/react-router";
import { MachineSection } from "../sections/MachineSection";

export const Route = createFileRoute("/machine-stitched")({
  head: () => ({
    meta: [
      { title: "Machine Stitched — WISPR Cricket" },
      { name: "description", content: "Machine stitched cricket balls built for every format." },
    ],
  }),
  component: () => <MachineSection />,
});
