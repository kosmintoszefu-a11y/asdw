// Dane produktów ze zdjęciami
const products = [
    {
        id: 1,
        name: "Oxva Xlim Pro",
        price: 129.99,
        category: "jednorazowki",
        brand: "oxva",
        brandName: "Oxva",
        image: "https://images.unsplash.com/photo-1603782928672-0490e6b7b29c?w=400&h=400&fit=crop",
        description: "Wydajna jednorazówka z długim czasem działania i intensywnym smakiem.",
        flavors: [
            { name: "Mango Lód", available: "yes" },
            { name: "Jagoda Lód", available: "yes" },
            { name: "Brzoskwinia", available: "yes" },
            { name: "Cola", available: "no" },
            { name: "Winogrono", available: "yes" },
            { name: "Guma balonowa", available: "yes" }
        ]
    },
    {
        id: 2,
        name: "MerryMI M2",
        price: 89.99,
        category: "jednorazowki",
        brand: "merrymi",
        brandName: "Merrymi",
        image: "https://images.unsplash.com/photo-1571330735066-03f0d47d6d2c?w=400&h=400&fit=crop",
        description: "Kompaktowa jednorazówka z płynem 10ml i mocnym ciągiem.",
        flavors: [
            { name: "Blue Razz", available: "yes" },
            { name: "Watermelon", available: "yes" },
            { name: "Mentol", available: "yes" },
            { name: "Banan", available: "no" },
            { name: "Kiwi", available: "yes" }
        ]
    },
    {
        id: 3,
        name: "Geekvape Aegis Legend 2",
        price: 299.99,
        category: "boxy",
        brand: "geekvape",
        brandName: "Geekvape",
        image: "https://images.unsplash.com/photo-1592321667561-0d49a6b63349?w=400&h=400&fit=crop",
        description: "Wytrzymały box odporny na wodę, kurz i upadki.",
        flavors: []
    },
    {
        id: 4,
        name: "Crystal Bar Plus",
        price: 79.99,
        category: "jednorazowki",
        brand: "crystal",
        brandName: "Crystal",
        image: "https://images.unsplash.com/photo-1581698236147-9f3623f9f9e9?w=400&h=400&fit=crop",
        description: "Przezroczysta jednorazówka z widocznym poziomem liquidu.",
        flavors: [
            { name: "Mięta", available: "yes" },
            { name: "Arbuz", available: "yes" },
            { name: "Jabłko", available: "yes" },
            { name: "Wiśnia", available: "no" },
            { name: "Kokos", available: "yes" }
        ]
    },
    {
        id: 5,
        name: "Liquid Fruity 50ml",
        price: 34.99,
        category: "liquid",
        brand: "blur",
        brandName: "Blur",
        image: "https://images.unsplash.com/photo-1542751110-30375c6c8a1b?w=400&h=400&fit=crop",
        description: "Liquid owocowy o intensywnym smaku, 50ml.",
        flavors: [
            { name: "Truskawka", available: "yes" },
            { name: "Cytryna", available: "yes" },
            { name: "Jagoda", available: "yes" },
            { name: "Mango", available: "yes" },
            { name: "Brzoskwinia", available: "yes" }
        ]
    },
    {
        id: 6,
        name: "WGA Pod Cartridge 3-pack",
        price: 49.99,
        category: "wkłady",
        brand: "wga",
        brandName: "WGA",
        image: "https://images.unsplash.com/photo-1615361200146-32e2cef4e3c1?w=400&h=400&fit=crop",
        description: "Wkłady kompatybilne z systemem pod, 3 sztuki.",
        flavors: [
            { name: "Tobacco", available: "yes" },
            { name: "Menthol", available: "yes" },
            { name: "Vanilla", available: "no" },
            { name: "Caramel", available: "yes" }
        ]
    },
    {
        id: 7,
        name: "HappBar Max 5000",
        price: 94.99,
        category: "jednorazowki",
        brand: "happbar",
        brandName: "HappBar",
        image: "https://images.unsplash.com/photo-1581698236006-24e5e7d0e9c8?w=400&h=400&fit=crop",
        description: "Jednorazówka z 5000 zaciągnięciami i mocną baterią.",
        flavors: [
            { name: "Energy Drink", available: "yes" },
            { name: "Grape", available: "yes" },
            { name: "Pineapple", available: "yes" },
            { name: "Cola Ice", available: "yes" },
            { name: "Blueberry", available: "no" }
        ]
    },
    {
        id: 8,
        name: "Savage Pod Kit Pro",
        price: 249.99,
        category: "boxy",
        brand: "savage",
        brandName: "Savage",
        image: "https://images.unsplash.com/photo-1617771165150-9e9b4e5a0c5d?w=400&h=400&fit=crop",
        description: "Kompletny zestaw pod z dwoma wkładami i regulacją mocy.",
        flavors: []
    },
    {
        id: 9,
        name: "FUMOT TORNADO 35K",
        price: 65.00,
        category: "jednorazowki",
        brand: "fumot",
        brandName: "Fumot",
        image: "https://i.imgur.com/7kRTUvs.png",
        description: "35 000 puffs",
        flavors: [
            { name: "Kiwi Passionfruit Guava", available: "yes" },
            { name: "Cactus Lemon Green Tea", available: "yes" },
            { name: "Black Ice", available: "yes" },
            { name: "Watermelon Ice", available: "yes" },
            { name: "Peach Berry", available: "yes" },
            { name: "Strawberry Raspberry Cherry Ice", available: "yes" },
            { name: "Strawberry Kiwi", available: "yes" },
            { name: "Blueberry Cherry Cranberry", available: "yes" },
            { name: "Juicy Peach Ice", available: "yes" },
            { name: "Mr Blue", available: "yes" },
            { name: "Peach Mango Pineapple", available: "yes" },
            { name: "Green Apple Citrus Menthol", available: "yes" },
            { name: "Grape Lemon", available: "yes" },
            { name: "Cool Mint", available: "yes" },
            { name: "Fanta", available: "yes" },
            { name: "Green Grape Melon", available: "yes" },
            { name: "Blueberry Raspberry", available: "yes" },
            { name: "Summer Peach Ice", available: "yes" }
        ]
    },
    {
        id: 10,
        name: "CRYSTAL - 2 WKŁADY",
        price: 39.99,
        category: "wklady",
        brand: "crystal",
        brandName: "Crystal",
        image: "https://i.imgur.com/o1KXOSK.png",
        description: "Liquid z serii ICE, 60ml, mocne chłodzenie.",
        flavors: [
            { name: "Cola Ice", available: "yes" },
            { name: "VMT Ice", available: "yes" },
            { name: "Kiwi Passionfruit Guava", available: "yes" },
            { name: "Blue Razz Lemonade", available: "yes" },
            { name: "Pink Lemonade", available: "yes" },
            { name: "Banana Ice", available: "yes" }
        ]
    },
    {
        id: 11,
        name: "Blur One Disposable",
        price: 69.99,
        category: "jednorazowki",
        brand: "blur",
        brandName: "Blur",
        image: "https://images.unsplash.com/photo-1581698236147-9f3623f9f9e9?w=400&h=400&fit=crop",
        description: "Jednorazówka z eleganckim designem i płynem 8ml.",
        flavors: [
            { name: "Mint", available: "yes" },
            { name: "Tropical", available: "yes" },
            { name: "Berry Mix", available: "yes" },
            { name: "Coffee", available: "no" },
            { name: "Lemon", available: "yes" }
        ]
    },
    {
        id: 12,
        name: "Oxva Xlim Pod Kit",
        price: 199.99,
        category: "boxy",
        brand: "oxva",
        brandName: "Oxva",
        image: "https://images.unsplash.com/photo-1592321667561-0d49a6b63349?w=400&h=400&fit=crop",
        description: "Zestaw pod z regulacją mocy i długą baterią.",
        flavors: []
    }
];

