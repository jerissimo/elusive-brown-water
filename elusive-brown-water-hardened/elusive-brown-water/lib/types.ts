export type Priority = 'Low' | 'Medium' | 'High';

export type Bottle = {
  id: string;
  created_at?: string;
  name: string;
  msrp_min: number | null;
  msrp_max: number | null;
  priority: Priority;
  max_buy_price: number | null;
  notes: string | null;
  image_url: string | null;
  found: boolean;
  found_price: number | null;
  found_location: string | null;
  found_notes: string | null;
  slug: string;
};
