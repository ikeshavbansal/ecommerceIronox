import { Link } from "react-router-dom";

function Navbar() {
    return (
        <header
            className="
            sticky
            top-0
            z-50
            border-b
            border-neutral-800
            bg-black/80
            backdrop-blur-md
            "
        >
            <div
                className="
                mx-auto
                flex
                h-16
                max-w-7xl
                items-center
                justify-between
                px-6
                "
            >
                <Link
                    to="/"
                    className="
                    text-2xl
                    font-bold
                    tracking-wider
                    text-yellow-500
                    "
                >
                    IRONOX
                </Link>

                <nav className="flex gap-8">
                    <Link to="/">Home</Link>

                    <Link to="/products">Products</Link>
                </nav>
            </div>
        </header>
    );
}

export default Navbar;
