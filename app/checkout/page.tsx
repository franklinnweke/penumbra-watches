'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import Spinner from '@/components/ui/Spinner';
import { useCartStore } from '@/store/cartStore';
import { createOrder } from '@/services/productService';

export default function CheckoutPage() {
  const router = useRouter();
  const { items, totalPrice, clearCart } = useCartStore();
  const isCartEmpty = items.length === 0;
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    address: '',
    city: '',
    province: '',
    postalCode: '',
    phone: '',
  });

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = event.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (isCartEmpty) return;
    setLoading(true);
    try {
      const order = await createOrder(items, formData);
      clearCart();
      router.push(`/thank-you?orderId=${encodeURIComponent(order.id)}`);
    } catch (error) {
      console.error(error);
      setLoading(false);
      alert('There was an error processing your order. Please try again.');
    }
  };

  if (isCartEmpty) {
    return (
      <div className="text-center py-40 space-y-6">
        <h1 className="font-display text-4xl uppercase tracking-[0.3em] text-primary">Your cart is empty.</h1>
        <p className="text-primary/70">Add a watch before proceeding to checkout.</p>
        <Link href="/watches" className="group inline-flex items-center text-primary/80 hover:text-primary">
          Browse the collection
          <span className="ml-2 transition-transform duration-300 group-hover:translate-x-1">&rarr;</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-24 grid gap-16 lg:grid-cols-2">
      <section className="space-y-6">
        <h2 className="font-display text-3xl uppercase tracking-[0.3em] text-primary">Order Summary</h2>
        <div className="space-y-4">
          {items.map((item) => (
            <div key={item.id} className="flex justify-between text-sm">
              <div>
                <p className="font-body text-lunar-white">{item.name}</p>
                <p className="text-primary/60">Qty: {item.quantity}</p>
              </div>
              <p className="font-body text-lunar-white">${(item.price * item.quantity).toLocaleString()}</p>
            </div>
          ))}
        </div>
        <div className="border-t border-primary/10 pt-6 space-y-2 text-base">
          <div className="flex justify-between text-primary/70">
            <span>Subtotal</span>
            <span>${totalPrice().toLocaleString()}</span>
          </div>
          <div className="flex justify-between text-primary/70">
            <span>Shipping</span>
            <span>Calculated at confirmation</span>
          </div>
          <div className="flex justify-between text-xl font-body">
            <span>Total</span>
            <span>${totalPrice().toLocaleString()}</span>
          </div>
        </div>
      </section>

      <section>
        <h2 className="font-display text-3xl uppercase tracking-[0.3em] text-primary mb-6">Almost there.</h2>
        <p className="text-primary/70 mb-8">We'll confirm everything personally within 48 hours.</p>
        <form className="space-y-6" onSubmit={handleSubmit}>
          <Input id="email" label="Email" type="email" value={formData.email} onChange={handleInputChange} required />
          <Input id="name" label="Full Name" value={formData.name} onChange={handleInputChange} required />
          <Input id="address" label="Address" value={formData.address} onChange={handleInputChange} required />
          <Input id="city" label="City" value={formData.city} onChange={handleInputChange} required />
          <div className="grid grid-cols-2 gap-6">
            <Input id="province" label="Province / State" value={formData.province} onChange={handleInputChange} required />
            <Input id="postalCode" label="Postal Code" value={formData.postalCode} onChange={handleInputChange} required />
          </div>
          <Input id="phone" label="Phone" value={formData.phone} onChange={handleInputChange} />
          <Button type="submit" variant="accent" className="w-full" disabled={loading || isCartEmpty}>
            {loading ? <Spinner /> : 'Complete reservation'}
          </Button>
        </form>
      </section>
    </div>
  );
}
