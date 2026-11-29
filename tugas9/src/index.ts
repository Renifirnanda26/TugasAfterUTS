import { Hono } from 'hono'

const app = new Hono()

type Inventaris = {
  id: number
  nama: string
  kategori: string
  jumlah: number
  kondisi: string
}
/// data yang tetp di index ini,bukan data baru
let inventaris: Inventaris[] = [
  { id: 1, nama: 'PC Lab A-01', kategori: 'komputer', jumlah: 15, kondisi: 'baik' },
  { id: 2, nama: 'Epson EB-X51', kategori: 'proyektor', jumlah: 3, kondisi: 'baik' },
  { id: 3, nama: 'TP-Link TL-SG1024D', kategori: 'switch', jumlah: 4, kondisi: 'baik' },
  { id: 4, nama: 'MikroTik RB750Gr3', kategori: 'router', jumlah: 2, kondisi: 'perlu cek' },
]

// GET /api/inventaris (daftar semua) daftar data barang yang ada di index.ts
app.get('/api/inventaris', (c) => {
  return c.json({
    data: inventaris,
    total: inventaris.length,
  })
})

// GET /api/inventaris/:id (detail satu barang) ini tu buat nnti jika GET meminta kualifikasi tertentu
app.get('/api/inventaris/:id', (c) => {
  const id = Number(c.req.param('id'))
  const item = inventaris.find((d) => d.id === id)

  if (!item) {
    return c.json({ message: 'Barang inventaris tidak ditemukan' }, 404)
  }

  return c.json({ data: item })
})

// POST /api/inventaris (tambah barang baru), ini yang nanti akan muncul di testing saat send request post di jlankan
app.post('/api/inventaris', async (c) => {
  const body = await c.req.json<{
    nama?: string
    kategori?: string
    jumlah?: number
    kondisi?: string
  }>()

  if (!body.nama || !body.kategori) {
    return c.json({ message: 'Field nama dan kategori wajib diisi' }, 400)
  }
  /// ini tu code buat penomoran barang baru, jdi biar gak ada yang sama antara nomor 1 barang dan barang yang lain
  /// jadi dimulai chek (0) jikasudah angka terakhir, maka tinggal tambah aja nilai 1
  const nextId =
    inventaris.length > 0 ? Math.max(...inventaris.map((d) => d.id)) + 1 : 1

  const newItem: Inventaris = {
    id: nextId,
    nama: body.nama,
    kategori: body.kategori,
    jumlah: Number(body.jumlah ?? 1),
    kondisi: body.kondisi ?? 'baik',
  }

  inventaris.push(newItem)

  return c.json(
    {
      message: 'Barang inventaris berhasil ditambahkan',
      data: newItem,
    },
    201
  )
})

export default app
