export interface Product {
  id: string;
  name: string;
  image: string;
  affiliateLink: string;
  category: string;
}

export interface Category {
  id: string;
  name: string;
  icon?: string;
}
