export interface BusinessDocument {
  id: string;
  name: string;
  category: string;
  description: string;
  logoKey: string;
  areaHash: string;
  city: string;
  verified: boolean;
  services: string[];     // Array of service tags
  rating: number;
  reviewCount: number;
  contact: {
    phone?: string;
    whatsapp?: string;
    upiId?: string;       // Ready for future integration
  };
}
