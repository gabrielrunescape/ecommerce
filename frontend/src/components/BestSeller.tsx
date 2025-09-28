import {useContext, useEffect, useState} from 'react';
import {ShopContext} from "../context/ShopContext.tsx";
import type { Product } from "../context/ObjectType.ts";
import Title from "./Title.tsx";
import ProductItem from "./ProductItem.tsx";

const BestSeller = () => {
    const { products } = useContext(ShopContext);
    const [bestSeller, setBestSeller] = useState(Array<Product>);

    useEffect(() => {
        const bestproduct = products.filter((i) => (i.bestseller));
        setBestSeller(bestproduct.slice(0, products.length));
    }, []);

    return (
        <div className="my-10">
            <div className="text-center text-3xl py-8">
                <Title text1="Best" text2="Sellers" />

                <p className="w-3/4 m-auto text-xs sm:text-sm md:text-base text-gray-600">
                    Jaleem Habbey Smith Junior and Volim Rabá da Silva Sauro
                </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6">
                {bestSeller.map((p, i) => (
                    <ProductItem key={i} id={p._id} name={p.name} image={p.image} price={p.price} />
                ))}
            </div>
        </div>
    );
};

export default BestSeller;