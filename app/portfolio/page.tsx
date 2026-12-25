import { Moved, movedMeta } from "@/components/layout/moved";

export const metadata = movedMeta("/products/");
export default function Page() {
  return <Moved to="/products/" />;
}
