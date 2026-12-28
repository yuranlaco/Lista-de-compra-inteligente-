export type Profile = {
  id: string;
  display_name: string | null;
  currency: string;
  created_at: string;
  updated_at: string;
};

export type DbShoppingList = {
  id: string;
  user_id: string;
  name: string;
  created_at: string;
  updated_at: string;
};

export type DbShoppingItem = {
  id: string;
  list_id: string;
  name: string;
  category: string;
  quantity: number;
  unit: string;
  unit_price: number;
  is_purchased: boolean;
  created_at: string;
  updated_at: string;
};
