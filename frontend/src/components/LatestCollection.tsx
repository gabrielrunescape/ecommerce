import {useContext, useEffect, useState} from 'react';
import {ShopContext} from "../context/ShopContext";
import Title from "./Title.tsx";
import ProductItem from "./ProductItem";
import type { Product } from "../context/ObjectType.ts";

const LatestCollection = () => {
    const { products } = useContext(ShopContext);
    const [latestProducts, setLatestProducts] = useState(Array<Product>);

    useEffect(() => {
        setLatestProducts(products.slice(0, 10));
    }, []);

    return (
        <div className="my-10">
            <div className="text-center py-8 text-3xl">
                <Title text1={"Latest"} text2={"Collection"} />

                <p className="w-3/4 m-auto text-xs sm:text-sm md:text-base text-gray-600">
                    Lorem Ipsum is simply dummy text of the printing and typessetting industry.
                    Lorem Ipsum has been the
                </p>
            </div>

            {/* REndering Products */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6">
                {latestProducts.map((p: Product, index) => (
                    <ProductItem key={index} id={p._id} image={p.image} name={p.name} price={p.price}  />
                ))}
            </div>
        </div>
    );
};

export default LatestCollection;