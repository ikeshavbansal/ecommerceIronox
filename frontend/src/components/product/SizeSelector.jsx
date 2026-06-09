function SizeSelector({ sizes, selectedSize, onSelect }) {
    return (
        <div className="mt-8">
            <h3 className="mb-4 text-lg font-medium">Size</h3>

            <div className="flex gap-3">
                {sizes.map((size) => (
                    <button
                        key={size}
                        onClick={() => onSelect(size)}
                        className={`
                h-12
                w-12
                rounded-xl
                border
                transition
  
                ${
                    selectedSize === size
                        ? "border-yellow-500 bg-yellow-500 text-black"
                        : "border-neutral-700"
                }
              `}
                    >
                        {size}
                    </button>
                ))}
            </div>
        </div>
    );
}

export default SizeSelector;
