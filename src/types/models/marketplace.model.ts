export interface MarketplaceListingDocument {
  id: string;
  sellerId: string;
  title: string;
  description: string;
  price: number;           // Set to 0 for 'Free'/'Giveaway'
  category: 'buy_sell' | 'services' | 'rentals' | 'jobs' | 'giveaways' | 'requests' | 'exchanges';
  images: string[];        // Array of Cloudflare R2 Keys
  areaHash: string;
  privacyControl: 'area_only' | 'exact_location' | 'messages_only';
  status: 'active' | 'sold' | 'archived';
  createdAt: number;
}
