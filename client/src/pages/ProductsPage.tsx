import { useState, useEffect } from 'react';
import Filters from '../components/Filters';
import ProductGrid from '../components/ProductGrid';
import { fetchProducts } from '../services/productService';
import type { Product } from '../types';

interface ProductsPageProps {
    searchQuery: string;
    onAddToCart: () => void;
}

const ProductsPage: React.FC<ProductsPageProps> = ({ searchQuery, onAddToCart }) => {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [availableBrands, setAvailableBrands] = useState<string[]>([]);

    // Filter States
    const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
    const [selectedSizes, setSelectedSizes] = useState<number[]>([]);
    const [sortOrder, setSortOrder] = useState<'asc' | 'desc' | undefined>();

    useEffect(() => {
        const loadProducts = async () => {
            setLoading(true);
            try {
                const data = await fetchProducts({
                    q: searchQuery,
                    brand: selectedBrands,
                    size: selectedSizes,
                    sort: sortOrder
                });
                setProducts(data);

                // Extract brands only on initial load (when no filters are applied)
                if (availableBrands.length === 0 && !searchQuery && selectedBrands.length === 0 && selectedSizes.length === 0) {
                    const brands = Array.from(new Set(data.map(p => p.brand))).sort();
                    setAvailableBrands(brands);
                } else if (availableBrands.length === 0) {
                    // Try to populate if empty as fallback
                    const brands = Array.from(new Set(data.map(p => p.brand))).sort();
                    if (availableBrands.length === 0) {
                        setAvailableBrands(brands);
                    }
                }

            } catch (error) {
                console.error("Error loading products", error);
            } finally {
                setLoading(false);
            }
        };

        // Debounce search slightly
        const timeoutId = setTimeout(() => {
            loadProducts();
        }, 300);

        return () => clearTimeout(timeoutId);
    }, [searchQuery, selectedBrands, selectedSizes, sortOrder, availableBrands.length]);

    // Generate results message
    let resultsMessage = '';
    if (searchQuery || selectedBrands.length > 0 || selectedSizes.length > 0) {
        const parts = [];
        if (selectedBrands.length > 0) parts.push(selectedBrands.join(', '));
        if (selectedSizes.length > 0) parts.push(`Size ${selectedSizes.join(', ')}`);
        if (searchQuery) parts.push(`"${searchQuery}"`);

        resultsMessage = `Showing results for ${parts.join(' ')}`;
    }

    return (
        <div style={{ width: '100%', display: 'flex', gap: '32px' }}>
            <Filters
                selectedBrands={selectedBrands}
                setSelectedBrands={setSelectedBrands}
                selectedSizes={selectedSizes}
                setSelectedSizes={setSelectedSizes}
                sortOrder={sortOrder}
                setSortOrder={setSortOrder}
                brands={availableBrands}
            />

            <ProductGrid
                products={products}
                loading={loading}
                onAddToCart={onAddToCart}
                resultsMessage={resultsMessage}
            />
        </div>
    );
};

export default ProductsPage;
