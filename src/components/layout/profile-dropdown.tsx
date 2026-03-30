"use client";

import {
  Files,
  FileUp,
  LogOutIcon,
  MessageSquareText,
  UserRound,
} from "lucide-react";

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
import { SignoutDialog } from "@/components/auth/signout-dialog";
import { useState } from "react";
import { useAuth } from "@/components/providers/auth-provider";
import { getInitials } from "@/lib/utils";

export function ProfileDropDown() {
  const authUser = useAuth();
  const user = authUser?.user;
  const [open, setOpen] = useState(false);

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="icon" className="rounded-full">
            <Avatar>
              <AvatarImage
                src={user?.user_metadata.avatar_url}
                alt="Profile image"
              />
              <AvatarFallback>
                <UserRound size={8} />
                {/* {getInitials(user?.user_metadata.full_name)} */}
              </AvatarFallback>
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

          <DropdownMenuItem variant="destructive" onClick={() => setOpen(true)}>
            <LogOutIcon />
            Sign out
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <SignoutDialog open={open} setOpen={setOpen} />
    </>
  );
}
