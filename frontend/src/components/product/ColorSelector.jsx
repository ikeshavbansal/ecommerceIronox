function ColorSelector({ colors, selectedColor, onSelect }) {
    return (
        <div className="mt-8">
            <h3 className="mb-4 text-lg font-medium">Color</h3>

            <div className="flex gap-3">
                {colors.map((color) => (
                    <button
                        key={color}
                        onClick={() => onSelect(color)}
                        className={`
                rounded-full
                border
                px-4
                py-2
                transition
  
                ${
                    selectedColor === color
                        ? "border-yellow-500 bg-yellow-500 text-black"
                        : "border-neutral-700"
                }
              `}
                    >
                        {color}
                    </button>
                ))}
            </div>
        </div>
    );
}

export default ColorSelector;
