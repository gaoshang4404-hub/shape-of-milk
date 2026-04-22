"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Mail, ArrowRight } from "lucide-react";
import {
  Dialog,
  DialogContent,
} from "@/components/ui/dialog";

interface SubscribeModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function SubscribeModal({ open, onOpenChange }: SubscribeModalProps) {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      // In production, this would trigger an API call to send the discount code
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="p-0 bg-background border-none overflow-hidden max-w-md">
        <AnimatePresence mode="wait">
          {!submitted ? (
            <motion.div
              key="form"
              initial={{ opacity: 1 }}
              exit={{ opacity: 0, rotateX: -90, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              className="p-8"
            >
              <button
                onClick={() => onOpenChange(false)}
                className="absolute top-4 right-4 p-2 hover:opacity-50 transition-opacity"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="text-center mb-8">
                <h2 className="text-xl tracking-widest mb-4">SUBSCRIBE</h2>
                <p className="text-muted-foreground text-sm">
                  Join our circle for exclusive access and a special discount.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your@email.com"
                    className="w-full pl-12 pr-4 py-3 bg-muted border-none text-sm tracking-wide focus:outline-none focus:ring-1 focus:ring-foreground"
                    required
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3 bg-foreground text-background text-sm tracking-wide hover:opacity-80 transition-opacity"
                >
                  Subscribe
                </button>
              </form>
            </motion.div>
          ) : (
            <motion.div
              key="success"
              initial={{ opacity: 0, rotateX: 90, scale: 0.9 }}
              animate={{ opacity: 1, rotateX: 0, scale: 1 }}
              transition={{
                duration: 0.4,
                ease: [0.23, 1, 0.32, 1],
              }}
              className="p-8 text-center"
              style={{ transformStyle: "preserve-3d" }}
            >
              <button
                onClick={() => {
                  setSubmitted(false);
                  setEmail("");
                  onOpenChange(false);
                }}
                className="absolute top-4 right-4 p-2 hover:opacity-50 transition-opacity"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Invitation Card Style */}
              <div className="border border-dashed border-foreground/20 p-8 mb-6">
                <div className="text-xs tracking-widest mb-4">INVITATION</div>
                <h3 className="text-lg tracking-widest mb-4">
                  WELCOME TO THE CIRCLE
                </h3>
                <p className="text-sm text-muted-foreground mb-6">
                  Your exclusive discount code has been sent to your email.
                </p>
                <div className="bg-muted py-3 px-6 inline-block">
                  <span className="text-xs text-muted-foreground tracking-widest">
                    MILK-WELCOME
                  </span>
                </div>
              </div>

              <p className="text-xs text-muted-foreground">
                Check your inbox for your personal invitation.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </DialogContent>
    </Dialog>
  );
}
