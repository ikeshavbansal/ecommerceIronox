import { Link } from "react-router-dom";

function ProductCard({ product }) {
    return (
        <Link
            to={`/products/${product.slug}`}
            className="
            group
            overflow-hidden
            rounded-3xl
            border
            border-neutral-800
            bg-neutral-950
            transition
            hover:-translate-y-2
            "
        >
            <div
                className="
                h-[280px]
                overflow-hidden
                "
            >
                <img
                    src={product.variants?.[0]?.image}
                    alt={product.name}
                    className="
                    h-full
                    w-full
                    object-contain
                    transition
                    duration-500
                    group-hover:scale-105
                    "
                />
            </div>

            <div className="p-5">
                <h3
                    className="
                    text-xl
                    font-semibold
                    "
                >
                    {product.name}
                </h3>

                <p
                    className="
                    mt-2
                    text-neutral-400
                    "
                >
                    ₹{product.basePrice.toLocaleString()}
                </p>
            </div>
        </Link>
    );
}

export default ProductCard;
