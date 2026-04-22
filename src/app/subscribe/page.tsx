"use client";

import { useState } from "react";
import { Mail } from "lucide-react";
import { SubscribeModal } from "@/components/shared/subscribe-modal";

export default function SubscribePage() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <div className="min-h-screen pt-14 lg:pt-16 pb-16 flex items-center justify-center">
      <div className="text-center px-6 max-w-lg mx-auto">
        <h1 className="text-2xl lg:text-3xl tracking-widest">
          Subscribe
        </h1>
        <p className="text-sm text-muted-foreground tracking-wide mt-4 mb-10 max-w-md mx-auto">
          Join our circle for exclusive access to new collections, private events, and special offers.
        </p>

        {/* Subscribe Button */}
        <button
          onClick={() => setModalOpen(true)}
          className="inline-flex items-center gap-3 px-8 py-4 border border-dashed border-foreground/30 hover:border-foreground/60 gm-transition"
        >
          <Mail className="w-5 h-5" />
          <span className="text-sm tracking-wide uppercase">Subscribe Now</span>
        </button>
      </div>

      <SubscribeModal open={modalOpen} onOpenChange={setModalOpen} />
    </div>
  );
}
