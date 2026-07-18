'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { deletePeminjaman } from '@/lib/api';

export default function DeletePeminjamanButton({ id, namaPeminjam, idx }: { id: string; namaPeminjam: string; idx: number }) {
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleDelete = async () => {
    setLoading(true);
    try {
      await deletePeminjaman(id);
      router.refresh();
    } catch {
      alert('Gagal menghapus data peminjaman!');
    } finally {
      setLoading(false);
      setIsOpen(false);
    }
  };

  return (
    <>
      <button
        id={`btn-hapus-peminjaman-${idx}`}
        className="btn-danger"
        style={{ padding: '6px 12px', fontSize: '12px' }}
        onClick={() => setIsOpen(true)}
      >
        🗑️ Hapus
      </button>

      {isOpen && (
        <div className="modal-overlay" onClick={() => setIsOpen(false)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <div style={{ textAlign: 'center', marginBottom: '24px' }}>
              <div style={{ fontSize: '48px', marginBottom: '16px' }}>🗑️</div>
              <h2 style={{ fontSize: '20px', fontWeight: '700', marginBottom: '8px' }}>Hapus Data Peminjaman</h2>
              <p style={{ color: 'var(--text-muted)', fontSize: '14px' }}>
                Yakin ingin menghapus data peminjaman oleh <strong style={{ color: 'var(--text-primary)' }}>{namaPeminjam}</strong>?
              </p>
            </div>
            <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
              <button className="btn-secondary" onClick={() => setIsOpen(false)} style={{ flex: 1 }}>Batal</button>
              <button className="btn-danger" onClick={handleDelete} disabled={loading} style={{ flex: 1, justifyContent: 'center' }}>
                {loading ? '⏳ Menghapus...' : '🗑️ Hapus'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
