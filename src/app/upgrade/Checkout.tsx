"use client";

import { useState } from "react";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";

// Demo only: fields are read-only so nobody can type a real card
export default function Checkout() {
  const [message, setMessage] = useState("");
  return (
    <form className="space-y-4" onSubmit={(e) => {
      e.preventDefault();
      setMessage("Demo only: no payment was taken and your plan is still Free.");
    }}>
      <p className="rounded-lg bg-amber-50 p-3 text-sm text-amber-800">Demo checkout with a sample test card. Real payments are not enabled yet.</p>
      <Input id="card" label="Card number" value="4242 4242 4242 4242" readOnly />
      <div className="grid grid-cols-2 gap-3">
        <Input id="expiry" label="Expiry" value="12/34" readOnly />
        <Input id="cvc" label="CVC" value="123" readOnly />
      </div>
      <Button type="submit" className="w-full">Pay $9 (demo)</Button>
      {message && <p role="status" className="text-sm text-slate-700">{message}</p>}
    </form>
  );
}
