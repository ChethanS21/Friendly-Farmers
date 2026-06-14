import logo from './logo.png'
import search_icon from './search_icon.jpg'
import profile_icon from './profile_icon.jpg'
import cart_icon from './cart_icon.png'
import menu_icon from './menu_icon.png'
import dropdown_icon from './dropdown_icon.png'
import hero_img from './hero_img.jpg'
import milk_image_1 from './milk_image_1.jpeg'
import milk_image_2 from './milk_image_2.png'
import milk_image_3 from './milk_image_3.jpg'
import milk_image_4 from './milk_image_4.jpg'
import tomato_image from './tomato_image.jpg'
import butter_image from './butter_image.jpeg'
import yogurt_image from './yogurt_image.jpg'
import carrot_image from './carrot_image.jpeg'
import banana_image from './banana_image.jpeg'
import eggs_image from './eggs_image.jpeg'
import cucumber_image from './cucumber_image.jpeg'
import honey_image from './honey_image.jpeg'
import spinach_image from './spinach_image.jpg'
import exchange_icon from './exchange_icon.jpg'
import quality_icon from './quality_icon.jpg'
import support_img from './support_img.png'
import cross_icon from './cross_icon.png'
import star_icon from './star_icon.png'
import star_dull_icon from './star_dull_icon.png'
import bin_icon from './bin_icon.png'
import stripe_logo from './stripe_logo.png'
import razorpay_logo from './razorpay_logo.png'
import about_img from './about_img.jpg'
import contact_img from './contact_img.jpg'

export const assets = {
    logo,
    search_icon,
    profile_icon,
    cart_icon,
    menu_icon,
    dropdown_icon,
    hero_img,
    milk_image_1,
    milk_image_2,
    milk_image_3,
    milk_image_4,
    tomato_image,
    butter_image,
    yogurt_image,
    carrot_image,
    banana_image,
    eggs_image,
    cucumber_image,
    honey_image,
    spinach_image,
    exchange_icon,
    quality_icon,
    support_img,
    cross_icon,
    star_icon,
    star_dull_icon,
    bin_icon,
    stripe_logo,
    razorpay_logo,
    about_img,
    contact_img,
};

export const products = [
    {
        _id: "aaaaa",
        name: "Milk",
        description: "From the trusted brand",
        price: 22,
        image: [milk_image_1,milk_image_2,milk_image_3,milk_image_4],
        category: "Dairy",
        subCategory: "A",
        Liters: ["1L", "2L", "3L"],
        date: 1716634345448,
        bestseller: true,
    },
    {
        _id: "bbbbb",
        name: "Organic Tomatoes",
        description: "Freshly harvested, chemical-free tomatoes",
        price: 40,
        image: [tomato_image],
        category: "Vegetables",
        subCategory: "Tomatoes",
        Liters: [],
        date: 1717365782345,
        bestseller: true,
    },
    {
        _id: "ccccc",
        name: "Fresh Milk Butter",
        description: "Pure butter made from fresh cow milk",
        price: 150,
        image: [butter_image],
        category: "Dairy",
        subCategory: "A",
        Liters: [],
        date: 1718206832330,
        bestseller: false,
    },
    {
        _id: "ddddd",
        name: "Homemade Yogurt",
        description: "Probiotic-rich, freshly made yogurt",
        price: 30,
        image: [yogurt_image],
        category: "Dairy",
        subCategory: "Yogurt",
        KG: ["500ml", "1L"],
        date: 1719337022456,
        bestseller: true,
    },
    {
        _id: "eeeee",
        name: "Fresh Organic Carrots",
        description: "Crisp and sweet organic carrots straight from the farm",
        price: 50,
        image: [carrot_image],
        category: "Vegetables",
        subCategory: "Carrots",
        Liters: [],
        date: 1718823456789,
        bestseller: false,
    },
    {
        _id: "fffff",
        name: "Bananas",
        description: "Freshly harvested bananas",
        price: 35,
        image: [banana_image],
        category: "Fruits",
        subCategory: "Bananas",
        Liters: [],
        date: 1719245678901,
        bestseller: true,
    },
    {
        _id: "ggggg",
        name: "Fresh Eggs",
        description: "Farm fresh eggs, rich in protein",
        price: 75,
        image: [eggs_image],
        category: "Poultry",
        subCategory: "Eggs",
        Liters: [],
        date: 1719476012456,
        bestseller: true,
    },
    {
        _id: "hhhhh",
        name: "Cucumber",
        description: "Crisp cucumbers perfect for salads",
        price: 30,
        image: [cucumber_image],
        category: "Vegetables",
        subCategory: "Cucumbers",
        Liters: [],
        date: 1719645729876,
        bestseller: false,
    },
    {
        _id: "iiiii",
        name: "Honey",
        description: "Pure, organic honey collected from local hives",
        price: 200,
        image: [honey_image],
        category: "Fruits",
        subCategory: "Honey",
        Liters: ["500g", "1kg"],
        date: 1720054012345,
        bestseller: true,
    },
    {
        _id: "jjjjj",
        name: "Fresh Green Spinach",
        description: "Rich in iron, freshly picked spinach",
        price: 25,
        image: [spinach_image],
        category: "Vegetables",
        subCategory: "Spinach",
        Liters: [],
        date: 1720234167890,
        bestseller: false,
    }
];
