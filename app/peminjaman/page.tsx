import Link from 'next/link';
import { getAllPeminjaman } from '@/lib/api';
import { Peminjaman, Buku } from '@/lib/types';
import ReturnButton from './ReturnButton';
import DeletePeminjamanButton from './DeletePeminjamanButton';

export const metadata = { title: 'Daftar Peminjaman — BookClient App' };

export default async function PeminjamanPage() {
  let peminjamanList: Peminjaman[] = [];
  let error = null;

  try {
    peminjamanList = await getAllPeminjaman();
  } catch {
    error = 'Gagal mengambil data peminjaman. Pastikan backend berjalan.';
  }

  const dipinjam = peminjamanList.filter(p => !p.is_return).length;
  const kembali = peminjamanList.filter(p => p.is_return).length;

  return (
    <div className="animate-fadeInUp">
      <div className="page-header">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <h1 className="page-title">📋 Daftar Peminjaman</h1>
            <p className="page-subtitle">
              Total: {peminjamanList.length} | 
              <span style={{ color: 'var(--warning)', marginLeft: '6px' }}>Dipinjam: {dipinjam}</span> |
              <span style={{ color: 'var(--success)', marginLeft: '6px' }}>Dikembalikan: {kembali}</span>
            </p>
          </div>
          <Link href="/peminjaman/tambah" className="btn-primary" id="btn-tambah-peminjaman">
            ➕ Pinjam Buku
          </Link>
        </div>
      </div>

      {error && <div className="alert alert-error">⚠️ {error}</div>}

      <div className="glass-card" style={{ overflow: 'hidden' }}>
        {peminjamanList.length === 0 && !error ? (
          <div className="empty-state">
            <div className="empty-icon">📭</div>
            <p style={{ fontSize: '18px', fontWeight: '600', marginBottom: '8px' }}>Belum ada peminjaman</p>
            <p style={{ fontSize: '14px' }}>Tambahkan data peminjaman baru</p>
            <Link href="/peminjaman/tambah" className="btn-primary" style={{ marginTop: '20px', display: 'inline-flex' }}>
              ➕ Pinjam Buku Sekarang
            </Link>
          </div>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table className="data-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Nama Peminjam</th>
                  <th>Judul Buku</th>
                  <th>Tgl. Pinjam</th>
                  <th>Status</th>
                  <th>Aksi</th>
                </tr>
              </thead>
              <tbody>
                {peminjamanList.map((p, idx) => {
                  const buku = typeof p.id_buku === 'object' ? (p.id_buku as Buku) : null;
                  return (
                    <tr key={p._id}>
                      <td style={{ color: 'var(--text-muted)', fontSize: '13px' }}>{idx + 1}</td>
                      <td>
                        <div style={{ fontWeight: '600' }}>{p.nama_peminjam}</div>
                      </td>
                      <td style={{ color: 'var(--text-muted)' }}>{buku ? buku.judul : '—'}</td>
                      <td style={{ fontSize: '13px' }}>{new Date(p.tanggal_pinjam).toLocaleDateString('id-ID')}</td>
                      <td>
                        <span className={`badge ${p.is_return ? 'badge-success' : 'badge-warning'}`}>
                          {p.is_return ? '✅ Dikembalikan' : '🔖 Dipinjam'}
                        </span>
                      </td>
                      <td>
                        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                          {!p.is_return && (
                            <ReturnButton id={p._id} namaPeminjam={p.nama_peminjam} />
                          )}
                          <DeletePeminjamanButton id={p._id} namaPeminjam={p.nama_peminjam} idx={idx} />
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
