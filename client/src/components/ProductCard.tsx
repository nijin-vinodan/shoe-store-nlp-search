import React from 'react';
import type { Product } from '../types';
import placeholderImg from '../assets/shoe-placeholder.jpg';

interface ProductCardProps {
    product: Product;
    onAddToCart: () => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
    return (
        <div className="product-card">
            <div className="product-image-container">
                <img
                    src={product.imageUrl}
                    alt={product.name}
                    onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.onerror = null; // Prevent infinite loop
                        target.src = placeholderImg;
                    }}
                    className="product-image"
                />
            </div>

            <div className="product-info">
                <p className="product-brand">
                    {product.brand}
                </p>
                <h3 className="product-name">
                    {product.name}
                </h3>

                {product.sizes && product.sizes.length > 0 && (
                    <div className="product-sizes">
                        {product.sizes.slice(0, 5).map(size => (
                            <span key={size} className="size-pill">{size}</span>
                        ))}
                        {product.sizes.length > 5 && (
                            <span className="size-pill">+{product.sizes.length - 5}</span>
                        )}
                    </div>
                )}

                <div className="product-footer">
                    <span className="product-price">
                        ${product.price}
                    </span>
                    <button
                        onClick={(e) => {
                            e.stopPropagation();
                            onAddToCart();
                        }}
                        className="add-to-cart-btn"
                    >
                        Add to Cart
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;
