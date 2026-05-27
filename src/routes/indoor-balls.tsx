import { createFileRoute } from "@tanstack/react-router";
import { IndoorSection } from "../sections/IndoorSection";

export const Route = createFileRoute("/indoor-balls")({
  head: () => ({
    meta: [
      { title: "Indoor Balls — WISPR Cricket" },
      { name: "description", content: "Precision indoor cricket balls engineered to perform." },
    ],
  }),
  component: () => <IndoorSection />,
});
