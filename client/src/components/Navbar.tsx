import React from 'react';

interface NavbarProps {
    searchQuery: string;
    setSearchQuery: (query: string) => void;
    cartCount: number;
}

const Navbar: React.FC<NavbarProps> = ({ searchQuery, setSearchQuery, cartCount }) => {
    return (
        <nav style={{
            position: 'sticky',
            top: 0,
            zIndex: 100,
            backgroundColor: 'rgba(255, 255, 255, 0.8)',
            backdropFilter: 'blur(12px)',
            borderBottom: '1px solid var(--color-border)',
            padding: '16px 0'
        }}>
            <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                {/* Logo */}
                <div style={{ fontSize: '24px', fontWeight: 800, letterSpacing: '-0.5px' }}>
                    SHOE<span style={{ color: 'var(--color-text-light)' }}>STORE</span>
                </div>

                {/* Search Bar */}
                <div style={{ flex: 1, maxWidth: '400px', margin: '0 24px' }}>
                    <input
                        type="text"
                        placeholder="Search for shoes..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className={`search-input ${searchQuery ? 'active' : ''}`}
                    />
                </div>

                {/* Cart & Actions */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                    <div style={{ position: 'relative', cursor: 'pointer' }}>
                        <span style={{ fontSize: '24px' }}>🛍️</span>
                        {cartCount > 0 && (
                            <span style={{
                                position: 'absolute',
                                top: '-8px',
                                right: '-8px',
                                backgroundColor: 'var(--color-accent)',
                                color: 'white',
                                fontSize: '10px',
                                fontWeight: 'bold',
                                height: '20px',
                                width: '20px',
                                borderRadius: '50%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center'
                            }}>
                                {cartCount}
                            </span>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
