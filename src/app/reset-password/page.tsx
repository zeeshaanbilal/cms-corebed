import Recovery from "../forgot-password/Recovery";
export const metadata = {
  title: "Reset password",
  robots: { index: false },
  referrer: "no-referrer" as const,
};
export default function ResetPassword() {
  return <Recovery reset />;
}
