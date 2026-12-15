import { Guide } from "@/components/Guide";
export const metadata = {
  title: "Our story",
  description:
    "CoreBed began with a simple question. What makes a bed feel right for the person sleeping in it?",
  alternates: { canonical: "/about" },
};
export default function Page() {
  return (
    <Guide
      title={"Our story"}
      lead={
        "CoreBed began with a simple question. What makes a bed feel right for the person sleeping in it?"
      }
      topics={[
        [
          "A bed that fits your routine",
          "Some of us want crisp sheets and a light cover. Others like layers and a little more weight. We organize our guides around those choices so you can decide what belongs in your room.",
        ],
        [
          "Talk to us",
          "Tell us which part of choosing bedding feels confusing. Include your mattress measurements or the fabric you already enjoy.",
        ],
      ]}
    />
  );
}
