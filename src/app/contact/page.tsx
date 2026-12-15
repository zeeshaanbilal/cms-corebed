import { Guide } from "@/components/Guide";
export const metadata = {
  title: "Contact us",
  description:
    "Email contact@corebed.com for product questions, delivery updates or help with a return.",
  alternates: { canonical: "/contact" },
};
export default function Page() {
  return (
    <Guide
      title={"Contact us"}
      lead={
        "Email contact@corebed.com for product questions, delivery updates or help with a return."
      }
      topics={[
        [
          "Before ordering",
          "Include the product link, the size you need and your destination ZIP code for delivery questions.",
        ],
        [
          "Existing orders",
          "Include your order number and use the email address entered at checkout. Please leave payment details and passwords out of your message.",
        ],
      ]}
    />
  );
}
