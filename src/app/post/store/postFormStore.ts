// src/app/post/store/postFormStore.ts
"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

type SellerInfo = {
  name: string;
  email: string;
  phone: string;
};

type Location = {
  address: string;
  lat?: number;
  lng?: number;
};

type PostFormState = {
  category: string;
  subcategory: string;
  name: string;
  description: string;
  sellerInfo: SellerInfo;
  images: string[];
  location: Location;

  // Commercial
  propertyType: string;
  builtup_area: string;
  carpet_area: string;
  suitability: string;
  facilities: string[];
  salePrice: string;
  rentPrice: string;
  leaseTerm: string;

  // Actions
  setField: <K extends keyof PostFormState>(key: K, value: PostFormState[K]) => void;
  toggleFacility: (facility: string) => void;
  setSellerInfo: (info: Partial<SellerInfo>) => void;
  setLocation: (loc: Partial<Location>) => void;
  reset: () => void;
};

const defaultState: Omit<
  PostFormState,
  "setField" | "toggleFacility" | "setSellerInfo" | "setLocation" | "reset"
> = {
  category: "",
  subcategory: "",
  name: "",
  description: "",
  sellerInfo: { name: "", email: "", phone: "" },
  images: [],
  location: { address: "" },

  propertyType: "",
  builtup_area: "",
  carpet_area: "",
  suitability: "",
  facilities: [], // ✅ always start with []
  salePrice: "",
  rentPrice: "",
  leaseTerm: "",
};

export const usePostFormStore = create<PostFormState>()(
  persist(
    (set, get) => ({
      ...defaultState,

      setField: (key, value) =>
        set((state) => ({
          ...state,
          [key]: value,
        })),

      toggleFacility: (facility) =>
        set((state) => ({
          facilities: state.facilities?.includes(facility)
            ? state.facilities.filter((f) => f !== facility)
            : [...(state.facilities ?? []), facility], // ✅ fallback if undefined
        })),

      setSellerInfo: (info) =>
        set((state) => ({
          sellerInfo: { ...state.sellerInfo, ...info },
        })),

      setLocation: (loc) =>
        set((state) => ({
          location: { ...state.location, ...loc },
        })),

      reset: () => set(() => ({ ...defaultState })),
    }),
    {
      name: "post-form-storage",
      partialize: (state) => ({
        category: state.category,
        subcategory: state.subcategory,
        name: state.name,
        description: state.description,
        sellerInfo: state.sellerInfo,
        images: state.images,
        location: state.location,

        propertyType: state.propertyType,
        builtup_area: state.builtup_area,
        carpet_area: state.carpet_area,
        suitability: state.suitability,
        facilities: state.facilities ?? [], // ✅ force array on rehydrate
        salePrice: state.salePrice,
        rentPrice: state.rentPrice,
        leaseTerm: state.leaseTerm,
      }),
    }
  )
);
