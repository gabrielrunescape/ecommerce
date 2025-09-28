import {type Context, createContext} from "react";
import { products } from "../assets/assets.ts";
import type { ShopContextType} from "./ObjectType.ts";

const currency = "€";
const delivery_fee = 100;

const value: ShopContextType = {
    products, currency, delivery_fee
}

const ShopContextProvider = (props: any) => {

    return (
        <ShopContext.Provider value={value}>
            {props.children}
        </ShopContext.Provider>
    );
}

export const ShopContext: Context<ShopContextType> = createContext(value);

export default ShopContextProvider;