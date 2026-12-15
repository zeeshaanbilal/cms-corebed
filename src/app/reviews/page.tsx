import { Guide } from "@/components/Guide";
export const metadata = {
  title: "Customer reviews",
  description: "Ratings appear on product pages when a product has reviews.",
  alternates: { canonical: "/reviews" },
};
export default function Page() {
  return (
    <Guide
      title={"Customer reviews"}
      lead={"Ratings appear on product pages when a product has reviews."}
      topics={[
        [
          "Share feedback",
          "Email us with your order number and what you liked or would change about the item. Please keep private information out of any feedback intended for publication.",
        ],
      ]}
    />
  );
}
