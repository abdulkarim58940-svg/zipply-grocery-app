import React, { useState } from 'react';
import { LogOut, Package, RotateCcw, Smartphone, User, Wallet, X } from 'lucide-react';
import type { Order } from '../types';

interface AccountModalProps {
  open: boolean;
  onClose: () => void;
  user: { name: string; phone: string } | null;
  onLogin: (user: { name: string; phone: string }) => void;
  onLogout: () => void;
  orders: Order[];
  onTrackOrder: (order: Order) => void;
  onReorder: (order: Order) => void;
}

export const AccountModal: React.FC<AccountModalProps> = ({
  open,
  onClose,
  user,
  onLogin,
  onLogout,
  orders,
  onTrackOrder,
  onReorder,
}) => {
  const [nameInput, setNameInput] = useState('Aarav Mehta');
  const [phoneInput, setPhoneInput] = useState('9876543210');

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nameInput.trim() || phoneInput.trim().length < 10) return;
    onLogin({ name: nameInput.trim(), phone: phoneInput.trim() });
  };

  return (
    <div className="overlay-backdrop centered" onClick={onClose} role="dialog" aria-modal="true" aria-label="Account">
      <div className="modal-card" style={{ maxWidth: 560, padding: 22 }} onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
          <h2 style={{ margin: 0, fontSize: 19, fontWeight: 800 }}>
            {user ? 'My Zipply Account' : "India's last minute app — Login"}
          </h2>
          <button
            type="button"
            onClick={onClose}
            style={{
              width: 32,
              height: 32,
              borderRadius: '50%',
              border: '1px solid #e5e7eb',
              background: '#fff',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <X size={16} />
          </button>
        </div>

        {!user ? (
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ padding: '12px 14px', borderRadius: 12, background: '#FFF9E6', border: '1px solid #F8CB46', fontSize: 13 }}>
              Sign in quickly to save your delivery addresses, access Zipply Wallet, and track past orders.
            </div>
            <label style={{ fontSize: 12.5, fontWeight: 700 }}>
              Full Name
              <input
                type="text"
                required
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                style={{
                  width: '100%',
                  marginTop: 5,
                  padding: '10px 12px',
                  borderRadius: 10,
                  border: '1px solid #ddd',
                  fontSize: 14,
                }}
              />
            </label>
            <label style={{ fontSize: 12.5, fontWeight: 700 }}>
              Mobile Number (+91)
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 5 }}>
                <Smartphone size={16} color="#666" />
                <input
                  type="tel"
                  required
                  value={phoneInput}
                  onChange={(e) => setPhoneInput(e.target.value)}
                  maxLength={10}
                  style={{
                    flex: 1,
                    padding: '10px 12px',
                    borderRadius: 10,
                    border: '1px solid #ddd',
                    fontSize: 14,
                  }}
                />
              </div>
            </label>
            <button
              type="submit"
              style={{
                background: '#0C831F',
                color: '#fff',
                border: 'none',
                borderRadius: 10,
                padding: '12px',
                fontSize: 14.5,
                fontWeight: 800,
                marginTop: 4,
              }}
            >
              Continue to Zipply
            </button>
          </form>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: 14,
                borderRadius: 12,
                background: '#F4F6FB',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: '50%',
                    background: '#0C831F',
                    color: '#fff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <User size={20} />
                </div>
                <div>
                  <div style={{ fontSize: 15, fontWeight: 800 }}>{user.name}</div>
                  <div style={{ fontSize: 12.5, color: '#666' }}>+91 {user.phone}</div>
                </div>
              </div>
              <button
                type="button"
                onClick={onLogout}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 5,
                  border: '1px solid #e5e7eb',
                  background: '#fff',
                  borderRadius: 8,
                  padding: '6px 10px',
                  fontSize: 12,
                  fontWeight: 700,
                  color: '#DC2626',
                }}
              >
                <LogOut size={13} /> Logout
              </button>
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '12px 14px',
                borderRadius: 12,
                border: '1px solid #bbf7d0',
                background: '#F0F9F1',
              }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 13.5, fontWeight: 700 }}>
                <Wallet size={17} color="#0C831F" /> Zipply Cash Wallet
              </span>
              <strong style={{ fontSize: 16, color: '#0C831F' }}>₹500</strong>
            </div>
          </div>
        )}

        {/* Orders History */}
        <div style={{ marginTop: 22 }}>
          <div style={{ fontSize: 13, fontWeight: 800, color: '#444', marginBottom: 10 }}>
            YOUR ORDERS ({orders.length})
          </div>
          {orders.length === 0 ? (
            <div style={{ padding: '20px', textAlign: 'center', color: '#777', fontSize: 13, background: '#fafafa', borderRadius: 12 }}>
              No orders placed yet. Add items to your cart to experience 8-minute delivery!
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, maxHeight: 240, overflowY: 'auto' }}>
              {orders.map((order) => (
                <div
                  key={order.id}
                  style={{
                    border: '1px solid #ececec',
                    borderRadius: 12,
                    padding: 12,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 10,
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13.5, fontWeight: 800 }}>
                      <Package size={14} color="#0C831F" />
                      Order #{order.id} • ₹{order.total}
                    </div>
                    <div style={{ fontSize: 12, color: '#666', marginTop: 3 }}>
                      {order.itemCount} items • {order.status.replace(/_/g, ' ').toUpperCase()}
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: 6 }}>
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onTrackOrder(order);
                      }}
                      style={{
                        border: '1px solid #0C831F',
                        background: '#F0F9F1',
                        color: '#0C831F',
                        borderRadius: 8,
                        padding: '6px 10px',
                        fontSize: 12,
                        fontWeight: 700,
                      }}
                    >
                      Track
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        onReorder(order);
                        onClose();
                      }}
                      style={{
                        border: 'none',
                        background: '#0C831F',
                        color: '#fff',
                        borderRadius: 8,
                        padding: '6px 10px',
                        fontSize: 12,
                        fontWeight: 700,
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 4,
                      }}
                    >
                      <RotateCcw size={12} /> Reorder
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
