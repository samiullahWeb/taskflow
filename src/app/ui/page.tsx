
"use client";

import { useState } from "react";

import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Modal from "@/components/ui/Modal";

export default function UIPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  function handleLoading() {
    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
    }, 2000);
  }

  return (
    <main className="min-h-screen bg-gray-50 px-6 py-12">
      <div className="mx-auto max-w-4xl space-y-10">

        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            UI Components
          </h1>
          <p className="mt-2 text-gray-600">
            Test your reusable TaskFlow components.
          </p>
        </div>

        {/* Button Tests */}
        <section className="space-y-4">
          <h2 className="text-xl font-semibold">Buttons</h2>

          <div className="flex flex-wrap gap-4">
            <Button variant="primary">
              Primary Button
            </Button>

            <Button variant="secondary">
              Secondary Button
            </Button>

            <Button variant="danger">
              Danger Button
            </Button>

            <Button loading={isLoading} onClick={handleLoading}>
              Test Loading
            </Button>
          </div>
        </section>

        {/* Input Test */}
        <section className="max-w-md space-y-4">
          <h2 className="text-xl font-semibold">Input</h2>

          <Input
            id="test-email"
            label="Email Address"
            type="email"
            placeholder="Enter your email"
            error="Please enter a valid email address."
          />
        </section>

        {/* Modal Test */}
        <section className="space-y-4">
          <h2 className="text-xl font-semibold">Modal</h2>

          <Button onClick={() => setIsModalOpen(true)}>
            Open Modal
          </Button>

          <Modal
            isOpen={isModalOpen}
            onClose={() => setIsModalOpen(false)}
            title="Test Modal"
          >
            <p className="text-gray-600">
              Your Modal component is working correctly!
            </p>

            <div className="mt-6">
              <Button onClick={() => setIsModalOpen(false)}>
                Close Modal
              </Button>
            </div>
          </Modal>
        </section>

      </div>
    </main>
  );
}
