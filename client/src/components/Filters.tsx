import React from 'react';

interface FiltersProps {
    selectedBrands: string[];
    setSelectedBrands: (brands: string[]) => void;
    selectedSizes: number[];
    setSelectedSizes: (sizes: number[]) => void;
    sortOrder: 'asc' | 'desc' | undefined;
    setSortOrder: (sort: 'asc' | 'desc' | undefined) => void;
    brands: string[];
}

const SIZES = [6, 7, 8, 9, 10, 11, 12];

const Filters: React.FC<FiltersProps> = ({
    selectedBrands, setSelectedBrands,
    selectedSizes, setSelectedSizes,
    sortOrder, setSortOrder,
    brands
}) => {
    // Helper to toggle brand selection
    const toggleBrand = (brand: string) => {
        if (selectedBrands.includes(brand)) {
            setSelectedBrands(selectedBrands.filter(b => b !== brand));
        } else {
            setSelectedBrands([...selectedBrands, brand]);
        }
    };

    // Helper to toggle size selection
    const toggleSize = (size: number) => {
        if (selectedSizes.includes(size)) {
            setSelectedSizes(selectedSizes.filter(s => s !== size));
        } else {
            setSelectedSizes([...selectedSizes, size]);
        }
    };

    return (
        <div className="filters-sidebar">
            <div className="filters-sticky">
                {/* Sort */}
                <div className="filter-section">
                    <h4 className="filter-title">Sort By</h4>
                    <select
                        value={sortOrder || ''}
                        onChange={(e) => setSortOrder(e.target.value as 'asc' | 'desc' | undefined)}
                        className="sort-select"
                    >
                        <option value="">Relevant</option>
                        <option value="asc">Price: Low to High</option>
                        <option value="desc">Price: High to Low</option>
                    </select>
                </div>

                {/* Brand Filter */}
                <div className="filter-section">
                    <h4 className="filter-title">Brand</h4>
                    <div className="filter-options">
                        <label className="filter-label">
                            <input
                                type="checkbox"
                                checked={selectedBrands.length === 0}
                                onChange={() => setSelectedBrands([])}
                            />
                            All Brands
                        </label>
                        {brands.map(brand => (
                            <label key={brand} className="filter-label">
                                <input
                                    type="checkbox"
                                    checked={selectedBrands.includes(brand)}
                                    onChange={() => toggleBrand(brand)}
                                />
                                {brand}
                            </label>
                        ))}
                    </div>
                </div>

                {/* Size Filter */}
                <div>
                    <h4 className="filter-title">Size</h4>
                    <div className="size-grid">
                        {SIZES.map(size => (
                            <button
                                key={size}
                                onClick={() => toggleSize(size)}
                                className={`size-button ${selectedSizes.includes(size) ? 'active' : ''}`}
                            >
                                {size}
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Filters;
