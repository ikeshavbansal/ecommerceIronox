export const products = [
    {
        id: "1",
        slug: "ironox-apex",

        name: "IronOx Apex",

        description: "Built for speed and endurance.",

        basePrice: 69999,

        featured: true,

        variants: [
            {
                id: "v1",

                color: "Matte Black",

                size: "S",

                stock: 8,

                image: "/images/apex-black.webp",

                priceModifier: 0,
            },

            {
                id: "v2",

                color: "Matte Black",

                size: "M",

                stock: 12,

                image: "/images/apex-black.webp",

                priceModifier: 0,
            },

            {
                id: "v3",

                color: "Crimson Red",

                size: "M",

                stock: 4,

                image: "/images/apex-red.webp",

                priceModifier: 2000,
            },
        ],
    },

    {
        id: "2",

        slug: "ironox-titan",

        name: "IronOx Titan",

        description: "Conquer every terrain.",

        basePrice: 89999,

        featured: true,

        variants: [],
    },
];
