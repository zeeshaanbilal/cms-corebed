export type Category =
  "Mattresses" | "Pillows" | "Bedding" | "Bundles" | "Accessories";
export type Firmness = "Plush" | "Medium" | "Firm";
export type Size = "Twin" | "Full" | "Queen" | "King" | "Cal King" | "Standard";

export interface Product {
  id: string;
  slug: string;
  name: string;
  description: string;
  nativeOptions?: boolean;
  category: Category;
  price: number;
  compareAtPrice?: number;
  rating: number;
  reviewCount: number;
  images: string[];
  materials: string[];
  sizes: Size[];
  firmness?: Firmness[];
  features: string[];
}
