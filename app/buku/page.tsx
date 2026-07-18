import Link from 'next/link';
import { getAllBuku } from '@/lib/api';
import DeleteBukuButton from './DeleteBukuButton';

export const metadata = { title: 'Daftar Buku — BookClient App' };

export default async function BukuPage() {
  let bukuList = [];
  let error = null;

  try {
    bukuList = await getAllBuku();
  } catch {
    error = 'Gagal mengambil data buku. Pastikan backend berjalan.';
  }

  return (
    <div className="animate-fadeInUp">
      <div className="page-header">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <h1 className="page-title">📚 Daftar Buku</h1>
            <p className="page-subtitle">{bukuList.length} buku tersedia dalam sistem</p>
          </div>
          <Link href="/buku/tambah" className="btn-primary" id="btn-tambah-buku">
            ➕ Tambah Buku
          </Link>
        </div>
      </div>

      {error && <div className="alert alert-error">⚠️ {error}</div>}

      <div className="glass-card" style={{ overflow: 'hidden' }}>
        {bukuList.length === 0 && !error ? (
          <div className="empty-state">
            <div className="empty-icon">📭</div>
            <p style={{ fontSize: '18px', fontWeight: '600', marginBottom: '8px' }}>Belum ada buku</p>
            <p style={{ fontSize: '14px' }}>Mulai tambahkan buku pertama Anda</p>
            <Link href="/buku/tambah" className="btn-primary" style={{ marginTop: '20px', display: 'inline-flex' }}>
              ➕ Tambah Buku Sekarang
            </Link>
          </div>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table className="data-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Judul Buku</th>
                  <th>Author</th>
                  <th>Tahun Terbit</th>
                  <th>Stok</th>
                  <th>Status</th>
                  <th>Aksi</th>
                </tr>
              </thead>
              <tbody>
                {bukuList.map((buku: { _id: string; judul: string; author: string; tahun_terbit: number; stok: number }, idx: number) => (
                  <tr key={buku._id}>
                    <td style={{ color: 'var(--text-muted)', fontSize: '13px' }}>{idx + 1}</td>
                    <td>
                      <div style={{ fontWeight: '600' }}>{buku.judul}</div>
                    </td>
                    <td style={{ color: 'var(--text-muted)' }}>{buku.author}</td>
                    <td>{buku.tahun_terbit}</td>
                    <td>
                      <span style={{ fontWeight: '700', color: buku.stok > 0 ? 'var(--success)' : 'var(--danger)' }}>
                        {buku.stok}
                      </span>
                    </td>
                    <td>
                      <span className={`badge ${buku.stok > 5 ? 'badge-success' : buku.stok > 0 ? 'badge-warning' : 'badge-danger'}`}>
                        {buku.stok > 5 ? 'Tersedia' : buku.stok > 0 ? 'Hampir Habis' : 'Habis'}
                      </span>
                    </td>
                    <td>
                      <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                        <Link href={`/buku/${buku._id}`} className="btn-secondary" id={`btn-detail-buku-${idx}`} style={{ padding: '6px 12px', fontSize: '12px' }}>
                          👁️ Detail
                        </Link>
                        <Link href={`/buku/edit/${buku._id}`} className="btn-secondary" id={`btn-edit-buku-${idx}`} style={{ padding: '6px 12px', fontSize: '12px' }}>
                          ✏️ Edit
                        </Link>
                        <DeleteBukuButton id={buku._id} judul={buku.judul} />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
