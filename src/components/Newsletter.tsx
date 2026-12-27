'use client';

import React, { useState } from 'react';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setStatus('success');
      setEmail('');
    }
  };

  return (
    <section className="py-20 md:py-28 bg-bg-secondary border-y border-border-light">
      <div className="atelier-container max-w-2xl text-center flex flex-col items-center">
        <span className="text-[11px] uppercase tracking-[0.25em] text-accent font-medium mb-4">
          The Private List
        </span>
        <h2 className="font-serif text-3xl md:text-4xl font-light tracking-tight text-text-primary mb-4 leading-tight">
          Receive First Access
        </h2>
        <p className="text-sm md:text-base text-text-secondary font-light leading-relaxed mb-10 max-w-md">
          Be the first to preview new collections, private sales, and invitations to atelier events.
        </p>

        {status === 'success' ? (
          <div className="flex flex-col items-center gap-3">
            <p className="text-sm tracking-wide text-text-primary border border-accent px-6 py-4">
              Thank you. You have been added to the private list.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="w-full max-w-md flex flex-col sm:flex-row gap-3">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email address"
              className="flex-1 bg-transparent border border-border-dark px-5 py-3.5 text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent transition-colors tracking-wide"
            />
            <button
              type="submit"
              className="atelier-btn-primary sm:w-auto"
            >
              Subscribe
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
