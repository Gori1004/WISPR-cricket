import { createFileRoute } from "@tanstack/react-router";
import { TrainingSection } from "../sections/TrainingSection";

export const Route = createFileRoute("/training-balls")({
  head: () => ({
    meta: [
      { title: "Training Balls — WISPR Cricket" },
      { name: "description", content: "Training balls built to improve strength, technique and skill." },
    ],
  }),
  component: () => <TrainingSection />,
});
