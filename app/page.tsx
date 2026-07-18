import Link from 'next/link';
import { getAllBuku } from '@/lib/api';
import { getAllPeminjaman } from '@/lib/api';

export const metadata = {
  title: 'Dashboard — BookClient App',
};

export default async function DashboardPage() {
  let bukuList = [];
  let peminjamanList = [];
  let error = null;

  try {
    [bukuList, peminjamanList] = await Promise.all([
      getAllBuku(),
      getAllPeminjaman(),
    ]);
  } catch {
    error = 'Backend tidak dapat dijangkau. Pastikan server berjalan di port 3001.';
  }

  const totalBuku = bukuList.length;
  const totalStok = bukuList.reduce((sum: number, b: { stok: number }) => sum + b.stok, 0);
  const totalPeminjaman = peminjamanList.length;
  const dipinjam = peminjamanList.filter((p: { is_return: boolean }) => !p.is_return).length;
  const dikembalikan = peminjamanList.filter((p: { is_return: boolean }) => p.is_return).length;

  const stats = [
    { label: 'Total Buku', value: totalBuku, icon: '📚', color: '#6366f1', bg: 'rgba(99,102,241,0.15)' },
    { label: 'Total Stok', value: totalStok, icon: '📦', color: '#06b6d4', bg: 'rgba(6,182,212,0.15)' },
    { label: 'Sedang Dipinjam', value: dipinjam, icon: '🔖', color: '#f59e0b', bg: 'rgba(245,158,11,0.15)' },
    { label: 'Sudah Dikembalikan', value: dikembalikan, icon: '✅', color: '#22c55e', bg: 'rgba(34,197,94,0.15)' },
  ];

  return (
    <div className="animate-fadeInUp">
      <div className="page-header">
        <h1 className="page-title">
          Selamat Datang 👋
        </h1>
        <p className="page-subtitle">Ringkasan sistem peminjaman buku Anda hari ini</p>
      </div>

      {error && (
        <div className="alert alert-error">
          ⚠️ {error}
        </div>
      )}

      {/* Stats Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '20px', marginBottom: '32px' }}>
        {stats.map((stat) => (
          <div key={stat.label} className="stat-card">
            <div className="icon-wrap" style={{ background: stat.bg }}>
              <span>{stat.icon}</span>
            </div>
            <div style={{ fontSize: '36px', fontWeight: '800', color: stat.color, lineHeight: 1 }}>
              {stat.value}
            </div>
            <div style={{ fontSize: '13px', color: 'var(--text-muted)', marginTop: '6px', fontWeight: '500' }}>
              {stat.label}
            </div>
            <div style={{
              position: 'absolute', top: 0, right: 0, width: '80px', height: '80px',
              background: `radial-gradient(circle, ${stat.color}20, transparent)`,
              borderRadius: '0 16px 0 80px',
            }} />
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', marginBottom: '32px' }}>
        <div className="glass-card" style={{ padding: '24px' }}>
          <h2 style={{ fontSize: '18px', fontWeight: '700', marginBottom: '8px' }}>📚 Manajemen Buku</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '13px', marginBottom: '20px' }}>
            Kelola koleksi buku perpustakaan: tambah, edit, dan hapus data buku.
          </p>
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <Link href="/buku" className="btn-primary">
              📋 Lihat Semua
            </Link>
            <Link href="/buku/tambah" className="btn-secondary">
              ➕ Tambah Buku
            </Link>
          </div>
        </div>

        <div className="glass-card" style={{ padding: '24px' }}>
          <h2 style={{ fontSize: '18px', fontWeight: '700', marginBottom: '8px' }}>📋 Manajemen Peminjaman</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '13px', marginBottom: '20px' }}>
            Catat peminjaman baru, kembalikan buku, dan pantau status peminjaman.
          </p>
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <Link href="/peminjaman" className="btn-primary">
              📋 Lihat Semua
            </Link>
            <Link href="/peminjaman/tambah" className="btn-secondary">
              ➕ Pinjam Buku
            </Link>
          </div>
        </div>
      </div>

      {/* Recent data */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
        {/* Recent Buku */}
        <div className="glass-card" style={{ padding: '24px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <h2 style={{ fontSize: '16px', fontWeight: '700' }}>📚 Buku Terbaru</h2>
            <Link href="/buku" style={{ fontSize: '12px', color: 'var(--primary)', textDecoration: 'none' }}>Lihat semua →</Link>
          </div>
          {bukuList.length === 0 ? (
            <div className="empty-state" style={{ padding: '30px 0' }}>
              <p>Belum ada data buku</p>
            </div>
          ) : (
            <div>
              {bukuList.slice(0, 5).map((buku: { _id: string; judul: string; author: string; stok: number }) => (
                <div key={buku._id} style={{
                  display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                  padding: '10px 0', borderBottom: '1px solid var(--border)',
                }}>
                  <div>
                    <p style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-primary)' }}>{buku.judul}</p>
                    <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{buku.author}</p>
                  </div>
                  <span className={`badge ${buku.stok > 0 ? 'badge-success' : 'badge-danger'}`}>
                    {buku.stok > 0 ? `Stok: ${buku.stok}` : 'Habis'}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Recent Peminjaman */}
        <div className="glass-card" style={{ padding: '24px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <h2 style={{ fontSize: '16px', fontWeight: '700' }}>📋 Peminjaman Terbaru</h2>
            <Link href="/peminjaman" style={{ fontSize: '12px', color: 'var(--primary)', textDecoration: 'none' }}>Lihat semua →</Link>
          </div>
          {peminjamanList.length === 0 ? (
            <div className="empty-state" style={{ padding: '30px 0' }}>
              <p>Belum ada data peminjaman</p>
            </div>
          ) : (
            <div>
              {peminjamanList.slice(0, 5).map((p: { _id: string; nama_peminjam: string; id_buku: { judul: string } | string; is_return: boolean; tanggal_pinjam: string }) => (
                <div key={p._id} style={{
                  display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                  padding: '10px 0', borderBottom: '1px solid var(--border)',
                }}>
                  <div>
                    <p style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-primary)' }}>{p.nama_peminjam}</p>
                    <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                      {typeof p.id_buku === 'object' ? p.id_buku.judul : 'N/A'} · {new Date(p.tanggal_pinjam).toLocaleDateString('id-ID')}
                    </p>
                  </div>
                  <span className={`badge ${p.is_return ? 'badge-success' : 'badge-warning'}`}>
                    {p.is_return ? 'Kembali' : 'Dipinjam'}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
