'use client';

import React, { useState } from 'react';

export default function NewsletterForm() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    // Mock success — in production this would hit an API endpoint
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="mt-8 py-4 text-center">
        <p className="text-accent font-body tracking-wide">Welcome to Penumbra.</p>
        <p className="text-primary/60 text-sm mt-2">We&apos;ll be in touch — infrequently, and only when it matters.</p>
      </div>
    );
  }

  return (
    <form className="mt-8 flex items-center border-b border-primary/30 py-2" onSubmit={handleSubmit}>
      <input
        type="email"
        placeholder="Email address"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
        className="w-full bg-transparent text-lunar-white placeholder-primary/50 focus:outline-none"
      />
      <button type="submit" className="text-primary hover:text-white transition-colors p-2 text-2xl">
        &rarr;
      </button>
    </form>
  );
}
