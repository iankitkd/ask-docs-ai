"use client";

import { Button } from "@/components/ui/button";
import { deleteDocument } from "@/lib/db";
import { Trash2 } from "lucide-react";
import { useState } from "react";

export default function DeleteButton({ documentId }: { documentId: string }) {
  const [isPending, setIsPending] = useState(false);
  const handleDelete = async () => {
    try {
      setIsPending(true);
      // update this deleteDocument function to run correctly client side
      await deleteDocument("id", documentId);
    } catch (error) {
      console.log(error);
    } finally {
      setIsPending(false);
    }
  };

  return (
    <Button
      variant="outline"
      disabled={isPending}
      onClick={() => handleDelete()}
    >
      <Trash2 className="size-4" />
      Delete
    </Button>
  );
}
