type MyProduct = {
    _id: string;
    name: string;
    description: string;
    price: number;
    image: string;
    category: string;
    subcategory: string;
    sizes: Array<string>;
    date: number;
    bestseller: boolean
}

type MyShopContext = {
    products: MyProduct[];
    currency: string;
    delivery_fee: number;
}

export type { MyProduct as Product };
export type { MyShopContext as ShopContextType };