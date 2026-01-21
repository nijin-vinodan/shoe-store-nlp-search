import React from 'react';
import type { Product } from '../types';
import ProductCard from './ProductCard';

interface ProductGridProps {
    products: Product[];
    loading: boolean;
    onAddToCart: () => void;
    resultsMessage?: string;
}

const ProductGrid: React.FC<ProductGridProps> = ({ products, loading, onAddToCart, resultsMessage }) => {
    if (loading) {
        return <div className="loading-state">Loading products...</div>;
    }

    if (products.length === 0) {
        return (
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                {resultsMessage && (
                    <div style={{ marginBottom: '24px', fontSize: '16px', color: 'var(--color-text-light)' }}>
                        {resultsMessage}
                    </div>
                )}
                <div className="empty-state">No products found matching your criteria.</div>
            </div>
        );
    }

    return (
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
            {resultsMessage && (
                <div style={{ marginBottom: '24px', fontSize: '16px', color: 'var(--color-text-light)' }}>
                    {resultsMessage}
                </div>
            )}
            <div className="product-grid">
                {products.map(product => (
                    <ProductCard
                        key={product._id}
                        product={product}
                        onAddToCart={onAddToCart}
                    />
                ))}
            </div>
        </div>
    );
};

export default ProductGrid;
