import { Routes, Route } from "react-router-dom";

import HomePage from "../pages/Home/HomePage";
import ProductsPage from "../pages/Products/ProductsPage";
import ProductDetailsPage from "../pages/ProductDetails/ProductDetailsPage";

function Router() {
    return (
        <Routes>
            <Route path="/" element={<HomePage />} />

            <Route path="/products" element={<ProductsPage />} />

            <Route path="/products/:slug" element={<ProductDetailsPage />} />
        </Routes>
    );
}

export default Router;
