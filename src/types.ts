export type ShoppingItem = {
  id: string;
  name: string;
  category: string;
  quantity: number;
  unit: string;
  price: number;
  done: boolean;
};

export type ShoppingList = {
  id: string;
  name: string;
  createdAt: string;
  items: ShoppingItem[];
};
