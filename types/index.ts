export type ProductSize = "500g" | "1000g" | "3kg+";

export interface OrderFormData {
  name: string;
  phone: string;
  city: string;
  address: string;
  paymentType: "cod" | "advance";
  size: ProductSize;
  quantity: number;
}

export interface TestimonialItem {
  id: string;
  name: string;
  city: string;
  rating: number;
  quote: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface BenefitItem {
  id: string;
  title: string;
  description: string;
}

export interface TrustItem {
  id: string;
  title: string;
  description: string;
}
