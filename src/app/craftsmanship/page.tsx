import { Guide } from "@/components/Guide";
export const metadata = {
  title: "A guide to a comfortable bed",
  description:
    "Start with the one thing you would change about your bed tonight.",
  alternates: { canonical: "/craftsmanship" },
};
export default function Page() {
  return (
    <Guide
      title={"A guide to a comfortable bed"}
      lead={"Start with the one thing you would change about your bed tonight."}
      topics={[
        [
          "Choose a pillow",
          "Measure the height of your current pillow while it’s compressed. If you sleep on your side, consider the gap between your shoulder and head. A softer mattress lets your shoulder sink farther, so the same pillow can feel taller. Compare the compressed height and fill before choosing.",
          "pillow",
        ],
        [
          "Compare sheet fabrics",
          "Prefer the cool, crisp feel of a hotel sheet? Look for percale. For a smoother finish with a gentle sheen, consider sateen. Linen has a more textured surface and a relaxed drape. Check fiber content as well as weave.",
          "fabric",
        ],
        [
          "Layer your bed",
          "Start with a protector and fitted sheet. Add a lightweight cover, then fold a heavier blanket across the foot so you can adjust the warmth at night. Measure mattress depth with any topper in place before choosing a fitted sheet.",
          "layers",
        ],
        [
          "Make laundry day easier",
          "Read the sewn-in care label first. Wash bedding separately from items with hooks or exposed zippers. Let thick fills dry completely before putting the cover back on.",
        ],
      ]}
    />
  );
}
