/* ==========================================================================
   Hot Wheels Marketplace — Shared Data, SVG Diecast Artwork & UI Engine
   Pure client-side (localStorage) — No backend or database required
   ========================================================================== */

(function () {
    'use strict';

    // 1. Canonical Diecast Catalog (Single Source of Truth)
    const BASE_CARS = [
        {
            id: "hw-corvette-68",
            name: "'68 Corvette - Gas Monkey Garage",
            price: 25.00,
            series: "Gas Monkey Garage",
            category: "Premium / RLC",
            condition: "Mint on Card (MOC)",
            year: 2017,
            color: "Spectraflame Gold",
            paintHex: "#D49B2A",
            accentHex: "#1E1E1E",
            bodyType: "muscle",
            seller: "VintageKing",
            rating: "4.9",
            reviews: 128,
            location: "California, USA",
            featured: true,
            description: "A highly sought-after model from the 2017 collection, this '68 Corvette was featured in the Gas Monkey Garage series with Spectraflame-style finish and Real Riders."
        },
        {
            id: "hw-bone-shaker",
            name: "Bone Shaker",
            price: 15.99,
            series: "HW Originals",
            category: "Mainlines",
            condition: "Mint on Card (MOC)",
            year: 2006,
            color: "Matte Black",
            paintHex: "#26292E",
            accentHex: "#FF6600",
            bodyType: "original",
            seller: "OriginalsOnly",
            rating: "5.0",
            reviews: 214,
            location: "Texas, USA",
            featured: true,
            description: "The iconic Hot Wheels original design by Larry Wood in a stealth matte finish, featuring the signature skull grille and chrome bone-shaped exhaust headers."
        },
        {
            id: "hw-skyline-r34",
            name: "Nissan Skyline GT-R (R34)",
            price: 30.00,
            series: "Fast & Furious",
            category: "Premium / RLC",
            condition: "Mint on Card (MOC)",
            year: 2019,
            color: "Bayside Blue",
            paintHex: "#00529B",
            accentHex: "#E1E4E8",
            bodyType: "jdm",
            seller: "JDM_Dreamer",
            rating: "4.9",
            reviews: 164,
            location: "Washington, USA",
            featured: true,
            description: "A JDM legend from the Fast & Furious series, this R34 features crisp tampos, detailed headlights, and metal/metal construction."
        },
        {
            id: "hw-bel-air-gasser",
            name: "'55 Chevy Bel Air Gasser",
            price: 22.50,
            series: "HW Drag Strip",
            category: "Super Treasure Hunts",
            condition: "Mint on Card (MOC)",
            year: 2014,
            color: "Candy Blue",
            paintHex: "#1E73BE",
            accentHex: "#FF6600",
            bodyType: "muscle",
            seller: "TrustedCollector99",
            rating: "4.9",
            reviews: 120,
            location: "Ohio, USA",
            featured: false,
            description: "A classic 'gasser' style with a raised nose-bleed stance, vintage drag decals, and a supercharged V8 bursting through the hood."
        },
        {
            id: "hw-porsche-gt3",
            name: "Porsche 911 GT3 RS",
            price: 18.00,
            series: "HW Exotics",
            category: "Mainlines",
            condition: "Mint on Card (MOC)",
            year: 2016,
            color: "Lava Orange",
            paintHex: "#FF6600",
            accentHex: "#22252A",
            bodyType: "exotic",
            seller: "SupercarSarah",
            rating: "4.8",
            reviews: 95,
            location: "Florida, USA",
            featured: false,
            description: "A modern track-bred supercar legend, complete with its signature gooseneck rear wing and crisp Porsche crest detailing."
        },
        {
            id: "hw-baja-bug",
            name: "Volkswagen \"Baja Bug\"",
            price: 14.50,
            series: "HW Off-Road",
            category: "Redlines",
            condition: "Loose - Mint",
            year: 1984,
            color: "Metalflake Green",
            paintHex: "#2E8B57",
            accentHex: "#FF6600",
            bodyType: "vintage",
            seller: "VintageKing",
            rating: "4.9",
            reviews: 128,
            location: "California, USA",
            featured: false,
            description: "An off-road icon ready for the dunes, featuring exposed rear engine detailing, rugged treaded tires, and a cut-fender Beetle body."
        },
        {
            id: "hw-chevy-pickup-69",
            name: "Custom '69 Chevy Pickup",
            price: 19.00,
            series: "HW Trucks",
            category: "Mainlines",
            condition: "Loose - Mint",
            year: 2008,
            color: "Crimson Red",
            paintHex: "#C62828",
            accentHex: "#F4F7F9",
            bodyType: "pickup",
            seller: "TruckinTom",
            rating: "4.9",
            reviews: 82,
            location: "Michigan, USA",
            featured: false,
            description: "A classic C10 pickup with a slammed street stance and 5-spoke mag wheels, blending vintage American iron with custom show-truck flair."
        },
        {
            id: "hw-sesto-elemento",
            name: "Lamborghini Sesto Elemento",
            price: 35.00,
            series: "HW Exotics",
            category: "Super Treasure Hunts",
            condition: "Mint on Card (MOC)",
            year: 2012,
            color: "Matte Carbon Grey",
            paintHex: "#3C4047",
            accentHex: "#FF6600",
            bodyType: "exotic",
            seller: "SupercarSarah",
            rating: "4.8",
            reviews: 95,
            location: "Florida, USA",
            featured: false,
            description: "An ultra-lightweight, track-focused hypercar casting with aggressive wedge aerodynamics and carbon-weave inspired matte finish."
        },
        {
            id: "hw-charger-70",
            name: "'70 Dodge Charger R/T",
            price: 28.00,
            series: "Muscle Mania",
            category: "Premium / RLC",
            condition: "Mint on Card (MOC)",
            year: 2011,
            color: "Plum Crazy Purple",
            paintHex: "#5E35B1",
            accentHex: "#FFFFFF",
            bodyType: "muscle",
            seller: "MovieBuffMatt",
            rating: "4.9",
            reviews: 112,
            location: "Nevada, USA",
            featured: false,
            description: "An American muscle icon, celebrated for its intimidating stance, exposed blower intake, and classic Mopar heritage."
        },
        {
            id: "hw-mclaren-p1",
            name: "McLaren P1",
            price: 32.00,
            series: "HW Exotics",
            category: "Premium / RLC",
            condition: "Mint on Card (MOC)",
            year: 2015,
            color: "Volcano Orange",
            paintHex: "#E65C00",
            accentHex: "#1E1E1E",
            bodyType: "exotic",
            seller: "SupercarSarah",
            rating: "4.8",
            reviews: 95,
            location: "Florida, USA",
            featured: false,
            description: "A groundbreaking hybrid hypercar casting with sculpted dihedral side air channels and rear diffuser detail."
        },
        {
            id: "hw-mustang-67",
            name: "'67 Ford Mustang Custom",
            price: 26.00,
            series: "HW Customs",
            category: "Custom Builds",
            condition: "Loose - Mint",
            year: 2005,
            color: "Grabber Blue",
            paintHex: "#0066B2",
            accentHex: "#FFFFFF",
            bodyType: "muscle",
            seller: "CustomGarage",
            rating: "5.0",
            reviews: 64,
            location: "Arizona, USA",
            featured: false,
            description: "A hand-detailed custom fastback featuring dual Le Mans racing stripes, deep-dish Real Riders, and lowered coilover stance."
        },
        {
            id: "hw-pagani-huayra",
            name: "Pagani Huayra",
            price: 38.00,
            series: "HW Exotics",
            category: "Premium / RLC",
            condition: "Mint on Card (MOC)",
            year: 2014,
            color: "Pearl White",
            paintHex: "#DCE2E8",
            accentHex: "#00529B",
            bodyType: "exotic",
            seller: "SupercarSarah",
            rating: "4.8",
            reviews: 95,
            location: "Florida, USA",
            featured: false,
            description: "A masterpiece of Italian engineering and bespoke design, featuring active aero flaps and quad-exhaust rear sculpting."
        },
        {
            id: "hw-audi-quattro",
            name: "'84 Audi Sport Quattro",
            price: 21.00,
            series: "Rally Champs",
            category: "Mainlines",
            condition: "Mint on Card (MOC)",
            year: 2018,
            color: "Alpine White",
            paintHex: "#E8ECEF",
            accentHex: "#FF6600",
            bodyType: "jdm",
            seller: "RallyFanatic",
            rating: "4.9",
            reviews: 73,
            location: "Colorado, USA",
            featured: false,
            description: "A legendary Group B rally machine, famous for its box-flared fenders, turbofan wheels, and all-wheel-drive dominance."
        },
        {
            id: "hw-ferrari-458",
            name: "Ferrari 458 Italia",
            price: 33.00,
            series: "HW Exotics",
            category: "Redlines",
            condition: "Loose - Mint",
            year: 2010,
            color: "Rosso Corsa",
            paintHex: "#C91A1A",
            accentHex: "#FFD100",
            bodyType: "exotic",
            seller: "VintageKing",
            rating: "4.9",
            reviews: 128,
            location: "California, USA",
            featured: false,
            description: "An increasingly rare discontinued Mattel-era Ferrari casting finished in classic Rosso Corsa with crisp prancing horse badges."
        },
        {
            id: "hw-chevelle-69",
            name: "'69 Chevelle SS 396",
            price: 24.00,
            series: "Muscle Mania",
            category: "Mainlines",
            condition: "Mint on Card (MOC)",
            year: 1999,
            color: "Hugger Orange",
            paintHex: "#FF6600",
            accentHex: "#1E1E1E",
            bodyType: "muscle",
            seller: "TrustedCollector99",
            rating: "4.9",
            reviews: 120,
            location: "California, USA",
            featured: false,
            description: "A prime example of late-60s Detroit muscle with cowl-induction hood, black SS striping, and heavy diecast base."
        },
        {
            id: "hw-bugatti-chiron",
            name: "Bugatti Chiron",
            price: 40.00,
            series: "HW Exotics",
            category: "Super Treasure Hunts",
            condition: "Mint on Card (MOC)",
            year: 2019,
            color: "French Racing Blue",
            paintHex: "#00529B",
            accentHex: "#002244",
            bodyType: "exotic",
            seller: "SupercarSarah",
            rating: "4.8",
            reviews: 95,
            location: "Florida, USA",
            featured: false,
            description: "An engineering icon in two-tone French Racing Blue with the signature C-line side profile and horseshoe grille."
        },
        {
            id: "hw-ford-galaxie-65",
            name: "'65 Ford Galaxie",
            price: 17.50,
            series: "HW Classics",
            category: "Mainlines",
            condition: "Loose - Played With",
            year: 2011,
            color: "Wimbledon White",
            paintHex: "#E3E6EA",
            accentHex: "#00529B",
            bodyType: "vintage",
            seller: "ClassicCruiser",
            rating: "4.7",
            reviews: 51,
            location: "Illinois, USA",
            featured: false,
            description: "A full-size American stock-car classic with clean body lines, stacked headlights, and period-correct steelie wheels."
        },
        {
            id: "hw-koenigsegg-agera",
            name: "Koenigsegg Agera R",
            price: 39.00,
            series: "HW Exotics",
            category: "Premium / RLC",
            condition: "Mint on Card (MOC)",
            year: 2013,
            color: "Arctic White",
            paintHex: "#EEF1F5",
            accentHex: "#FF6600",
            bodyType: "exotic",
            seller: "SupercarSarah",
            rating: "4.8",
            reviews: 95,
            location: "Florida, USA",
            featured: false,
            description: "A Swedish hypercar built for top-speed records, featuring wrap-around canopy glass and twin-deck rear aero."
        },
        {
            id: "hw-datsun-510",
            name: "'71 Datsun 510 Wagon",
            price: 29.00,
            series: "JDM Legends",
            category: "Custom Builds",
            condition: "Mint on Card (MOC)",
            year: 2013,
            color: "Track Orange",
            paintHex: "#FF6600",
            accentHex: "#FFFFFF",
            bodyType: "jdm",
            seller: "JDM_Dreamer",
            rating: "4.9",
            reviews: 164,
            location: "Washington, USA",
            featured: false,
            description: "A cult classic in the JDM diecast scene designed by Jun Imai, featuring chin spoiler, roof rack, and Watanabe-style wheels."
        },
        {
            id: "hw-aston-vulcan",
            name: "Aston Martin Vulcan",
            price: 36.00,
            series: "HW Exotics",
            category: "Premium / RLC",
            condition: "Mint on Card (MOC)",
            year: 2017,
            color: "Fiamma Red",
            paintHex: "#B71C1C",
            accentHex: "#222222",
            bodyType: "exotic",
            seller: "MovieBuffMatt",
            rating: "4.9",
            reviews: 112,
            location: "Nevada, USA",
            featured: false,
            description: "A track-only British V12 monster sculpted with dramatic front splitter, vented hood, and oversized carbon-look wing."
        },
        {
            id: "hw-camaro-z28",
            name: "'69 Camaro Z28",
            price: 27.00,
            series: "Muscle Mania",
            category: "Redlines",
            condition: "Loose - Mint",
            year: 2012,
            color: "LeMans Blue",
            paintHex: "#00529B",
            accentHex: "#FFFFFF",
            bodyType: "muscle",
            seller: "VintageKing",
            rating: "4.9",
            reviews: 128,
            location: "California, USA",
            featured: false,
            description: "An iconic Trans-Am pony car in deep LeMans Blue with twin white rally stripes and authentic chrome bumpers."
        },
        {
            id: "hw-ford-gt-2017",
            name: "Ford GT (2017)",
            price: 34.00,
            series: "HW Exotics",
            category: "Super Treasure Hunts",
            condition: "Mint on Card (MOC)",
            year: 2017,
            color: "Liquid Blue",
            paintHex: "#00529B",
            accentHex: "#FF6600",
            bodyType: "exotic",
            seller: "TrustedCollector99",
            rating: "4.9",
            reviews: 120,
            location: "California, USA",
            featured: false,
            description: "A modern Le Mans-winning American supercar casting showcasing flying-buttress aero tunnels and racing livery."
        },
        {
            id: "hw-corvette-63",
            name: "'63 Split Window Corvette",
            price: 31.00,
            series: "HW Classics",
            category: "Redlines",
            condition: "Loose - Played With",
            year: 1980,
            color: "Silver Blue",
            paintHex: "#5C7D99",
            accentHex: "#E1E4E8",
            bodyType: "vintage",
            seller: "VintageKing",
            rating: "4.9",
            reviews: 128,
            location: "California, USA",
            featured: false,
            description: "One of the most recognizable Corvettes ever cast, celebrated for its iconic one-year-only split rear window and timeless Sting Ray silhouette."
        },
        {
            id: "hw-superbird-70",
            name: "'70 Plymouth Superbird",
            price: 45.00,
            series: "Muscle Mania",
            category: "Premium / RLC",
            condition: "Mint on Card (MOC)",
            year: 2006,
            color: "Petty Blue",
            paintHex: "#2B8CBE",
            accentHex: "#FF6600",
            bodyType: "muscle",
            seller: "VintageKing",
            rating: "4.9",
            reviews: 128,
            location: "California, USA",
            featured: false,
            description: "A legendary NASCAR aero warrior famous for its towering rear wing, aerodynamic nose cone, and unmistakable #43 heritage styling."
        }
    ];

    const COLLECTORS = [
        {
            id: "vintageking",
            handle: "VintageKing",
            name: "John D.",
            badge: "Collector of the Month",
            specialty: "1968–1977 Redlines & Spectraflame Classics",
            carsCount: "1,200+",
            tradesCompleted: 218,
            memberSince: "2023",
            location: "Los Angeles, CA",
            avatarColor: "#00529B",
            signatureCarId: "hw-corvette-68",
            bio: "John has been collecting Hot Wheels since 1985 and helps authenticate rare Spectraflame Redlines for new community members.",
            highlights: ["'63 Split Window Corvette", "'68 Corvette - Gas Monkey Garage", "'70 Plymouth Superbird"]
        },
        {
            id: "jdm-dreamer",
            handle: "JDM_Dreamer",
            name: "Kenji T.",
            badge: "JDM Specialist",
            specialty: "Datsun, Nissan, Toyota & Fast & Furious",
            carsCount: "850+",
            tradesCompleted: 142,
            memberSince: "2023",
            location: "Seattle, WA",
            avatarColor: "#003366",
            signatureCarId: "hw-skyline-r34",
            bio: "Focused on Japanese Domestic Market castings, Super Treasure Hunt wagons, and custom-wheeled street tuners.",
            highlights: ["Nissan Skyline GT-R (R34)", "'71 Datsun 510 Wagon", "'84 Audi Sport Quattro"]
        },
        {
            id: "moviebuffmatt",
            handle: "MovieBuffMatt",
            name: "Matt R.",
            badge: "Screen Time Curator",
            specialty: "Cinema Icons, Batmobiles & Pop Culture",
            carsCount: "600+",
            tradesCompleted: 97,
            memberSince: "2024",
            location: "Las Vegas, NV",
            avatarColor: "#FF6600",
            signatureCarId: "hw-charger-70",
            bio: "Collecting iconic film and TV vehicles from the DeLorean Time Machine to the Fast & Furious garage.",
            highlights: ["'70 Dodge Charger R/T", "Aston Martin Vulcan", "Nissan Skyline GT-R (R34)"]
        },
        {
            id: "supercarsarah",
            handle: "SupercarSarah",
            name: "Sarah L.",
            badge: "Exotics Curator",
            specialty: "Lamborghini, Ferrari, McLaren & Hypercars",
            carsCount: "950+",
            tradesCompleted: 175,
            memberSince: "2023",
            location: "Miami, FL",
            avatarColor: "#00529B",
            signatureCarId: "hw-porsche-gt3",
            bio: "Tracking down every modern exotic casting and RLC release from Maranello to Woking.",
            highlights: ["Bugatti Chiron", "Pagani Huayra", "Porsche 911 GT3 RS"]
        },
        {
            id: "originalsonly",
            handle: "OriginalsOnly",
            name: "Marcus B.",
            badge: "HW Design Historian",
            specialty: "Bone Shaker, Twin Mill & Deora Castings",
            carsCount: "2,500+",
            tradesCompleted: 310,
            memberSince: "2023",
            location: "Austin, TX",
            avatarColor: "#E65C00",
            signatureCarId: "hw-bone-shaker",
            bio: "Dedicated exclusively to Hot Wheels in-house fantasy & hot-rod designs created since 1968.",
            highlights: ["Bone Shaker", "'55 Chevy Bel Air Gasser", "'67 Ford Mustang Custom"]
        },
        {
            id: "truckintom",
            handle: "TruckinTom",
            name: "Tom W.",
            badge: "Hauler Enthusiast",
            specialty: "Vintage Pickups, Team Transports & 4x4s",
            carsCount: "700+",
            tradesCompleted: 89,
            memberSince: "2024",
            location: "Detroit, MI",
            avatarColor: "#003366",
            signatureCarId: "hw-chevy-pickup-69",
            bio: "From slammed C10 pickups to vintage Baja off-roaders and Team Transport haulers.",
            highlights: ["Custom '69 Chevy Pickup", "Volkswagen \"Baja Bug\"", "'65 Ford Galaxie"]
        }
    ];

    const DEFAULT_THREADS = [
        {
            id: "t1",
            title: "What's the best Treasure Hunt of 2024?",
            author: "VintageKing",
            timeAgo: "2 hours ago",
            category: "Show & Tell",
            tags: ["#SuperTreasureHunt", "#MailCall"],
            likes: 24,
            replies: [
                { author: "JDM_Dreamer", time: "1 hour ago", text: "Has to be the Datsun or the Firebird in Spectraflame — the paint depth this year is unreal." },
                { author: "SupercarSarah", time: "45 mins ago", text: "The Audi 90 Quattro STH takes the crown for me. Found one on pegs last week!" }
            ],
            views: 128,
            body: "Curious where everyone stands now that all the cases have hit pegs. Which Super Treasure Hunt or regular TH is your top pick of the year?"
        },
        {
            id: "t2",
            title: "Show off your recent custom builds!",
            author: "JDM_Dreamer",
            timeAgo: "5 hours ago",
            category: "Custom Builds",
            tags: ["#Customs", "#MailCall"],
            likes: 41,
            replies: [
                { author: "OriginalsOnly", time: "3 hours ago", text: "Just finished a Bone Shaker wheel swap with matte bronze Real Riders and hand-painted headers." }
            ],
            views: 450,
            body: "Drop specs of your latest wheel swaps, Spectraflame repaints, or widebody styrene builds."
        },
        {
            id: "t3",
            title: "ISO: Redline '67 Camaro (HK Base Preferred)",
            author: "SupercarSarah",
            timeAgo: "1 day ago",
            category: "Trade Requests",
            tags: ["#Redlines"],
            likes: 12,
            replies: [
                { author: "VintageKing", time: "18 hours ago", text: "I have an extra Spectraflame Antifreeze HK base in my vault — happy to open a verified marketplace listing for a trade!" }
            ],
            views: 95,
            body: "Looking for an authentic 1968 Hong Kong base '67 Camaro with clean glass and straight axles. Open to trade or direct marketplace purchase."
        },
        {
            id: "t4",
            title: "Tips for protecting carded mainlines long-term?",
            author: "CardProtector",
            timeAgo: "2 days ago",
            category: "Show & Tell",
            tags: ["#SuperTreasureHunt"],
            likes: 33,
            replies: [
                { author: "TruckinTom", time: "1 day ago", text: "Clamshell Sterling protectors + keep them out of direct UV light so blisters don't yellow." }
            ],
            views: 610,
            body: "How are you storing your carded RLCs and STHs? Looking for recommendations on clamshells vs. wall-mount rails."
        },
        {
            id: "t5",
            title: "What's your all-time \"Holy Grail\" car?",
            author: "DiecastDan",
            timeAgo: "3 days ago",
            category: "Show & Tell",
            tags: ["#Redlines", "#SuperTreasureHunt"],
            likes: 87,
            replies: [
                { author: "MovieBuffMatt", time: "2 days ago", text: "Candy Striper '55 Chevy Bel Air Gasser — still hoping to snag one someday!" }
            ],
            views: 2100,
            body: "If you could add just one elusive casting to your display case tomorrow, which one would it be and why?"
        },
        {
            id: "t6",
            title: "Legit Check: Is this base riveted correctly?",
            author: "NewCollector99",
            timeAgo: "4 days ago",
            category: "Trade Requests",
            tags: ["#Redlines", "#Customs"],
            likes: 15,
            replies: [
                { author: "VintageKing", time: "3 days ago", text: "Look for factory spun mushroom posts vs. tapped screws or glue residue around the post." }
            ],
            views: 300,
            body: "Picked up a vintage casting at a flea market and want to double-check whether the base was ever drilled and re-glued."
        }
    ];

    // 2. Storage Keys & Helpers (Pure Client-Side State)
    const STORAGE_KEYS = {
        CART: 'hw_marketplace_cart_v1',
        WATCHLIST: 'hw_marketplace_watchlist_v1',
        COMPARE: 'hw_marketplace_compare_v1',
        CUSTOM_LISTINGS: 'hw_marketplace_custom_listings_v1',
        THREADS: 'hw_marketplace_threads_v1',
        THREAD_LIKES: 'hw_marketplace_thread_likes_v1',
        ORDERS: 'hw_marketplace_orders_v1',
        OFFERS: 'hw_marketplace_offers_v1',
        TRADES: 'hw_marketplace_trades_v1',
        THEME: 'hw_marketplace_theme_v1',
        USER: 'hw_marketplace_user_v1',
        FOLLOWS: 'hw_marketplace_follows_v1',
        PROFILE: 'hw_marketplace_profile_v1',
        REVIEWS: 'hw_marketplace_reviews_v1'
    };

    function readStorage(key, fallback) {
        try {
            const raw = localStorage.getItem(key);
            return raw ? JSON.parse(raw) : fallback;
        } catch (e) {
            return fallback;
        }
    }

    function writeStorage(key, value) {
        try {
            localStorage.setItem(key, JSON.stringify(value));
        } catch (e) {
            // Ignore quota errors
        }
    }

    function getAllCars() {
        const custom = readStorage(STORAGE_KEYS.CUSTOM_LISTINGS, []);
        return [...custom, ...BASE_CARS];
    }

    function getCustomListings() {
        return readStorage(STORAGE_KEYS.CUSTOM_LISTINGS, []);
    }

    function saveCustomListings(list) {
        writeStorage(STORAGE_KEYS.CUSTOM_LISTINGS, list);
    }

    function getCart() {
        return readStorage(STORAGE_KEYS.CART, []);
    }

    function saveCart(cart) {
        writeStorage(STORAGE_KEYS.CART, cart);
        updateCartBadge();
    }

    function addToCart(carId) {
        const cars = getAllCars();
        const car = cars.find(c => c.id === carId || c.name === carId);
        if (!car) return;

        const cart = getCart();
        const existing = cart.find(item => item.id === car.id);
        if (existing) {
            existing.qty += 1;
        } else {
            cart.push({
                id: car.id,
                name: car.name,
                price: car.price,
                qty: 1,
                series: car.series,
                condition: car.condition,
                paintHex: car.paintHex,
                accentHex: car.accentHex,
                bodyType: car.bodyType,
                customImage: car.customImage || ''
            });
        }
        saveCart(cart);
        showToast(`Added "${car.name}" to your cart.`);
    }

    function removeFromCart(carId) {
        const cart = getCart().filter(item => item.id !== carId);
        saveCart(cart);
        renderCartDrawer();
    }

    function updateCartQty(carId, delta) {
        const cart = getCart();
        const item = cart.find(i => i.id === carId);
        if (!item) return;
        item.qty += delta;
        if (item.qty <= 0) {
            removeFromCart(carId);
            return;
        }
        saveCart(cart);
        renderCartDrawer();
    }

    function getWatchlist() {
        return readStorage(STORAGE_KEYS.WATCHLIST, []);
    }

    function toggleWatchlist(carId) {
        const list = getWatchlist();
        const idx = list.indexOf(carId);
        let added = false;
        if (idx === -1) {
            list.push(carId);
            added = true;
        } else {
            list.splice(idx, 1);
        }
        writeStorage(STORAGE_KEYS.WATCHLIST, list);
        showToast(added ? 'Saved to your Watchlist.' : 'Removed from Watchlist.');
        return added;
    }

    function getOrders() { return readStorage(STORAGE_KEYS.ORDERS, []); }
    function getOffers() { return readStorage(STORAGE_KEYS.OFFERS, []); }
    function getTrades() { return readStorage(STORAGE_KEYS.TRADES, []); }

    function recordOffer(offer) {
        const list = getOffers();
        list.unshift({ ...offer, id: 'OFF-' + Date.now(), date: new Date().toLocaleDateString() });
        writeStorage(STORAGE_KEYS.OFFERS, list);
    }

    function recordTrade(trade) {
        const list = getTrades();
        list.unshift({ ...trade, id: 'TRD-' + Date.now(), date: new Date().toLocaleDateString(), status: 'Pending Collector Review' });
        writeStorage(STORAGE_KEYS.TRADES, list);
    }

    // Compare Tray (up to 3 cars)
    function getCompareList() {
        return readStorage(STORAGE_KEYS.COMPARE, []);
    }

    function toggleCompare(carId) {
        let list = getCompareList();
        const idx = list.indexOf(carId);
        let added = false;
        if (idx === -1) {
            if (list.length >= 3) {
                showToast('You can compare up to 3 cars at once. Remove one first.');
                return false;
            }
            list.push(carId);
            added = true;
        } else {
            list.splice(idx, 1);
        }
        writeStorage(STORAGE_KEYS.COMPARE, list);
        renderCompareTray();
        showToast(added ? 'Added to Compare tray.' : 'Removed from Compare tray.');
        return added;
    }

    function renderCompareTray() {
        let tray = document.getElementById('hw-compare-tray');
        const ids = getCompareList();
        const cars = getAllCars();
        const selected = ids.map(id => cars.find(c => c.id === id)).filter(Boolean);

        if (selected.length === 0) {
            if (tray) tray.classList.remove('visible');
            return;
        }

        if (!tray) {
            tray = document.createElement('div');
            tray.id = 'hw-compare-tray';
            tray.className = 'compare-tray';
            document.body.appendChild(tray);
        }

        tray.innerHTML = `
            <div class="compare-tray-inner container">
                <div class="compare-tray-items">
                    <span class="compare-tray-label">Compare (${selected.length}/3):</span>
                    ${selected.map(c => `
                        <span class="compare-pill">
                            ${escapeHtml(c.name)}
                            <button type="button" data-remove-compare="${escapeHtml(c.id)}" aria-label="Remove">&times;</button>
                        </span>
                    `).join('')}
                </div>
                <div class="compare-tray-actions">
                    <button type="button" class="cta-btn" id="open-compare-modal-btn" style="padding:0.45rem 1rem; font-size:0.86rem;">Compare Now</button>
                    <button type="button" class="login-btn" id="clear-compare-btn" style="padding:0.4rem 0.8rem; font-size:0.82rem;">Clear</button>
                </div>
            </div>
        `;
        tray.classList.add('visible');

        tray.querySelectorAll('[data-remove-compare]').forEach(btn => {
            btn.addEventListener('click', () => {
                toggleCompare(btn.getAttribute('data-remove-compare'));
                document.querySelectorAll(`[data-compare="${btn.getAttribute('data-remove-compare')}"]`).forEach(el => {
                    el.classList.remove('is-active');
                });
            });
        });

        document.getElementById('clear-compare-btn').addEventListener('click', () => {
            writeStorage(STORAGE_KEYS.COMPARE, []);
            renderCompareTray();
            document.querySelectorAll('[data-compare]').forEach(el => el.classList.remove('is-active'));
        });

        document.getElementById('open-compare-modal-btn').addEventListener('click', () => openCompareModal(selected));
    }

    function openCompareModal(cars) {
        const rows = [
            { label: 'Series', fn: c => escapeHtml(c.series) },
            { label: 'Category', fn: c => escapeHtml(c.category) },
            { label: 'Year', fn: c => c.year },
            { label: 'Color', fn: c => escapeHtml(c.color) },
            { label: 'Condition', fn: c => escapeHtml(c.condition) },
            { label: 'Grade', fn: c => `${getCarGrading(c).overall}/10` },
            { label: 'Price', fn: c => `<strong style="color:#FF6600;">$${c.price.toFixed(2)}</strong>` },
            { label: 'Seller', fn: c => `${escapeHtml(c.seller)} (★ ${escapeHtml(c.rating)})` }
        ];

        openModal('Side-by-Side Casting Comparison', `
            <div style="overflow-x:auto;">
                <table class="compare-table">
                    <thead>
                        <tr>
                            <th>Spec</th>
                            ${cars.map(c => `<th>${escapeHtml(c.name)}</th>`).join('')}
                        </tr>
                    </thead>
                    <tbody>
                        ${rows.map(r => `
                            <tr>
                                <td><strong>${r.label}</strong></td>
                                ${cars.map(c => `<td>${r.fn(c)}</td>`).join('')}
                            </tr>
                        `).join('')}
                        <tr>
                            <td><strong>Action</strong></td>
                            ${cars.map(c => `<td><a href="car-detail.html?name=${encodeURIComponent(c.name)}" class="view-btn" style="font-size:0.78rem;">View</a></td>`).join('')}
                        </tr>
                    </tbody>
                </table>
            </div>
        `);
    }

    // 3. Bespoke SVG Diecast Artwork, Price Sparkline & Condition Grading
    function escapeHtml(str) {
        return String(str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function getCarSilhouettePath(bodyType) {
        switch (bodyType) {
            case 'exotic':
                return 'M58,136 C65,118 95,108 135,103 L182,84 C215,82 248,92 276,105 L330,111 C348,114 355,125 352,136 Z';
            case 'pickup':
                return 'M54,136 L58,108 L145,108 L152,78 L228,78 L244,108 L334,110 C346,112 350,124 348,136 Z';
            case 'jdm':
                return 'M56,136 L62,107 L118,102 L154,80 L236,80 L278,103 L338,109 C349,112 352,124 350,136 Z';
            case 'original':
                return 'M62,136 L66,116 L114,106 L142,84 L214,82 L248,106 L326,108 L344,122 L344,136 Z';
            case 'vintage':
                return 'M55,136 C56,116 74,102 110,102 L146,80 C186,76 226,80 256,102 L322,106 C342,108 350,120 348,136 Z';
            case 'muscle':
            default:
                return 'M54,136 L60,108 L122,102 L154,81 L244,81 L282,104 L340,108 C350,112 352,124 350,136 Z';
        }
    }

    function createCarSvgDataUri(car, viewMode = 'card') {
        const paint = car.paintHex || '#00529B';
        const accent = car.accentHex || '#FF6600';
        const bodyPath = getCarSilhouettePath(car.bodyType || 'muscle');
        const seriesLabel = (car.series || 'HW Marketplace').toUpperCase().slice(0, 22);
        const yearLabel = car.year || 2025;
        const isDarkPaint = ['#26292E', '#1E1E1E', '#3C4047', '#002244', '#003366'].includes(paint.toUpperCase());
        const stripeColor = isDarkPaint ? '#FF6600' : accent;

        let bgTop = '#00529B';
        let bgMid = '#003366';
        let bgBottom = '#001c38';
        let labelFill = 'rgba(255,255,255,0.72)';
        let badgeTextFill = '#FFFFFF';
        if (viewMode === 'loose') {
            bgTop = '#f4f7f9';
            bgMid = '#e8eef4';
            bgBottom = '#d5dfe9';
            labelFill = '#003366';
            badgeTextFill = '#00529B';
        } else if (viewMode === 'specs') {
            bgTop = '#003366';
            bgMid = '#002244';
            bgBottom = '#001428';
        }

        const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 240" width="400" height="240">
            <defs>
                <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stop-color="${bgTop}"/>
                    <stop offset="55%" stop-color="${bgMid}"/>
                    <stop offset="100%" stop-color="${bgBottom}"/>
                </linearGradient>
                <radialGradient id="spot" cx="50%" cy="42%" r="55%">
                    <stop offset="0%" stop-color="rgba(255,255,255,0.20)"/>
                    <stop offset="100%" stop-color="rgba(255,255,255,0)"/>
                </radialGradient>
                <linearGradient id="carPaint" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#ffffff" stop-opacity="0.32"/>
                    <stop offset="45%" stop-color="${paint}" stop-opacity="0"/>
                    <stop offset="100%" stop-color="#000000" stop-opacity="0.38"/>
                </linearGradient>
                <linearGradient id="track" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stop-color="#FF6600"/>
                    <stop offset="60%" stop-color="#FF8533"/>
                    <stop offset="100%" stop-color="#E65C00"/>
                </linearGradient>
            </defs>
            <rect width="400" height="240" fill="url(#bg)"/>
            <rect width="400" height="240" fill="url(#spot)"/>
            <path d="M-20,210 L420,132 L420,240 L-20,240 Z" fill="rgba(255,255,255,0.04)"/>
            <rect x="0" y="159" width="400" height="6" fill="url(#track)"/>
            <rect x="0" y="165" width="400" height="2" fill="rgba(255,255,255,0.18)"/>
            <rect x="18" y="16" width="154" height="24" rx="12" fill="rgba(255,255,255,0.14)" stroke="rgba(255,255,255,0.24)" stroke-width="1"/>
            <text x="30" y="32" font-family="Arial, sans-serif" font-size="9.5" font-weight="bold" fill="${badgeTextFill}" letter-spacing="1">${escapeHtml(seriesLabel)}</text>
            <rect x="330" y="16" width="52" height="24" rx="12" fill="#FF6600"/>
            <text x="356" y="32" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" font-weight="bold" fill="#FFFFFF">${yearLabel}</text>
            <ellipse cx="202" cy="155" rx="146" ry="10" fill="rgba(0,0,0,0.38)"/>
            <path d="${bodyPath}" fill="${paint}" stroke="rgba(255,255,255,0.45)" stroke-width="1.8"/>
            <path d="${bodyPath}" fill="url(#carPaint)"/>
            <path d="M138,104 L160,86 L232,86 L262,104 Z" fill="#132236" opacity="0.92"/>
            <path d="M164,89 L198,89 L196,102 L147,102 Z" fill="rgba(255,255,255,0.24)"/>
            <path d="M102,117 L315,117" stroke="${stripeColor}" stroke-width="4" stroke-linecap="round" opacity="0.9"/>
            <circle cx="118" cy="140" r="21" fill="#16191e" stroke="#e4e8ee" stroke-width="2.8"/>
            <circle cx="118" cy="140" r="12" fill="#9aa4b2"/>
            <circle cx="118" cy="140" r="4.5" fill="#FF6600"/>
            <circle cx="288" cy="140" r="21" fill="#16191e" stroke="#e4e8ee" stroke-width="2.8"/>
            <circle cx="288" cy="140" r="12" fill="#9aa4b2"/>
            <circle cx="288" cy="140" r="4.5" fill="#FF6600"/>
            <rect x="336" y="114" width="13" height="5" rx="2.5" fill="#FFF6B3"/>
            <rect x="57" y="115" width="9" height="5" rx="2.5" fill="#FF4D4D"/>
            <text x="200" y="212" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" font-weight="bold" fill="${labelFill}" letter-spacing="2">1:64 DIECAST STUDIO EDITION</text>
        </svg>`;

        return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
    }

    function getCarImage(car, viewMode = 'card') {
        if (viewMode === 'card' && car && car.customImage) {
            return car.customImage;
        }
        return createCarSvgDataUri(car, viewMode);
    }

    function createCollectorSvgDataUri(collector) {
        const bg = collector.avatarColor || '#00529B';
        const initials = (collector.handle || 'HW').slice(0, 2).toUpperCase();
        const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 200" width="320" height="200">
            <defs>
                <linearGradient id="cbg" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stop-color="${bg}"/>
                    <stop offset="100%" stop-color="#002244"/>
                </linearGradient>
            </defs>
            <rect width="320" height="200" fill="url(#cbg)"/>
            <rect x="0" y="170" width="320" height="8" fill="#FF6600"/>
            <circle cx="160" cy="88" r="46" fill="rgba(255,255,255,0.14)" stroke="#FF6600" stroke-width="4"/>
            <text x="160" y="102" text-anchor="middle" font-family="Arial, sans-serif" font-size="34" font-weight="bold" fill="#FFFFFF" letter-spacing="2">${escapeHtml(initials)}</text>
            <text x="160" y="156" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#e1e4e8" letter-spacing="1.5">${escapeHtml((collector.badge || 'VERIFIED COLLECTOR').toUpperCase())}</text>
        </svg>`;
        return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
    }

    function getCarGrading(car) {
        if (car && car.grading) return car.grading;
        const cond = (car && car.condition) || '';
        if (cond.includes('MOC')) {
            return { overall: '9.8', corners: 9.7, blister: 10.0, paint: 9.8, rivets: 'Factory Unspun' };
        }
        if (cond.includes('Loose - Mint')) {
            return { overall: '9.3', corners: 0, blister: 0, paint: 9.5, rivets: 'Factory Clean' };
        }
        return { overall: '7.6', corners: 0, blister: 0, paint: 7.5, rivets: 'Original Patina' };
    }

    function createPriceSparkline(car) {
        const base = Number(car.price) || 25;
        const seed = (car.year || 2020) % 7;
        const factors = [0.84, 0.89, 0.87, 0.94, 0.98, 1.0 + (seed * 0.01)];
        const pts = factors.map(f => Number((base * f).toFixed(2)));
        const min = Math.min(...pts);
        const max = Math.max(...pts);
        const avg = (pts.reduce((a, b) => a + b, 0) / pts.length).toFixed(2);
        const deltaPct = (((pts[pts.length - 1] - pts[0]) / pts[0]) * 100).toFixed(1);

        const w = 320, h = 90, pad = 12;
        const coords = pts.map((v, i) => {
            const x = pad + (i / (pts.length - 1)) * (w - pad * 2);
            const y = h - pad - ((v - min) / Math.max(0.5, max - min)) * (h - pad * 2);
            return `${x.toFixed(1)},${y.toFixed(1)}`;
        });
        const areaCoords = `${pad},${h - pad} ${coords.join(' ')} ${w - pad},${h - pad}`;
        const svg = `<svg viewBox="0 0 ${w} ${h}" class="price-sparkline-svg" role="img" aria-label="30-day market value trend">
            <defs>
                <linearGradient id="sparkFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#FF6600" stop-opacity="0.32"/>
                    <stop offset="100%" stop-color="#FF6600" stop-opacity="0.02"/>
                </linearGradient>
            </defs>
            <polygon points="${areaCoords}" fill="url(#sparkFill)"/>
            <polyline fill="none" stroke="#FF6600" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" points="${coords.join(' ')}"/>
            ${coords.map((c, idx) => {
                const [cx, cy] = c.split(',');
                return `<circle cx="${cx}" cy="${cy}" r="${idx === coords.length - 1 ? 4.5 : 3}" fill="#00529B" stroke="#ffffff" stroke-width="1.5"/>`;
            }).join('')}
        </svg>`;

        return { svg, min: min.toFixed(2), max: max.toFixed(2), avg, deltaPct };
    }

    // 4. Toast Notification Helper (aria-live)
    function showToast(message, type = 'success') {
        let container = document.getElementById('hw-toast-container');
        if (!container) {
            container = document.createElement('div');
            container.id = 'hw-toast-container';
            container.className = 'toast-container';
            container.setAttribute('aria-live', 'polite');
            container.setAttribute('role', 'status');
            document.body.appendChild(container);
        }

        const toast = document.createElement('div');
        toast.className = `toast-item toast-${type}`;
        toast.innerHTML = `<span class="toast-dot"></span><span class="toast-msg">${escapeHtml(message)}</span>`;
        container.appendChild(toast);

        requestAnimationFrame(() => toast.classList.add('show'));
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 300);
        }, 3200);
    }

    // 5. Night Track Theme Toggle
    function applyTheme(theme) {
        if (theme === 'night') {
            document.documentElement.setAttribute('data-theme', 'night');
        } else {
            document.documentElement.removeAttribute('data-theme');
        }
        writeStorage(STORAGE_KEYS.THEME, theme);
        const btn = document.getElementById('theme-toggle-btn');
        if (btn) {
            btn.textContent = theme === 'night' ? '☀️' : '🌙';
            btn.title = theme === 'night' ? 'Switch to Daylight Mode' : 'Switch to Night Track Mode';
            btn.setAttribute('aria-label', btn.title);
        }
    }

    // 6. Focus Trap Utility for Modals & Drawers
    let lastFocusedEl = null;
    function trapFocus(containerEl) {
        const focusable = containerEl.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])');
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        first.focus();

        containerEl._trapHandler = (e) => {
            if (e.key !== 'Tab') return;
            if (e.shiftKey && document.activeElement === first) {
                e.preventDefault();
                last.focus();
            } else if (!e.shiftKey && document.activeElement === last) {
                e.preventDefault();
                first.focus();
            }
        };
        containerEl.addEventListener('keydown', containerEl._trapHandler);
    }

    function releaseFocus(containerEl) {
        if (containerEl && containerEl._trapHandler) {
            containerEl.removeEventListener('keydown', containerEl._trapHandler);
            delete containerEl._trapHandler;
        }
        if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
            lastFocusedEl.focus();
            lastFocusedEl = null;
        }
    }

    // 7. Global Quick-Search Modal (Ctrl+K or Header Search)
    function openQuickSearchModal() {
        const cars = getAllCars();
        openModal('Quick Search Marketplace (Ctrl+K)', `
            <input type="text" id="global-quick-search-input" placeholder="Search any car, series, collector, or page..." class="faq-search-box" style="margin-top:0;">
            <div id="global-quick-search-results" class="quick-search-results"></div>
        `);

        const input = document.getElementById('global-quick-search-input');
        const resultsEl = document.getElementById('global-quick-search-results');

        const pages = [
            { title: 'Browse All Cars For Sale', sub: 'Filter 24+ castings by category & condition', href: 'for-sale.html' },
            { title: 'My Garage Dashboard', sub: 'Watchlist, custom listings, orders & trade proposals', href: 'garage.html' },
            { title: 'Collector Profile', sub: 'Edit bio, badge, signature 3D car & view reviews', href: 'profile.html' },
            { title: 'Sell Your Car Studio', sub: 'Create a listing with photo upload & 3D preview', href: 'sell-your-car.html' },
            { title: "Collector's Hub", sub: 'Explore verified collector vaults & 3D showcases', href: 'collectors.html' },
            { title: 'Community Paddock', sub: 'Discuss peg hunts, trades, and customs', href: 'community.html' },
            { title: 'FAQ & Buyer Guide', sub: 'Shipping, fees & authenticity', href: 'faq.html' }
        ];

        function renderResults() {
            const q = input.value.trim().toLowerCase();
            const matchedCars = cars.filter(c =>
                !q || c.name.toLowerCase().includes(q) || c.series.toLowerCase().includes(q) || c.color.toLowerCase().includes(q)
            ).slice(0, 6);

            const matchedPages = pages.filter(p => !q || p.title.toLowerCase().includes(q) || p.sub.toLowerCase().includes(q)).slice(0, 3);

            resultsEl.innerHTML = `
                ${matchedCars.length ? '<div class="qs-heading">Diecast Castings</div>' : ''}
                ${matchedCars.map(c => `
                    <a href="car-detail.html?name=${encodeURIComponent(c.name)}" class="qs-row">
                        <div>
                            <strong>${escapeHtml(c.name)}</strong>
                            <span>${escapeHtml(c.series)} • ${c.year} • ${escapeHtml(c.condition)}</span>
                        </div>
                        <span class="qs-price">$${c.price.toFixed(2)}</span>
                    </a>
                `).join('')}
                ${matchedPages.length ? '<div class="qs-heading" style="margin-top:0.85rem;">Pages</div>' : ''}
                ${matchedPages.map(p => `
                    <a href="${p.href}" class="qs-row">
                        <div>
                            <strong>${escapeHtml(p.title)}</strong>
                            <span>${escapeHtml(p.sub)}</span>
                        </div>
                        <span class="qs-arrow">&rarr;</span>
                    </a>
                `).join('')}
                ${!matchedCars.length && !matchedPages.length ? '<p style="color:#666; text-align:center; padding:1rem;">No matches found.</p>' : ''}
            `;
        }

        input.addEventListener('input', renderResults);
        renderResults();
        setTimeout(() => input.focus(), 50);
    }

    // 8. Quick 3D Inspect Modal
    let activeModalViewer = null;
    function open3DQuickView(carId) {
        const car = getAllCars().find(c => c.id === carId || c.name === carId);
        if (!car) return;

        openModal(`3D Diecast Showcase — ${car.name}`, `
            <div class="hw3d-stage hw3d-stage-modal" id="modal-3d-canvas-host"></div>
            <div class="hw3d-toolbar" style="margin-top:0.85rem;">
                <button type="button" class="btn-outline" id="m3d-spin" style="padding:0.4rem 0.75rem; font-size:0.8rem;">Pause Spin</button>
                <button type="button" class="btn-outline" id="m3d-wire" style="padding:0.4rem 0.75rem; font-size:0.8rem;">Blueprint Mode</button>
                <button type="button" class="btn-outline" id="m3d-lights" style="padding:0.4rem 0.75rem; font-size:0.8rem;">Lights: On</button>
                <button type="button" class="btn-outline" id="m3d-reset" style="padding:0.4rem 0.75rem; font-size:0.8rem;">Reset Angle</button>
            </div>
            <p style="color:#555; font-size:0.9rem; margin:0.9rem 0;">${escapeHtml(car.description)}</p>
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.75rem; padding-top:0.85rem; border-top:1px solid #e1e4e8;">
                <strong style="color:#FF6600; font-size:1.45rem;">$${car.price.toFixed(2)}</strong>
                <div style="display:flex; gap:0.5rem;">
                    <button type="button" class="cta-btn" id="m3d-add-cart" style="padding:0.55rem 1.1rem; font-size:0.9rem;">Add to Cart</button>
                    <a href="car-detail.html?name=${encodeURIComponent(car.name)}" class="view-btn">Full Details</a>
                </div>
            </div>
        `);

        const host = document.getElementById('modal-3d-canvas-host');
        if (window.HW3D && host) {
            if (activeModalViewer) activeModalViewer.destroy();
            activeModalViewer = window.HW3D.createViewer(host, {
                bodyType: car.bodyType,
                paintHex: car.paintHex,
                accentHex: car.accentHex,
                finish: car.finish || 'spectraflame',
                autoSpin: true
            });

            let spinning = true;
            let wired = false;
            let lights = true;

            document.getElementById('m3d-spin').addEventListener('click', (e) => {
                spinning = !spinning;
                activeModalViewer.setAutoSpin(spinning);
                e.currentTarget.textContent = spinning ? 'Pause Spin' : 'Resume Spin';
            });
            document.getElementById('m3d-wire').addEventListener('click', (e) => {
                wired = !wired;
                activeModalViewer.setWireframe(wired);
                e.currentTarget.textContent = wired ? 'Solid Paint' : 'Blueprint Mode';
            });
            document.getElementById('m3d-lights').addEventListener('click', (e) => {
                lights = !lights;
                activeModalViewer.setHeadlights(lights);
                e.currentTarget.textContent = lights ? 'Lights: On' : 'Lights: Off';
            });
            document.getElementById('m3d-reset').addEventListener('click', () => {
                activeModalViewer.resetView();
            });
        }

        document.getElementById('m3d-add-cart').addEventListener('click', () => {
            addToCart(car.id);
        });
    }

    // 9. Unified Header, Footer, Scroll Progress Bar, Cart Drawer & Modal
    function getCurrentPage() {
        const path = window.location.pathname.split('/').pop() || 'index.html';
        return path.toLowerCase();
    }

    function renderUnifiedHeader() {
        const headerEl = document.querySelector('header');
        if (!headerEl) return;

        const currentPage = getCurrentPage();
        const navItems = [
            { href: 'index.html', label: 'Home' },
            { href: 'for-sale.html', label: 'For Sale' },
            { href: 'collectors.html', label: 'Collectors' },
            { href: 'sell-your-car.html', label: 'Sell Your Car' },
            { href: 'community.html', label: 'Community' },
            { href: 'garage.html', label: 'My Garage' }
        ];

        const user = readStorage(STORAGE_KEYS.USER, null);
        const currentTheme = readStorage(STORAGE_KEYS.THEME, 'light');
        const authHtml = user
            ? `<a href="profile.html" class="collector-pill" style="text-decoration:none;" title="Open Collector Profile">🏁 ${escapeHtml(user.username)}</a>
               <button type="button" class="login-btn logout-trigger">Log Out</button>`
            : `<a href="profile.html" class="login-btn${currentPage === 'profile.html' ? ' is-current' : ''}">Profile</a>
               <a href="login.html" class="login-btn${currentPage === 'login.html' ? ' is-current' : ''}">Login</a>
               <a href="login.html?form=signup" class="signup-btn">Sign Up</a>`;

        const navActive = (href) => {
            if (href === 'for-sale.html' && currentPage === 'car-detail.html') return ' class="active"';
            return currentPage === href ? ' class="active"' : '';
        };

        headerEl.innerHTML = `
            <div class="container">
                <a href="index.html"><img src="images/hotwheels-logo.png" alt="Hot Wheels Logo" class="logo"></a>
                <button type="button" class="mobile-nav-toggle" aria-label="Toggle Navigation" aria-expanded="false">
                    <span></span><span></span><span></span>
                </button>
                <nav aria-label="Main Navigation">
                    <ul>
                        ${navItems.map(item => `<li><a href="${item.href}"${navActive(item.href)}>${item.label}</a></li>`).join('')}
                    </ul>
                </nav>
                <div class="user-actions">
                    <button type="button" class="search-trigger-btn" id="theme-toggle-btn" title="${currentTheme === 'night' ? 'Switch to Daylight Mode' : 'Switch to Night Track Mode'}" aria-label="Toggle Theme">${currentTheme === 'night' ? '☀️' : '🌙'}</button>
                    <button type="button" class="search-trigger-btn" id="open-search-btn" title="Quick Search (Ctrl+K)" aria-label="Quick Search">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
                    </button>
                    <button type="button" class="cart-trigger-btn" id="open-cart-btn" aria-label="Open Garage Cart">
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
                        <span>Cart</span>
                        <span class="cart-badge" id="header-cart-badge">0</span>
                    </button>
                    ${authHtml}
                </div>
            </div>
        `;

        const navToggle = headerEl.querySelector('.mobile-nav-toggle');
        if (navToggle) {
            navToggle.addEventListener('click', () => {
                const isOpen = headerEl.classList.toggle('nav-open');
                navToggle.setAttribute('aria-expanded', String(isOpen));
            });
        }

        const logoutBtn = headerEl.querySelector('.logout-trigger');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', () => {
                localStorage.removeItem(STORAGE_KEYS.USER);
                showToast('Signed out of your garage.');
                renderUnifiedHeader();
                updateCartBadge();
            });
        }

        document.getElementById('open-cart-btn').addEventListener('click', openCartDrawer);
        document.getElementById('open-search-btn').addEventListener('click', openQuickSearchModal);
        document.getElementById('theme-toggle-btn').addEventListener('click', () => {
            const isNight = document.documentElement.getAttribute('data-theme') === 'night';
            applyTheme(isNight ? 'light' : 'night');
        });
    }

    function initSharedChrome() {
        applyTheme(readStorage(STORAGE_KEYS.THEME, 'light'));

        if (!document.getElementById('hw-scroll-progress')) {
            const bar = document.createElement('div');
            bar.id = 'hw-scroll-progress';
            bar.className = 'scroll-progress-bar';
            document.body.prepend(bar);

            window.addEventListener('scroll', () => {
                const max = document.documentElement.scrollHeight - window.innerHeight;
                const pct = max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0;
                bar.style.width = pct + '%';
            }, { passive: true });
        }

        renderUnifiedHeader();

        const footer = document.querySelector('footer');
        if (footer) {
            footer.innerHTML = `
                <div class="container">
                    <div class="footer-grid">
                        <div class="footer-brand">
                            <img src="images/hotwheels-logo.png" alt="Hot Wheels Marketplace Logo" class="footer-logo">
                            <p>The collector-first marketplace for buying, selling, and trading diecast cars worldwide. Built by collectors, for collectors.</p>
                        </div>
                        <div class="footer-col">
                            <h4>Marketplace</h4>
                            <ul>
                                <li><a href="for-sale.html">Browse Cars For Sale</a></li>
                                <li><a href="sell-your-car.html">Sell Your Car</a></li>
                                <li><a href="collectors.html">Collector's Hub</a></li>
                                <li><a href="garage.html">My Garage</a></li>
                                <li><a href="profile.html">Collector Profile</a></li>
                                <li><a href="community.html">Community Paddock</a></li>
                            </ul>
                        </div>
                        <div class="footer-col">
                            <h4>Support &amp; Info</h4>
                            <ul>
                                <li><a href="about-us.html">About Us</a></li>
                                <li><a href="faq.html">FAQ &amp; Buyer Guide</a></li>
                                <li><a href="contact.html">Contact Support</a></li>
                                <li><a href="terms.html">Terms of Service</a></li>
                            </ul>
                        </div>
                        <div class="footer-col footer-newsletter-col">
                            <h4>Join Our Newsletter</h4>
                            <p>Get weekly Redline alerts, new drops, and collector spotlights.</p>
                            <form class="newsletter-form" id="shared-newsletter-form">
                                <input type="email" placeholder="Enter your email" required aria-label="Email address">
                                <button type="submit">Subscribe</button>
                            </form>
                        </div>
                    </div>
                    <div class="footer-bottom">
                        <p>&copy; 2025 Hot Wheels Marketplace. All Rights Reserved. Independent collector platform; not affiliated with Mattel, Inc.</p>
                    </div>
                </div>
            `;

            const newsletterForm = document.getElementById('shared-newsletter-form');
            if (newsletterForm) {
                newsletterForm.addEventListener('submit', (e) => {
                    e.preventDefault();
                    const input = newsletterForm.querySelector('input');
                    const email = input.value.trim();
                    if (email) {
                        showToast(`Subscribed ${email} to weekly collector drops!`);
                        input.value = '';
                    }
                });
            }
        }

        if (!document.getElementById('hw-cart-drawer')) {
            const drawer = document.createElement('div');
            drawer.id = 'hw-cart-drawer';
            drawer.className = 'cart-drawer-backdrop';
            drawer.innerHTML = `
                <aside class="cart-drawer" role="dialog" aria-modal="true" aria-label="Shopping Cart">
                    <div class="cart-drawer-header">
                        <h3>Your Garage Cart</h3>
                        <button type="button" class="modal-close-btn" id="close-cart-btn" aria-label="Close Cart">&times;</button>
                    </div>
                    <div class="cart-drawer-body" id="cart-drawer-items"></div>
                    <div class="cart-drawer-footer" id="cart-drawer-footer"></div>
                </aside>
            `;
            document.body.appendChild(drawer);

            drawer.addEventListener('click', (e) => {
                if (e.target === drawer) closeCartDrawer();
            });
            document.getElementById('close-cart-btn').addEventListener('click', closeCartDrawer);
        }

        if (!document.getElementById('hw-modal-backdrop')) {
            const modal = document.createElement('div');
            modal.id = 'hw-modal-backdrop';
            modal.className = 'hw-modal-backdrop';
            modal.innerHTML = `
                <div class="hw-modal" role="dialog" aria-modal="true" aria-labelledby="hw-modal-title">
                    <div class="hw-modal-header">
                        <h3 id="hw-modal-title">Details</h3>
                        <button type="button" class="modal-close-btn" id="hw-modal-close" aria-label="Close Modal">&times;</button>
                    </div>
                    <div class="hw-modal-body" id="hw-modal-body"></div>
                </div>
            `;
            document.body.appendChild(modal);
            modal.addEventListener('click', (e) => {
                if (e.target === modal) closeModal();
            });
            document.getElementById('hw-modal-close').addEventListener('click', closeModal);
        }

        let btt = document.querySelector('.back-to-top');
        if (!btt) {
            btt = document.createElement('a');
            btt.href = '#';
            btt.className = 'back-to-top';
            btt.setAttribute('aria-label', 'Back to top');
            btt.innerHTML = '&#9650;';
            document.body.appendChild(btt);
        }
        window.addEventListener('scroll', () => {
            btt.style.display = window.pageYOffset > 300 ? 'flex' : 'none';
        }, { passive: true });
        btt.addEventListener('click', (e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });

        updateCartBadge();
        renderCompareTray();
    }

    document.addEventListener('keydown', (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
            e.preventDefault();
            openQuickSearchModal();
        } else if (e.key === 'Escape') {
            closeModal();
            closeCartDrawer();
        }
    });

    function updateCartBadge() {
        const badge = document.getElementById('header-cart-badge');
        if (!badge) return;
        const count = getCart().reduce((sum, item) => sum + item.qty, 0);
        badge.textContent = count;
        badge.style.display = count > 0 ? 'inline-flex' : 'none';
    }

    function openCartDrawer() {
        lastFocusedEl = document.activeElement;
        renderCartDrawer();
        const backdrop = document.getElementById('hw-cart-drawer');
        if (backdrop) {
            backdrop.classList.add('open');
            document.body.style.overflow = 'hidden';
            trapFocus(backdrop.querySelector('.cart-drawer'));
        }
    }

    function closeCartDrawer() {
        const backdrop = document.getElementById('hw-cart-drawer');
        if (backdrop && backdrop.classList.contains('open')) {
            backdrop.classList.remove('open');
            document.body.style.overflow = '';
            releaseFocus(backdrop.querySelector('.cart-drawer'));
        }
    }

    function renderCartDrawer() {
        const itemsEl = document.getElementById('cart-drawer-items');
        const footerEl = document.getElementById('cart-drawer-footer');
        if (!itemsEl || !footerEl) return;

        const cart = getCart();
        if (cart.length === 0) {
            itemsEl.innerHTML = `
                <div class="empty-state">
                    <div class="empty-icon">🏎️</div>
                    <h4>Your Garage Cart is Empty</h4>
                    <p>Browse our verified collector listings to add rare castings to your order.</p>
                    <a href="for-sale.html" class="cta-btn" style="display:inline-block; margin-top:1rem;">Browse Cars</a>
                </div>
            `;
            footerEl.innerHTML = '';
            return;
        }

        itemsEl.innerHTML = cart.map(item => `
            <div class="cart-item">
                <img src="${getCarImage(item)}" alt="${escapeHtml(item.name)}" class="cart-item-thumb">
                <div class="cart-item-info">
                    <h5>${escapeHtml(item.name)}</h5>
                    <span class="cart-item-meta">${escapeHtml(item.series)} • $${item.price.toFixed(2)}</span>
                    <div class="cart-qty-row">
                        <button type="button" class="qty-btn" data-cart-dec="${escapeHtml(item.id)}" aria-label="Decrease quantity">-</button>
                        <span>${item.qty}</span>
                        <button type="button" class="qty-btn" data-cart-inc="${escapeHtml(item.id)}" aria-label="Increase quantity">+</button>
                        <button type="button" class="cart-remove-btn" data-cart-del="${escapeHtml(item.id)}">Remove</button>
                    </div>
                </div>
            </div>
        `).join('');

        itemsEl.querySelectorAll('[data-cart-dec]').forEach(btn => {
            btn.addEventListener('click', () => updateCartQty(btn.getAttribute('data-cart-dec'), -1));
        });
        itemsEl.querySelectorAll('[data-cart-inc]').forEach(btn => {
            btn.addEventListener('click', () => updateCartQty(btn.getAttribute('data-cart-inc'), 1));
        });
        itemsEl.querySelectorAll('[data-cart-del]').forEach(btn => {
            btn.addEventListener('click', () => removeFromCart(btn.getAttribute('data-cart-del')));
        });

        const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
        const shipping = subtotal >= 75 ? 0 : 4.99;
        const total = subtotal + shipping;

        footerEl.innerHTML = `
            <div class="cart-summary-row"><span>Subtotal</span><strong>$${subtotal.toFixed(2)}</strong></div>
            <div class="cart-summary-row"><span>Protected Shipping</span><strong>${shipping === 0 ? 'FREE' : '$' + shipping.toFixed(2)}</strong></div>
            <div class="cart-summary-row cart-total"><span>Total</span><strong>$${total.toFixed(2)}</strong></div>
            <button type="button" class="cta-btn" id="demo-checkout-btn" style="width:100%; margin-top:0.75rem;">Complete Demo Order</button>
        `;

        document.getElementById('demo-checkout-btn').addEventListener('click', () => {
            const orderNum = 'HW-' + Math.floor(100000 + Math.random() * 900000);
            const orders = getOrders();
            orders.unshift({
                orderNum,
                date: new Date().toLocaleDateString(),
                items: cart.map(i => ({ name: i.name, qty: i.qty, price: i.price })),
                total: total.toFixed(2)
            });
            writeStorage(STORAGE_KEYS.ORDERS, orders);

            saveCart([]);
            closeCartDrawer();
            openModal('Order Confirmed (Demo)', `
                <div style="text-align:center; padding: 1rem 0;">
                    <div style="font-size:3rem; margin-bottom:0.5rem;">✅</div>
                    <h4 style="color:#00529B; font-size:1.8rem; margin-bottom:0.5rem;">Order #${orderNum}</h4>
                    <p style="color:#555; margin-bottom:1.25rem;">Your demo order has been saved to <a href="garage.html" style="color:#00529B; font-weight:700;">My Garage &rarr; Order History</a>.</p>
                    <div style="display:flex; gap:0.75rem; justify-content:center; flex-wrap:wrap;">
                        <a href="garage.html" class="cta-btn">View Order in Garage</a>
                        <a href="for-sale.html" class="btn-outline">Continue Browsing</a>
                    </div>
                </div>
            `);
        });
    }

    function openModal(title, htmlContent) {
        lastFocusedEl = document.activeElement;
        const backdrop = document.getElementById('hw-modal-backdrop');
        const titleEl = document.getElementById('hw-modal-title');
        const bodyEl = document.getElementById('hw-modal-body');
        if (!backdrop || !titleEl || !bodyEl) return;
        titleEl.textContent = title;
        bodyEl.innerHTML = htmlContent;
        backdrop.classList.add('open');
        document.body.style.overflow = 'hidden';
        trapFocus(backdrop.querySelector('.hw-modal'));
    }

    function closeModal() {
        if (activeModalViewer) {
            activeModalViewer.destroy();
            activeModalViewer = null;
        }
        const backdrop = document.getElementById('hw-modal-backdrop');
        if (backdrop && backdrop.classList.contains('open')) {
            backdrop.classList.remove('open');
            document.body.style.overflow = '';
            releaseFocus(backdrop.querySelector('.hw-modal'));
        }
    }

    function initScrollReveal() {
        const els = document.querySelectorAll('.scroll-animation');
        if (!els.length) return;
        if (!('IntersectionObserver' in window)) {
            els.forEach(el => el.classList.add('animate'));
            return;
        }
        const obs = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate');
                    obs.unobserve(entry.target);
                }
            });
        }, { threshold: 0.08 });
        els.forEach(el => obs.observe(el));
    }

    function initStatCounters() {
        const counters = document.querySelectorAll('[data-count-to]');
        if (!counters.length || !('IntersectionObserver' in window)) return;

        const obs = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;
                const el = entry.target;
                const target = parseInt(el.getAttribute('data-count-to'), 10);
                const suffix = el.getAttribute('data-count-suffix') || '';
                const duration = 1100;
                const start = performance.now();

                function tick(now) {
                    const p = Math.min(1, (now - start) / duration);
                    const eased = 1 - Math.pow(1 - p, 3);
                    const current = Math.round(target * eased);
                    el.textContent = current.toLocaleString() + suffix;
                    if (p < 1) requestAnimationFrame(tick);
                }
                requestAnimationFrame(tick);
                obs.unobserve(el);
            });
        }, { threshold: 0.3 });

        counters.forEach(c => obs.observe(c));
    }

    function attachCardTiltEffects(scope = document) {
        if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        scope.querySelectorAll('.car-card, .category-card').forEach(card => {
            if (card.dataset.tiltAttached) return;
            card.dataset.tiltAttached = '1';
            card.addEventListener('pointermove', (e) => {
                if (e.pointerType !== 'mouse') return;
                const rect = card.getBoundingClientRect();
                const x = (e.clientX - rect.left) / rect.width - 0.5;
                const y = (e.clientY - rect.top) / rect.height - 0.5;
                card.style.transform = `perspective(900px) rotateX(${(-y * 5).toFixed(2)}deg) rotateY(${(x * 5).toFixed(2)}deg) translateY(-5px)`;
            });
            card.addEventListener('pointerleave', () => {
                card.style.transform = '';
            });
        });
    }

    function getFollowedCollectors() {
        return readStorage(STORAGE_KEYS.FOLLOWS, []);
    }

    function toggleFollowCollector(collectorId) {
        const list = getFollowedCollectors();
        const idx = list.indexOf(collectorId);
        let followed = false;
        if (idx === -1) {
            list.push(collectorId);
            followed = true;
        } else {
            list.splice(idx, 1);
        }
        writeStorage(STORAGE_KEYS.FOLLOWS, list);
        showToast(followed ? 'Following collector!' : 'Unfollowed collector.');
        return followed;
    }

    function getUserProfile() {
        const user = readStorage(STORAGE_KEYS.USER, null);
        const saved = readStorage(STORAGE_KEYS.PROFILE, null);
        const baseHandle = (user && user.username) ? user.username : 'CollectorGuest';
        return {
            id: 'me',
            handle: (saved && saved.handle) || baseHandle,
            name: (saved && saved.name) || 'Hot Wheels Enthusiast',
            badge: (saved && saved.badge) || 'Verified Collector',
            specialty: (saved && saved.specialty) || 'Redlines, JDM Legends & Custom Builds',
            location: (saved && saved.location) || 'United States',
            avatarColor: (saved && saved.avatarColor) || '#00529B',
            signatureCarId: (saved && saved.signatureCarId) || 'hw-bone-shaker',
            memberSince: (saved && saved.memberSince) || '2025',
            bio: (saved && saved.bio) || 'Building a curated 1:64 diecast garage. Open to verified marketplace trades and collector discussions.'
        };
    }

    function saveUserProfile(profile) {
        writeStorage(STORAGE_KEYS.PROFILE, profile);
        const user = readStorage(STORAGE_KEYS.USER, null);
        if (user && profile.handle) {
            writeStorage(STORAGE_KEYS.USER, { ...user, username: profile.handle });
            renderUnifiedHeader();
            updateCartBadge();
        }
    }

    function getCollectorReviews(targetKey) {
        const all = readStorage(STORAGE_KEYS.REVIEWS, {});
        if (all[targetKey] && all[targetKey].length > 0) return all[targetKey];
        return [
            { author: 'Mark T.', rating: 5, date: '2 weeks ago', text: 'Shipped inside a rigid protector case with zero corner wear. Top-tier collector!' },
            { author: 'Sarah L.', rating: 5, date: '1 month ago', text: 'Accurate condition grading and super fast communication.' }
        ];
    }

    function addCollectorReview(targetKey, review) {
        const all = readStorage(STORAGE_KEYS.REVIEWS, {});
        const current = getCollectorReviews(targetKey);
        all[targetKey] = [{ ...review, date: 'Just now' }, ...current];
        writeStorage(STORAGE_KEYS.REVIEWS, all);
    }

    window.HWMarketplace = {
        BASE_CARS,
        COLLECTORS,
        DEFAULT_THREADS,
        STORAGE_KEYS,
        getAllCars,
        getCustomListings,
        saveCustomListings,
        getCart,
        addToCart,
        getWatchlist,
        toggleWatchlist,
        getOrders,
        getOffers,
        getTrades,
        recordOffer,
        recordTrade,
        getFollowedCollectors,
        toggleFollowCollector,
        getUserProfile,
        saveUserProfile,
        getCollectorReviews,
        addCollectorReview,
        getCompareList,
        toggleCompare,
        renderCompareTray,
        createCarSvgDataUri,
        getCarImage,
        createCollectorSvgDataUri,
        getCarGrading,
        createPriceSparkline,
        readStorage,
        writeStorage,
        escapeHtml,
        showToast,
        openModal,
        closeModal,
        openCartDrawer,
        open3DQuickView,
        openQuickSearchModal,
        attachCardTiltEffects
    };

    document.addEventListener('DOMContentLoaded', () => {
        initSharedChrome();
        initScrollReveal();
        initStatCounters();
        attachCardTiltEffects();
    });
})();
