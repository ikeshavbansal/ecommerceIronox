import ProductCard from "../../components/product/ProductCard";

import { useGetProductsQuery } from "../../api/productsApi";

function ProductGrid() {
    const { data = [], isLoading } = useGetProductsQuery();

    if (isLoading) return <p>Loading...</p>;

    return (
        <section
            className="
            mx-auto
            max-w-7xl
            px-6
            py-20
            "
        >
            <div
                className="
                grid
                gap-8
                md:grid-cols-2
                lg:grid-cols-4
                "
            >
                {data.map((product) => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>
        </section>
    );
}

export default ProductGrid;
