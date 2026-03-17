
'use client';

import React from 'react';

interface QuantitySelectorProps {
  quantity: number;
  onQuantityChange: (newQuantity: number) => void;
  max: number;
}

const QuantitySelector: React.FC<QuantitySelectorProps> = ({ quantity, onQuantityChange, max }) => {
  const increment = () => {
    if (quantity < max) {
      onQuantityChange(quantity + 1);
    }
  };

  const decrement = () => {
    if (quantity > 1) {
      onQuantityChange(quantity - 1);
    }
  };

  return (
    <div className="flex items-center border border-primary/20">
      <button onClick={decrement} className="px-4 py-2 text-primary hover:bg-gunmetal transition-colors" disabled={quantity <= 1}>-</button>
      <span className="px-6 py-2 text-primary tabular-nums w-16 text-center">{quantity}</span>
      <button onClick={increment} className="px-4 py-2 text-primary hover:bg-gunmetal transition-colors" disabled={quantity >= max}>+</button>
    </div>
  );
};

export default QuantitySelector;
