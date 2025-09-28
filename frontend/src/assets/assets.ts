import logo from './logo.svg';
import razorpay_logo from './razorpay_logo.png';
import stripe_logo from './stripe_logo.png';

import contact_img from './contact_img.png';
import hero_img from './hero_img.jpg';
import support_img from './support_img.png';

import p_img01 from './p_img01.webp';
import p_img02 from './p_img02.webp';
import p_img03 from './p_img03.webp';
import p_img04 from './p_img04.jpg';
import p_img05 from './p_img05.jpg';
import p_img06 from './p_img06.jpg';
import p_img07 from './p_img07.webp';
import p_img08 from './p_img08.webp';
import p_img09 from './p_img_09.jpg';
import p_img10 from './p_img_10.jpg';
import p_img11 from './p_img_11.jpg';

import bin_icon from './bin_icon.png';
import cart_icon from './cart_icon.png';
import cross_icon from './cross_icon.png';
import dropdown_icon from './dropdown_icon.png';
import exchange_icon from './exchange_icon.png';
import menu_icon from './menu_icon.png';
import profile_icon from './profile_icon.png';
import quality_icon from './quality_icon.png';
import search_icon from './search_icon.png';
import star_dull_icon from './star_dull_icon.png';
import star_icon from './star_icon.png';
import type { Product } from "../context/ObjectType.ts";

export const assets = {
    hero_img, contact_img, support_img, logo, razorpay_logo, stripe_logo,
    p_img01, p_img02, p_img03, p_img04, p_img05, p_img06, p_img07, p_img08, p_img09, p_img10, p_img11,
    bin_icon, cart_icon, cross_icon, dropdown_icon, exchange_icon, menu_icon, profile_icon, quality_icon, search_icon,
    star_dull_icon, star_icon
}

export const products: Product[] = [
    {
        _id: "aaaaa",
        name: "Ford F-250 Super Duty",
        description: "Ford F-250 Super Duty with full accessories and ammo",
        price: 74995,
        image: p_img01,
        category: "truck",
        subcategory: "heavy",
        sizes: ["L", "XL"],
        date: new Date().getUTCDate(),
        bestseller: true
    },
    {
        _id: "aaaab",
        name: "Chevrolet Tahoe",
        description: "Chevrolet Tahoe with full accessories. GAS only.",
        price: 56995,
        image: p_img02,
        category: "suv",
        subcategory: "urban",
        sizes: ["L", "XL"],
        date: new Date().getUTCDate(),
        bestseller: false
    },
    {
        _id: "aaaac",
        name: "Toyota Tacoma",
        description: "Toyota tacoma with basic accessories and middle ammo",
        price: 68995,
        image: p_img03,
        category: "truck",
        subcategory: "heavy",
        sizes: ["M", "L"],
        date: new Date().getUTCDate(),
        bestseller: false
    },
    {
        _id: "aaaad",
        name: "Humvee",
        description: "Military Humvee (American) with full ammo and machine gun",
        price: 89995,
        image: p_img04,
        category: "suv",
        subcategory: "heavy",
        sizes: ["M", "L"],
        date: new Date().getUTCDate(),
        bestseller: false
    },
    {
        _id: "aaaae",
        name: "Toyota Hilux",
        description: "Toyota hilux with machine gun attrached",
        price: 67995,
        image: p_img05,
        category: "truck",
        subcategory: "middle",
        sizes: ["M"],
        date: new Date().getUTCDate(),
        bestseller: true
    },
    {
        _id: "aaaaf",
        name: "Mitsubishi Lancer",
        description: "Racing car Mitsubishi Lancer with nitro gas system.",
        price: 36995,
        image: p_img06,
        category: "sedan",
        subcategory: "middle",
        sizes: ["M"],
        date: new Date().getUTCDate(),
        bestseller: false
    },
    {
        _id: "aaaag",
        name: "Volksvagen Golf",
        description: "Brazilian Mafia car prefered also knew as `Golf Sapão`.",
        price: 17995,
        image: p_img07,
        category: "hatchback",
        subcategory: "small",
        sizes: ["S", "M"],
        date: new Date().getUTCDate(),
        bestseller: true
    },
    {
        _id: "aaaah",
        name: "Mercedes-Benz AMG Class G63",
        description: "Mercedes AMG Class G63 with medium ammo included",
        price: 89995,
        image: p_img08,
        category: "suv",
        subcategory: "military",
        sizes: ["M", "L"],
        date: new Date().getUTCDate(),
        bestseller: false
    },
    {
        _id: "aaaai",
        name: "Ford Mustang Gtd",
        description: "Racing car Mustang Gtd more faster than F-1 Cars",
        price: 68995,
        image: p_img09,
        category: "sedan",
        subcategory: "middle",
        sizes: ["M"],
        date: new Date().getUTCDate(),
        bestseller: false
    },
    {
        _id: "aaaaj",
        name: "Opel Corsa",
        description: "Urban car Corsa to use daily in basic tasks",
        price: 16995,
        image: p_img10,
        category: "hatchback",
        subcategory: "small",
        sizes: ["S"],
        date: new Date().getUTCDate(),
        bestseller: false
    },
    {
        _id: "aaaak",
        name: "Holden Commodore",
        description: "The favourite racing car of aussie gangs `the Commie`",
        price: 28995,
        image: p_img11,
        category: "sedan",
        subcategory: "middle",
        sizes: ["M"],
        date: new Date().getUTCDate(),
        bestseller: true
    }
]