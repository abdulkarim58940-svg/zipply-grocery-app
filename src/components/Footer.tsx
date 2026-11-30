import React from 'react';
import type { Category } from '../types';

interface FooterProps {
  categories: Category[];
  onSelectCategory: (categoryId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ categories, onSelectCategory }) => {
  return (
    <footer className="zipply-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <h4 style={{ margin: '0 0 14px', fontSize: 16, fontWeight: 800 }}>Useful Links</h4>
            <div className="footer-links">
              <span>About Zipply</span>
              <span>Privacy</span>
              <span>Partner Hubs</span>
              <span>Careers</span>
              <span>Terms</span>
              <span>Franchise</span>
              <span>Blog</span>
              <span>FAQs</span>
              <span>Seller Portal</span>
              <span>Press</span>
              <span>Security</span>
              <span>Delivery Fleet</span>
            </div>
          </div>

          <div>
            <h4 style={{ margin: '0 0 14px', fontSize: 16, fontWeight: 800 }}>
              Categories
            </h4>
            <div className="footer-links">
              {categories.slice(0, 18).map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    onSelectCategory(cat.id);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  style={{
                    border: 'none',
                    background: 'transparent',
                    textAlign: 'left',
                    padding: 0,
                    color: '#666',
                    fontSize: 13.5,
                  }}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div
          style={{
            marginTop: 28,
            paddingTop: 18,
            borderTop: '1px solid #ececec',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 12,
            fontSize: 12.5,
            color: '#666',
          }}
        >
          <span>© Zipply Commerce Pvt. Ltd. • Everything delivered in minutes.</span>
          <div style={{ display: 'flex', gap: 10 }}>
            <span style={{ background: '#1C1C1C', color: '#fff', padding: '6px 12px', borderRadius: 8, fontWeight: 700, fontSize: 12 }}>
              App Store
            </span>
            <span style={{ background: '#1C1C1C', color: '#fff', padding: '6px 12px', borderRadius: 8, fontWeight: 700, fontSize: 12 }}>
              Google Play
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
