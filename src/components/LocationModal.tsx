import React, { useState } from 'react';
import { Briefcase, Home, MapPin, Navigation, Plus, X } from 'lucide-react';
import type { AddressOption } from '../types';

interface LocationModalProps {
  open: boolean;
  onClose: () => void;
  addresses: AddressOption[];
  selectedAddressId: string;
  onSelectAddress: (addr: AddressOption) => void;
  onAddAddress: (addr: AddressOption) => void;
}

export const LocationModal: React.FC<LocationModalProps> = ({
  open,
  onClose,
  addresses,
  selectedAddressId,
  onSelectAddress,
  onAddAddress,
}) => {
  const [adding, setAdding] = useState(false);
  const [label, setLabel] = useState<'Home' | 'Work' | 'Other'>('Home');
  const [locality, setLocality] = useState('');
  const [city, setCity] = useState('Hyderabad');
  const [addressLine, setAddressLine] = useState('');

  if (!open) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!locality.trim() || !addressLine.trim()) return;
    const next: AddressOption = {
      id: `addr-${Date.now()}`,
      label,
      locality: locality.trim(),
      city: city.trim() || 'Hyderabad',
      addressLine: addressLine.trim(),
      etaMinutes: 8,
      hubName: `Zipply Dark Store • ${locality.trim()}`,
      distanceKm: 1.0,
    };
    onAddAddress(next);
    onSelectAddress(next);
    setAdding(false);
    setLocality('');
    setAddressLine('');
    onClose();
  };

  return (
    <div className="overlay-backdrop centered" onClick={onClose} role="dialog" aria-modal="true" aria-label="Change Location">
      <div className="modal-card" style={{ maxWidth: 520, padding: 22 }} onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
          <h2 style={{ margin: 0, fontSize: 18, fontWeight: 800 }}>Change Location</h2>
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

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            background: '#F0F9F1',
            border: '1px solid #bbf7d0',
            borderRadius: 12,
            padding: '10px 14px',
            marginBottom: 16,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <Navigation size={18} color="#0C831F" />
            <div>
              <div style={{ fontSize: 13.5, fontWeight: 700, color: '#0C831F' }}>
                Detect my nearest Zipply hub
              </div>
              <div style={{ fontSize: 11.5, color: '#4b5563' }}>
                Instant 8–11 minute dark-store matching
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              onSelectAddress(addresses[0]);
              onClose();
            }}
            style={{
              background: '#0C831F',
              color: '#fff',
              border: 'none',
              borderRadius: 8,
              padding: '7px 12px',
              fontSize: 12.5,
              fontWeight: 700,
            }}
          >
            Use GPS
          </button>
        </div>

        <div style={{ fontSize: 12.5, fontWeight: 700, color: '#666', marginBottom: 8 }}>
          SAVED ADDRESSES &amp; SERVICEABLE HUBS
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {addresses.map((addr) => {
            const active = addr.id === selectedAddressId;
            return (
              <button
                key={addr.id}
                type="button"
                onClick={() => {
                  onSelectAddress(addr);
                  onClose();
                }}
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  justifyContent: 'space-between',
                  gap: 12,
                  padding: '12px 14px',
                  borderRadius: 12,
                  border: `1.5px solid ${active ? '#0C831F' : '#e5e7eb'}`,
                  background: active ? '#F0F9F1' : '#fff',
                  textAlign: 'left',
                }}
              >
                <div style={{ display: 'flex', gap: 10 }}>
                  <div style={{ marginTop: 2, color: active ? '#0C831F' : '#555' }}>
                    {addr.label === 'Home' ? (
                      <Home size={16} />
                    ) : addr.label === 'Work' ? (
                      <Briefcase size={16} />
                    ) : (
                      <MapPin size={16} />
                    )}
                  </div>
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 700 }}>
                      {addr.label} • {addr.locality}, {addr.city}
                    </div>
                    <div style={{ fontSize: 12.5, color: '#666', marginTop: 2 }}>{addr.addressLine}</div>
                    <div style={{ fontSize: 11.5, color: '#0C831F', fontWeight: 700, marginTop: 4 }}>
                      {addr.hubName} ({addr.distanceKm} km)
                    </div>
                  </div>
                </div>
                <span
                  style={{
                    fontSize: 11.5,
                    fontWeight: 800,
                    background: '#FFF9E6',
                    color: '#854D0E',
                    padding: '3px 8px',
                    borderRadius: 6,
                    whiteSpace: 'nowrap',
                  }}
                >
                  {addr.etaMinutes} mins
                </span>
              </button>
            );
          })}
        </div>

        {!adding ? (
          <button
            type="button"
            onClick={() => setAdding(true)}
            style={{
              marginTop: 14,
              width: '100%',
              padding: '10px',
              borderRadius: 10,
              border: '1px dashed #0C831F',
              background: '#F0F9F1',
              color: '#0C831F',
              fontWeight: 700,
              fontSize: 13.5,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 6,
            }}
          >
            <Plus size={16} /> Add a new delivery address
          </button>
        ) : (
          <form
            onSubmit={handleSave}
            style={{
              marginTop: 14,
              padding: 14,
              borderRadius: 12,
              border: '1px solid #e5e7eb',
              background: '#fafafa',
              display: 'flex',
              flexDirection: 'column',
              gap: 10,
            }}
          >
            <div style={{ display: 'flex', gap: 8 }}>
              {(['Home', 'Work', 'Other'] as const).map((l) => (
                <button
                  key={l}
                  type="button"
                  onClick={() => setLabel(l)}
                  style={{
                    padding: '5px 12px',
                    borderRadius: 8,
                    border: `1px solid ${label === l ? '#0C831F' : '#ddd'}`,
                    background: label === l ? '#0C831F' : '#fff',
                    color: label === l ? '#fff' : '#333',
                    fontSize: 12.5,
                    fontWeight: 700,
                  }}
                >
                  {l}
                </button>
              ))}
            </div>
            <input
              type="text"
              required
              placeholder="Locality / Area (e.g. Jubilee Hills)"
              value={locality}
              onChange={(e) => setLocality(e.target.value)}
              style={{ padding: '8px 10px', borderRadius: 8, border: '1px solid #ddd', fontSize: 13 }}
            />
            <input
              type="text"
              required
              placeholder="City (e.g. Hyderabad)"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              style={{ padding: '8px 10px', borderRadius: 8, border: '1px solid #ddd', fontSize: 13 }}
            />
            <input
              type="text"
              required
              placeholder="Flat / House No., Building, Street"
              value={addressLine}
              onChange={(e) => setAddressLine(e.target.value)}
              style={{ padding: '8px 10px', borderRadius: 8, border: '1px solid #ddd', fontSize: 13 }}
            />
            <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
              <button
                type="button"
                onClick={() => setAdding(false)}
                style={{ padding: '7px 14px', borderRadius: 8, border: '1px solid #ddd', background: '#fff' }}
              >
                Cancel
              </button>
              <button
                type="submit"
                style={{
                  padding: '7px 16px',
                  borderRadius: 8,
                  border: 'none',
                  background: '#0C831F',
                  color: '#fff',
                  fontWeight: 700,
                }}
              >
                Save &amp; Select
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
