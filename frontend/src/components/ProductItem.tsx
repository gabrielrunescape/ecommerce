import {useContext} from 'react';
import {ShopContext} from "../context/ShopContext";
import {Link} from "react-router-dom";

const ProductItem = ({id, image, name, price }: {id: string, image: string, name:string, price: number}) => {
    const { currency } = useContext(ShopContext);

    return (
        <Link className="text-gray-700 cursor-pointer" to={`/products/${id}`} >
            <div className="overflow-hidden">
                <img className="hover:scale-110 transition-all ease-in-out" src={image} alt={name} />
            </div>

            <p className="pt-3 pb-1 text-sm">{name}</p>
            <p className="text-sm font-medium">{price} {currency}</p>
        </Link>
    );
}

export default ProductItem;