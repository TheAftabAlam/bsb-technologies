import { Moved, movedMeta } from "@/components/layout/moved";

export const metadata = movedMeta("/solutions/");
export default function Page() {
  return <Moved to="/solutions/" />;
}
