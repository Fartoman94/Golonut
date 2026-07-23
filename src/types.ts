export interface Product {
  id: string;
  name: string;
  brand: string;
  category: 'importado' | 'fun' | 'chocolate' | 'yerbas' | 'alfajores' | 'golosinas' | 'vauquita' | 'snacks' | 'varios';
  categoryLabel: string;
  description: string;
  presentation: string; // e.g. "Caja x 24 u.", "Bulto x 12 u.", "Pack x 6u"
  featured?: boolean;
  isNew?: boolean;
  tag?: string; // e.g. "Importado", "Tendencia", "Línea Especial"
}

export interface InquiryFormData {
  businessName: string;
  contactName: string;
  address: string;
  zone: string;
  phone: string;
  inquiryDetails: string;
  preferredPhone: '+54 9 3413 68-9102' | '+54 9 3413 73-1402';
}

export interface Testimonial {
  id: string;
  name: string;
  businessName: string;
  location: string;
  comment: string;
  rating: number;
  date: string;
  verifiedMerchant: boolean;
}

