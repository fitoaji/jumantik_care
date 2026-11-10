<script setup lang="ts">
import { Head, Link } from '@inertiajs/vue3';

type Item = {
    id: number;
    rumah_id: number;
    tanggal_pemeriksaan: string;
    hasil_jentik: string;
    tiga_m_plus: boolean;
    catatan: string | null;
    kode_rumah: string | null;
    nama_objek: string | null;
    jenis_tatanan: string | null;
    alamat: string | null;
    rt: string | null;
    rw: string | null;
    status_verifikasi: string;
    catatan_revisi: string | null;
};

const props = defineProps<{
    items: Item[];
    role: string;
}>();

const statusLabel = (status: string) => {
    if (status === 'disetujui') return 'Disetujui';
    if (status === 'revisi') return 'Perlu Revisi';
    return 'Menunggu';
};

const statusClass = (status: string) => {
    if (status === 'disetujui') {
        return 'bg-emerald-100 text-emerald-800';
    }

    if (status === 'revisi') {
        return 'bg-rose-100 text-rose-800';
    }

    return 'bg-amber-100 text-amber-800';
};

// Kelompokkan data per tanggal dan Petugas
const groupedItems = () => {
    const groups = new Map<string, Item[]>();

    props.items.forEach((item) => {
        const key = `${item.tanggal_pemeriksaan}-${item.status_verifikasi}`;

        if (!groups.has(key)) {
            groups.set(key, []);
        }

        groups.get(key)!.push(item);
    });

    return Array.from(groups.entries()).map(([key, records]) => ({
        key,
        tanggal: records[0].tanggal_pemeriksaan,
        status: records[0].status_verifikasi,
        records,
        total: records.length,
        positif: records.filter(
            item => item.hasil_jentik === 'positif'
        ).length,
        negatif: records.filter(
            item => item.hasil_jentik === 'negatif'
        ).length,
    }));
};
</script>

