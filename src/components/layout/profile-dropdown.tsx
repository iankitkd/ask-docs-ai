import { Files, FileUp, LogOutIcon, MessageSquareText } from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import Link from "next/link";

export function ProfileDropDown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" className="rounded-full">
          <Avatar>
            <AvatarImage
              src="https://github.com/shadcn.png"
              alt="Profile image"
            />
            <AvatarFallback>LR</AvatarFallback>
          </Avatar>
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="w-42 space-y-2">
        <DropdownMenuGroup>
          <Link href="/dashboard/upload">
            <DropdownMenuItem>
              <FileUp />
              Upload PDF
            </DropdownMenuItem>
          </Link>

          <Link href="/dashboard/documents">
            <DropdownMenuItem>
              <Files />
              My Documents
            </DropdownMenuItem>
          </Link>

          <Link href="/dashboard/chat">
            <DropdownMenuItem>
              <MessageSquareText />
              Chat
            </DropdownMenuItem>
          </Link>
        </DropdownMenuGroup>

        <DropdownMenuSeparator />

        <DropdownMenuItem variant="destructive">
          <LogOutIcon />
          Sign Out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
