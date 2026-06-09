import { useEffect, useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import { useDispatch } from "react-redux";

import { useGetProductBySlugQuery } from "../../api/productsApi";

import BikeViewer from "../../components/product/BikeViewer";
import ColorSelector from "../../components/product/ColorSelector";
import SizeSelector from "../../components/product/SizeSelector";

import { setVariant } from "../../features/product/activeVariantSlice";

function ProductDetailsPage() {
    const dispatch = useDispatch();

    const { slug } = useParams();

    const { data: product, isLoading } = useGetProductBySlugQuery(slug);

    const colors = useMemo(() => {
        if (!product) return [];

        return [...new Set(product.variants.map((variant) => variant.color))];
    }, [product]);

    const [selectedColor, setSelectedColor] = useState("");

    const availableSizes = useMemo(() => {
        if (!product || !selectedColor) return [];

        return product.variants
            .filter((variant) => variant.color === selectedColor)
            .map((variant) => variant.size);
    }, [product, selectedColor]);

    const [selectedSize, setSelectedSize] = useState("");

    useEffect(() => {
        if (colors.length > 0) {
            setSelectedColor(colors[0]);
        }
    }, [colors]);

    useEffect(() => {
        if (availableSizes.length > 0) {
            setSelectedSize(availableSizes[0]);
        }
    }, [availableSizes]);

    const activeVariant = useMemo(() => {
        if (!product) return null;

        return product.variants.find(
            (variant) =>
                variant.color === selectedColor && variant.size === selectedSize
        );
    }, [product, selectedColor, selectedSize]);

    useEffect(() => {
        if (!activeVariant || !product) return;

        dispatch(
            setVariant({
                variantId: activeVariant.id,

                color: activeVariant.color,

                size: activeVariant.size,

                image: activeVariant.image,

                stock: activeVariant.stock,

                finalPrice: product.basePrice + activeVariant.priceModifier,
            })
        );
    }, [dispatch, activeVariant, product]);

    if (isLoading) {
        return <div className="py-20 text-center">Loading...</div>;
    }

    if (!product) {
        return <div className="py-20 text-center">Product not found</div>;
    }

    if (!activeVariant) {
        return null;
    }

    const finalPrice = product.basePrice + activeVariant.priceModifier;

    return (
        <div
            className="
                mx-auto
                grid
                max-w-7xl
                gap-12
                px-6
                py-20
                lg:grid-cols-2
            "
        >
            <BikeViewer image={activeVariant.image} />

            <div>
                <h1
                    className="
                        text-5xl
                        font-bold
                    "
                >
                    {product.name}
                </h1>

                <p
                    className="
                        mt-5
                        text-neutral-400
                    "
                >
                    {product.description}
                </p>

                <div className="mt-8">
                    <h3
                        className="
                            mb-3
                            text-sm
                            font-semibold
                            uppercase
                            tracking-wider
                        "
                    >
                        Color
                    </h3>

                    <ColorSelector
                        colors={colors}
                        selectedColor={selectedColor}
                        onSelect={setSelectedColor}
                    />
                </div>

                <div className="mt-8">
                    <h3
                        className="
                            mb-3
                            text-sm
                            font-semibold
                            uppercase
                            tracking-wider
                            "
                    >
                        Size
                    </h3>

                    <SizeSelector
                        sizes={availableSizes}
                        selectedSize={selectedSize}
                        onSelect={setSelectedSize}
                    />
                </div>

                <div
                    className="
                        mt-8
                        text-3xl
                        font-semibold
                    "
                >
                    ₹{finalPrice.toLocaleString()}
                </div>

                <p
                    className="
                        mt-3
                        text-sm
                        text-neutral-400
                    "
                >
                    Stock: {activeVariant.stock}
                </p>

                <button
                    className="
                        mt-8
                        rounded-lg
                        bg-white
                        px-8
                        py-4
                        font-semibold
                        text-black
                        transition
                        hover:opacity-90
                    "
                >
                    Add To Cart
                </button>
            </div>
        </div>
    );
}

export default ProductDetailsPage;
