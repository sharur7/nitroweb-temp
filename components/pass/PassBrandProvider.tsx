'use client';

import { createContext, useContext, type ReactNode } from 'react';
import { PASS_BRANDS, type PassBrand } from './brand';

const PassBrandContext = createContext<PassBrand>(PASS_BRANDS.nitrostack);

interface PassBrandProviderProps {
  brand: PassBrand;
  children: ReactNode;
}

export function PassBrandProvider({ brand, children }: PassBrandProviderProps) {
  return <PassBrandContext.Provider value={brand}>{children}</PassBrandContext.Provider>;
}

export function usePassBrand(): PassBrand {
  return useContext(PassBrandContext);
}
