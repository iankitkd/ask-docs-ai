import AppIcon from "@/components/shared/app-icon";
import { APP_NAME } from "@/lib/constants";
import Link from "next/link";

export default function AppLogo() {
  return (
    <Link href="/" className="flex items-center gap-2 self-center font-medium">
      <div className="flex size-6 items-center justify-center rounded-md bg-primary text-primary-foreground">
        <AppIcon />
      </div>
      {APP_NAME}
    </Link>
  );
}
