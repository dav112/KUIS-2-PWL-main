'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { deleteBuku } from '@/lib/api';

export default function DeleteBukuButton({ id, judul }: { id: string; judul: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleDelete = async () => {
    setLoading(true);
    try {
      await deleteBuku(id);
      router.refresh();
    } catch {
      alert('Gagal menghapus buku!');
    } finally {
      setLoading(false);
      setIsOpen(false);
    }
  };

  return (
    <>
      <button
        id={`btn-hapus-buku-${id}`}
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
              <h2 style={{ fontSize: '20px', fontWeight: '700', marginBottom: '8px' }}>Hapus Buku</h2>
              <p style={{ color: 'var(--text-muted)', fontSize: '14px' }}>
                Apakah Anda yakin ingin menghapus buku <strong style={{ color: 'var(--text-primary)' }}>&quot;{judul}&quot;</strong>?
              </p>
              <p style={{ color: 'var(--danger)', fontSize: '13px', marginTop: '8px' }}>Tindakan ini tidak bisa dibatalkan!</p>
            </div>
            <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
              <button className="btn-secondary" onClick={() => setIsOpen(false)} style={{ flex: 1 }}>
                Batal
              </button>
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
