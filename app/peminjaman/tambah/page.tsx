'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { createPeminjaman, getAllBuku } from '@/lib/api';
import { Buku } from '@/lib/types';

export default function TambahPeminjamanPage() {
  const router = useRouter();
  const [bukuList, setBukuList] = useState<Buku[]>([]);
  const [form, setForm] = useState({ id_buku: '', nama_peminjam: '', tanggal_pinjam: '' });
  const [loading, setLoading] = useState(false);
  const [loadingBuku, setLoadingBuku] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    getAllBuku()
      .then(data => {
        // Hanya tampilkan buku yang masih ada stoknya
        setBukuList(data.filter(b => b.stok > 0));
      })
      .catch(() => setError('Gagal memuat daftar buku'))
      .finally(() => setLoadingBuku(false));
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.id_buku || !form.nama_peminjam || !form.tanggal_pinjam) {
      setError('Semua field harus diisi!');
      return;
    }
    setLoading(true);
    try {
      await createPeminjaman({
        id_buku: form.id_buku,
        nama_peminjam: form.nama_peminjam,
        tanggal_pinjam: form.tanggal_pinjam,
      });
      setSuccess('Peminjaman berhasil dicatat! Stok buku berkurang 1.');
      setTimeout(() => router.push('/peminjaman'), 1800);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Gagal mencatat peminjaman.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="animate-fadeInUp">
      <div className="page-header">
        <Link href="/peminjaman" style={{ color: 'var(--text-muted)', textDecoration: 'none', fontSize: '13px', display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '8px' }}>
          ← Kembali ke Daftar Peminjaman
        </Link>
        <h1 className="page-title">➕ Pinjam Buku</h1>
        <p className="page-subtitle">Isi formulir di bawah untuk mencatat peminjaman buku baru</p>
      </div>

      <div style={{ maxWidth: '560px' }}>
        <div className="glass-card" style={{ padding: '32px' }}>
          {error && <div className="alert alert-error">❌ {error}</div>}
          {success && <div className="alert alert-success">✅ {success}</div>}

          <form onSubmit={handleSubmit} id="form-tambah-peminjaman">
            <div style={{ display: 'grid', gap: '20px' }}>
              <div>
                <label className="form-label" htmlFor="id_buku">Pilih Buku *</label>
                {loadingBuku ? (
                  <div className="form-input" style={{ color: 'var(--text-muted)' }}>⏳ Memuat daftar buku...</div>
                ) : (
                  <select
                    id="id_buku" name="id_buku"
                    className="form-input"
                    value={form.id_buku}
                    onChange={handleChange}
                    required
                    style={{ cursor: 'pointer' }}
                  >
                    <option value="">-- Pilih Buku --</option>
                    {bukuList.map(b => (
                      <option key={b._id} value={b._id}>
                        {b.judul} — {b.author} (Stok: {b.stok})
                      </option>
                    ))}
                  </select>
                )}
                {!loadingBuku && bukuList.length === 0 && (
                  <p style={{ color: 'var(--danger)', fontSize: '12px', marginTop: '6px' }}>
                    ⚠️ Tidak ada buku yang tersedia. Tambah stok buku terlebih dahulu.
                  </p>
                )}
              </div>

              <div>
                <label className="form-label" htmlFor="nama_peminjam">Nama Peminjam *</label>
                <input
                  id="nama_peminjam" name="nama_peminjam" type="text"
                  className="form-input"
                  placeholder="Contoh: Budi Santoso"
                  value={form.nama_peminjam}
                  onChange={handleChange}
                  required
                />
              </div>

              <div>
                <label className="form-label" htmlFor="tanggal_pinjam">Tanggal Pinjam *</label>
                <input
                  id="tanggal_pinjam" name="tanggal_pinjam" type="date"
                  className="form-input"
                  value={form.tanggal_pinjam}
                  onChange={handleChange}
                  required
                  max={new Date().toISOString().split('T')[0]}
                />
              </div>

              <div style={{ background: 'rgba(6,182,212,0.08)', border: '1px solid rgba(6,182,212,0.2)', borderRadius: '10px', padding: '14px 16px' }}>
                <p style={{ fontSize: '13px', color: '#06b6d4' }}>
                  ℹ️ Stok buku akan otomatis <strong>berkurang 1</strong> setelah peminjaman berhasil dicatat.
                </p>
              </div>

              <div style={{ display: 'flex', gap: '12px', marginTop: '8px' }}>
                <Link href="/peminjaman" className="btn-secondary" style={{ flex: 1, justifyContent: 'center' }}>Batal</Link>
                <button
                  type="submit" className="btn-primary"
                  disabled={loading || loadingBuku || bukuList.length === 0}
                  style={{ flex: 1, justifyContent: 'center' }}
                  id="btn-submit-pinjam"
                >
                  {loading ? '⏳ Menyimpan...' : '💾 Simpan Peminjaman'}
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
