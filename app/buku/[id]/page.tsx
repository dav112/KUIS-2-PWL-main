import Link from 'next/link';
import { getBukuById } from '@/lib/api';
import { notFound } from 'next/navigation';

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  try {
    const buku = await getBukuById(id);
    return { title: `${buku.judul} — BookClient App` };
  } catch {
    return { title: 'Buku tidak ditemukan' };
  }
}

export default async function DetailBukuPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  let buku = null;
  try {
    buku = await getBukuById(id);
  } catch {
    notFound();
  }

  if (!buku) notFound();

  return (
    <div className="animate-fadeInUp">
      <div className="page-header">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <Link href="/buku" style={{ color: 'var(--text-muted)', textDecoration: 'none', fontSize: '13px', display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '8px' }}>
              ← Kembali ke Daftar Buku
            </Link>
            <h1 className="page-title">📖 Detail Buku</h1>
          </div>
          <Link href={`/buku/edit/${buku._id}`} className="btn-primary" id="btn-edit-buku">
            ✏️ Edit Buku
          </Link>
        </div>
      </div>

      <div style={{ maxWidth: '600px' }}>
        <div className="glass-card" style={{ padding: '32px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '32px', paddingBottom: '24px', borderBottom: '1px solid var(--border)' }}>
            <div style={{
              width: '70px', height: '70px', borderRadius: '16px',
              background: 'linear-gradient(135deg, rgba(99,102,241,0.3), rgba(236,72,153,0.3))',
              display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '32px',
            }}>
              📚
            </div>
            <div>
              <h2 style={{ fontSize: '22px', fontWeight: '700', marginBottom: '4px' }}>{buku.judul}</h2>
              <p style={{ color: 'var(--text-muted)', fontSize: '14px' }}>ID: <code style={{ color: 'var(--primary)', fontSize: '12px' }}>{buku._id}</code></p>
            </div>
          </div>

          <div style={{ display: 'grid', gap: '20px' }}>
            {[
              { label: '✍️ Author / Penulis', value: buku.author },
              { label: '📅 Tahun Terbit', value: buku.tahun_terbit.toString() },
              { label: '📦 Stok Tersedia', value: buku.stok.toString(), highlight: buku.stok > 0 ? 'var(--success)' : 'var(--danger)' },
              { label: '🕐 Ditambahkan', value: new Date(buku.createdAt).toLocaleString('id-ID') },
              { label: '🔄 Terakhir Diperbarui', value: new Date(buku.updatedAt).toLocaleString('id-ID') },
            ].map(({ label, value, highlight }) => (
              <div key={label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 0', borderBottom: '1px solid rgba(99,102,241,0.08)' }}>
                <span style={{ color: 'var(--text-muted)', fontSize: '13px', fontWeight: '600' }}>{label}</span>
                <span style={{ fontWeight: '600', color: highlight || 'var(--text-primary)' }}>{value}</span>
              </div>
            ))}

            <div style={{ padding: '14px 0' }}>
              <span style={{ color: 'var(--text-muted)', fontSize: '13px', fontWeight: '600' }}>📊 Status Ketersediaan</span>
              <div style={{ marginTop: '10px' }}>
                <span className={`badge ${buku.stok > 5 ? 'badge-success' : buku.stok > 0 ? 'badge-warning' : 'badge-danger'}`}>
                  {buku.stok > 5 ? '✅ Tersedia' : buku.stok > 0 ? '⚠️ Hampir Habis' : '❌ Stok Habis'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
