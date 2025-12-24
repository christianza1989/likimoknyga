"use client";
import { Suspense } from 'react';
import { CalculatorForm } from './CalculatorForm';

export function CalculatorFormWrapper() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <CalculatorForm />
    </Suspense>
  );
}
