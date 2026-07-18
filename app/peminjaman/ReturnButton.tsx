'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { updatePeminjaman } from '@/lib/api';

export default function ReturnButton({ id, namaPeminjam }: { id: string; namaPeminjam: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleReturn = async () => {
    setLoading(true);
    try {
      await updatePeminjaman(id, { is_return: true });
      router.refresh();
    } catch {
      alert('Gagal mengembalikan buku!');
    } finally {
      setLoading(false);
      setIsOpen(false);
    }
  };

  return (
    <>
      <button
        id={`btn-kembalikan-${id}`}
        className="btn-success"
        style={{ padding: '6px 12px', fontSize: '12px' }}
        onClick={() => setIsOpen(true)}
      >
        ✅ Kembalikan
      </button>

      {isOpen && (
        <div className="modal-overlay" onClick={() => setIsOpen(false)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <div style={{ textAlign: 'center', marginBottom: '24px' }}>
              <div style={{ fontSize: '48px', marginBottom: '16px' }}>📤</div>
              <h2 style={{ fontSize: '20px', fontWeight: '700', marginBottom: '8px' }}>Konfirmasi Pengembalian</h2>
              <p style={{ color: 'var(--text-muted)', fontSize: '14px' }}>
                Tandai peminjaman oleh <strong style={{ color: 'var(--text-primary)' }}>{namaPeminjam}</strong> sebagai &quot;Dikembalikan&quot;?
              </p>
              <p style={{ color: 'var(--success)', fontSize: '13px', marginTop: '8px' }}>Stok buku akan otomatis bertambah 1.</p>
            </div>
            <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
              <button className="btn-secondary" onClick={() => setIsOpen(false)} style={{ flex: 1 }}>Batal</button>
              <button className="btn-success" onClick={handleReturn} disabled={loading} style={{ flex: 1, justifyContent: 'center' }}>
                {loading ? '⏳ Memproses...' : '✅ Konfirmasi'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
