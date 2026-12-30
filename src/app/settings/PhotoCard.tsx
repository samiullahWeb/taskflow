"use client";

import { useState } from "react";
import { authClient } from "@/lib/auth-client";
import Avatar from "@/components/ui/Avatar";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Input from "@/components/ui/Input";

// Photo ko browser mein 128x128 JPEG banate hain taake database halka rahe
async function shrink(file: File) {
  const bitmap = await createImageBitmap(file);
  const side = Math.min(bitmap.width, bitmap.height);
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 128;
  canvas.getContext("2d")!.drawImage(bitmap, (bitmap.width - side) / 2, (bitmap.height - side) / 2, side, side, 0, 0, 128, 128);
  return canvas.toDataURL("image/jpeg", 0.8);
}

export default function PhotoCard() {
  const { data: session, refetch } = authClient.useSession();
  const [message, setMessage] = useState("");

  async function save(image: string | null) {
    const { error } = await authClient.updateUser({ image });
    setMessage(error ? error.message || "Could not save photo" : "Photo updated");
    if (!error) await refetch();
  }

  return (
    <Card>
      <div className="flex items-center gap-4">
        <Avatar name={session?.user.name} image={session?.user.image} size={72} />
        <div className="min-w-0 flex-1">
          <Input id="photo" type="file" label="Profile photo" accept="image/jpeg,image/png,image/webp"
            onChange={async (e) => {
              const file = e.target.files?.[0];
              if (!file) return;
              try {
                await save(await shrink(file));
              } catch {
                setMessage("Please choose a valid JPG, PNG or WebP image");
              }
            }} />
        </div>
      </div>
      {session?.user.image && <Button variant="secondary" className="mt-3" onClick={() => save(null)}>Remove photo</Button>}
      {message && <p role="status" className="mt-3 text-sm text-slate-600">{message}</p>}
    </Card>
  );
}
