import { customerAction } from "@/lib/customer-auth";
export function POST(request: Request) {
  return customerAction(request, "register");
}