<template>
    <Head title="Data Pemeriksaan" />

    <main class="space-y-6 p-4 md:p-6">

        <!-- HEADER -->
        <header class="flex flex-wrap items-center justify-between gap-3">
            <div>
                <p class="text-sm text-emerald-700">
                    Pelaporan Jumantik
                </p>

                <h1 class="text-2xl font-bold">
                    Data Pemeriksaan
                </h1>

                <p class="mt-1 text-sm text-muted-foreground">
                    Daftar pemeriksaan sesuai wilayah kewenangan akun.
                </p>
            </div>

            <Link
                href="/dashboard"
                class="rounded-lg border px-4 py-2 text-sm hover:bg-muted"
            >
                Kembali ke dashboard
            </Link>
        </header>

        <!-- PETUGAS: INFORMASI REVISI -->
        <section
            v-if="role === 'petugas' && items.some(item => item.status_verifikasi === 'revisi')"
            class="rounded-xl border border-rose-300 bg-rose-50 p-4"
        >
            <h2 class="font-semibold text-rose-800">
                Ada laporan yang perlu diperbaiki
            </h2>

            <p class="mt-1 text-sm text-rose-700">
                Ketua Jumantik telah mengembalikan laporan. Silakan periksa catatan revisi dan lakukan perbaikan.
            </p>
        </section>

        <!-- RINGKASAN -->
        <section
            v-if="role === 'petugas'"
            class="grid gap-4 sm:grid-cols-3"
        >
            <article class="rounded-xl border bg-card p-5">
                <p class="text-sm text-muted-foreground">
                    Total pemeriksaan
                </p>
                <p class="mt-2 text-3xl font-bold">
                    {{ items.length }}
                </p>
            </article>

            <article class="rounded-xl border bg-card p-5">
                <p class="text-sm text-muted-foreground">
                    Menunggu / Disetujui
                </p>
                <p class="mt-2 text-3xl font-bold text-emerald-600">
                    {{
                        items.filter(item => item.status_verifikasi === 'disetujui').length
                    }}
                </p>
            </article>

            <article class="rounded-xl border bg-card p-5">
                <p class="text-sm text-muted-foreground">
                    Perlu revisi
                </p>
                <p class="mt-2 text-3xl font-bold text-rose-600">
                    {{
                        [...new Set(
                            items
                                .filter(item => item.status_verifikasi === 'revisi')
                                .map(item => item.tanggal_pemeriksaan)
                        )].length
                    }}
                </p>
            </article>
        </section>

        <!-- DAFTAR DATA -->
        <section class="overflow-hidden rounded-xl border bg-card">

            <div class="border-b p-5">
                <h2 class="font-semibold">
                    Riwayat Pemeriksaan
                </h2>

                <p class="mt-1 text-sm text-muted-foreground">
                    Status laporan dan hasil pemeriksaan.
                </p>
            </div>

            <div v-if="items.length" class="overflow-x-auto">
                <table class="w-full text-left text-sm">

                    <thead class="bg-muted/50">
                        <tr>
                            <th class="px-4 py-3">Tanggal</th>
                            <th class="px-4 py-3">Objek</th>
                            <th class="px-4 py-3">RT / RW</th>
                            <th class="px-4 py-3">Hasil Jentik</th>
                            <th class="px-4 py-3">3M Plus</th>
                            <th class="px-4 py-3">Status</th>
                            <th class="px-4 py-3">Catatan</th>
                            <th
                                v-if="role === 'petugas'"
                                class="px-4 py-3"
                            >
                                Aksi
                            </th>
                        </tr>
                    </thead>

                    <tbody>
                        <tr
                            v-for="item in items"
                            :key="item.id"
                            class="border-t"
                        >
                            <td class="whitespace-nowrap px-4 py-4">
                                {{ item.tanggal_pemeriksaan }}
                            </td>

                            <td class="px-4 py-4">
                                <p class="font-medium">
                                    {{ item.nama_objek || item.kode_rumah || `Rumah ${item.rumah_id}` }}
                                </p>

                                <p class="text-xs text-muted-foreground">
                                    {{ item.jenis_tatanan || '—' }}
                                </p>
                            </td>

                            <td class="whitespace-nowrap px-4 py-4">
                                RT {{ item.rt || '—' }} / RW {{ item.rw || '—' }}
                            </td>

                            <td class="px-4 py-4">
                                <span
                                    :class="item.hasil_jentik === 'positif'
                                        ? 'text-rose-600'
                                        : 'text-emerald-600'"
                                    class="font-semibold"
                                >
                                    {{ item.hasil_jentik }}
                                </span>
                            </td>

                            <td class="px-4 py-4">
                                {{ item.tiga_m_plus ? 'Sudah' : 'Belum' }}
                            </td>

                            <td class="px-4 py-4">
                                <span
                                    class="whitespace-nowrap rounded-full px-3 py-1 text-xs font-semibold"
                                    :class="statusClass(item.status_verifikasi)"
                                >
                                    {{ statusLabel(item.status_verifikasi) }}
                                </span>
                            </td>

                            <td class="max-w-xs px-4 py-4">
                                <p
                                    v-if="item.catatan_revisi"
                                    class="text-xs text-rose-600"
                                >
                                    Revisi: {{ item.catatan_revisi }}
                                </p>

                                <p v-else>
                                    {{ item.catatan || '—' }}
                                </p>
                            </td>

                            <td
                                v-if="role === 'petugas'"
                                class="px-4 py-4"
                            >
                                <Link
                                    v-if="item.status_verifikasi === 'revisi'"
                                    :href="`/pemeriksaan/revisi/${item.tanggal_pemeriksaan}`"
                                    class="inline-flex whitespace-nowrap rounded-lg bg-rose-600 px-3 py-2 text-xs font-semibold text-white hover:bg-rose-700"
                                >
                                    Perbaiki Laporan
                                </Link>

                                <span
                                    v-else-if="item.status_verifikasi === 'disetujui'"
                                    class="text-xs font-medium text-emerald-700"
                                >
                                    Terkunci
                                </span>

                                <span
                                    v-else
                                    class="text-xs text-muted-foreground"
                                >
                                    Menunggu
                                </span>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>

            <div v-else class="p-10 text-center">
                <p class="font-medium">
                    Belum ada data pemeriksaan.
                </p>
                <p class="mt-1 text-sm text-muted-foreground">
                    Data pemeriksaan akan muncul setelah Petugas menyimpan laporan.
                </p>
            </div>
        </section>
    </main>
</template>
