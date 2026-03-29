import { ProfileDropDown } from "@/components/layout/profile-dropdown";
import AppLogo from "@/components/shared/app-logo";
import { ThemeToggle } from "@/components/shared/theme-toggle";

export default function TopBar() {
  return (
    <div className="flex justify-between items-center gap-2 px-4 md:px-8 py-3 border rounded-full">
      <div>
        <AppLogo />
      </div>
      <div className="flex justify-center items-center gap-4">
        <ThemeToggle />
        <ProfileDropDown />
      </div>
    </div>
  );
}