// Kategorie
const categories = [
    { id: 1, name: "Jednorazówki", icon: "fa-solid fa-smoking", count: 6, key: "jednorazowki" },
    { id: 2, name: "Boxy", icon: "fa-solid fa-box", count: 3, key: "boxy" },
    { id: 3, name: "Liquid", icon: "fa-solid fa-flask", count: 2, key: "liquid" },
    { id: 4, name: "Wkłady", icon: "fa-solid fa-cartridge", count: 3, key: "wkłady" }
];

// Marki z logo - POPRAWIŁEM: dodano logoSmall
const brands = [
    { 
        id: 1, 
        name: "Oxva", 
        key: "oxva",
        logo: "https://via.placeholder.com/100x100/FFD700/000000?text=OXVA",
        logoSmall: "https://via.placeholder.com/40x40/FFD700/000000?text=OX"
    },
    { 
        id: 2, 
        name: "Merrymi", 
        key: "merrymi",
        logo: "https://via.placeholder.com/100x100/FF6B6B/FFFFFF?text=MERRYMI",
        logoSmall: "https://via.placeholder.com/40x40/FF6B6B/FFFFFF?text=M"
    },
    { 
        id: 3, 
        name: "WGA", 
        key: "wga",
        logo: "https://via.placeholder.com/100x100/4ECDC4/FFFFFF?text=WGA",
        logoSmall: "https://via.placeholder.com/40x40/4ECDC4/FFFFFF?text=WGA"
    },
    { 
        id: 4, 
        name: "HappBar", 
        key: "happbar",
        logo: "https://via.placeholder.com/100x100/45B7D1/FFFFFF?text=HAPPBAR",
        logoSmall: "https://via.placeholder.com/40x40/45B7D1/FFFFFF?text=H"
    },
    { 
        id: 5, 
        name: "Crystal", 
        key: "crystal",
        logo: "https://via.placeholder.com/100x100/96CEB4/000000?text=CRYSTAL",
        logoSmall: "https://via.placeholder.com/40x40/96CEB4/000000?text=C"
    },
    { 
        id: 6, 
        name: "Geekvape", 
        key: "geekvape",
        logo: "https://via.placeholder.com/100x100/FF9F1C/000000?text=GEEKVAPE",
        logoSmall: "https://via.placeholder.com/40x40/FF9F1C/000000?text=G"
    },
    { 
        id: 7, 
        name: "Blur", 
        key: "blur",
        logo: "https://via.placeholder.com/100x100/9B5DE5/FFFFFF?text=BLUR",
        logoSmall: "https://via.placeholder.com/40x40/9B5DE5/FFFFFF?text=B"
    },
    { 
        id: 8, 
        name: "Savage", 
        key: "savage",
        logo: "https://via.placeholder.com/100x100/F15BB5/FFFFFF?text=SAVAGE",
        logoSmall: "https://via.placeholder.com/40x40/F15BB5/FFFFFF?text=S"
    },
    { 
        id: 9, 
        name: "Fumot", 
        key: "fumot",
        logo: "https://i.imgur.com/7kRTUvs.png",
        logoSmall: "https://i.imgur.com/7kRTUvs.png"
    }
];

// Funkcje pomocnicze
function getCategoryIcon(category) {
    const icons = {
        'jednorazowki': 'fa-solid fa-smoking',
        'boxy': 'fa-solid fa-box',
        'liquid': 'fa-solid fa-flask',
        'wkłady': 'fa-solid fa-cartridge'
    };
    return icons[category] || 'fa-solid fa-question';
}

function getBrandLogo(brandKey, size = 'small') {
    const brand = brands.find(b => b.key === brandKey);
    if (!brand) {
        return size === 'small' 
            ? 'https://via.placeholder.com/40x40/333333/FFFFFF?text=?'
            : 'https://via.placeholder.com/100x100/333333/FFFFFF?text=?';
    }
    
    return size === 'small' ? brand.logoSmall : brand.logo;
}

function getBrandName(brandKey) {
    const brand = brands.find(b => b.key === brandKey);
    return brand ? brand.name : brandKey;
}

function getCategoryName(key) {
    const names = {
        'jednorazowki': 'Jednorazówka',
        'boxy': 'Box',
        'liquid': 'Liquid',
        'wkłady': 'Wkład'
    };
    return names[key] || key;
}