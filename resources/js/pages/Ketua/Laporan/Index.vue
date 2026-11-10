<script setup lang="ts">
import { Head, Link, router } from '@inertiajs/vue3';

type Report = {
    petugas_id: string;
    nama_petugas: string;
    rw: string;
    rt: string;
    tanggal_pemeriksaan: string;
    total_objek: number;
    jentik_positif: number;
    jentik_negatif: number;
    status_verifikasi: string;
    catatan_revisi: string | null;
};

const props = defineProps<{
    reports: Report[];
    rwId: number;
    nomorRw: string | null;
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

const formatDate = (date: string) => {
    if (!date) return '-';

    return new Date(date + 'T00:00:00').toLocaleDateString('id-ID', {
        day: '2-digit',
        month: 'long',
        year: 'numeric',
    });
};

// Menyetujui laporan
const approveReport = (report: Report) => {
    const confirmed = window.confirm(
        `Setujui laporan ${report.nama_petugas} tanggal ${formatDate(report.tanggal_pemeriksaan)}?`
    );

    if (!confirmed) return;

    router.post(
        '/ketua/laporan/setujui',
        {
            petugas_id: report.petugas_id,
            tanggal_pemeriksaan: report.tanggal_pemeriksaan,
        },
        {
            preserveScroll: true,
        }
    );
};

// Mengembalikan laporan untuk revisi
const reviseReport = (report: Report) => {
    const note = window.prompt(
        `Masukkan catatan revisi untuk ${report.nama_petugas}:`
    );

    if (note === null) return;

    if (!note.trim()) {
        window.alert('Catatan revisi wajib diisi.');
        return;
    }

    router.post(
        '/ketua/laporan/revisi',
        {
            petugas_id: report.petugas_id,
            tanggal_pemeriksaan: report.tanggal_pemeriksaan,
            catatan_revisi: note.trim(),
        },
        {
            preserveScroll: true,
        }
    );
};
</script>

<template>
    <Head title="Laporan Petugas Jumantik" />

    <main class="space-y-6 p-4 md:p-6">

        <!-- HEADER -->
        <header class="flex flex-wrap items-center justify-between gap-4">
            <div>
                <p class="text-sm font-medium text-emerald-700">
                    Sistem Informasi Jumantik Care
                </p>

                <h1 class="mt-1 text-2xl font-bold tracking-tight">
                    Laporan Pemeriksaan Petugas
                </h1>

                <p class="mt-1 text-sm text-muted-foreground">
                    Rekap pemeriksaan RW {{ nomorRw ?? rwId }}.
                </p>
            </div>

            <Link
                href="/dashboard"
                class="rounded-lg border px-4 py-2 text-sm font-medium hover:bg-muted"
            >
                Kembali ke Dashboard
            </Link>
        </header>

        <!-- RINGKASAN -->
        <section class="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">

            <article class="rounded-xl border bg-card p-5">
                <p class="text-sm text-muted-foreground">
                    Total laporan
                </p>

                <p class="mt-2 text-3xl font-bold">
                    {{ reports.length }}
                </p>
            </article>

            <article class="rounded-xl border bg-card p-5">
                <p class="text-sm text-muted-foreground">
                    Menunggu verifikasi
                </p>

                <p class="mt-2 text-3xl font-bold text-amber-600">
                    {{
                        reports.filter(
                            r => r.status_verifikasi === 'menunggu'
                        ).length
                    }}
                </p>
            </article>

            <article class="rounded-xl border bg-card p-5">
                <p class="text-sm text-muted-foreground">
                    Sudah disetujui
                </p>

                <p class="mt-2 text-3xl font-bold text-emerald-600">
                    {{
                        reports.filter(
                            r => r.status_verifikasi === 'disetujui'
                        ).length
                    }}
                </p>
            </article>

            <article class="rounded-xl border bg-card p-5">
                <p class="text-sm text-muted-foreground">
                    Perlu revisi
                </p>

                <p class="mt-2 text-3xl font-bold text-rose-600">
                    {{
                        reports.filter(
                            r => r.status_verifikasi === 'revisi'
                        ).length
                    }}
                </p>
            </article>

        </section>

        <!-- DAFTAR LAPORAN -->
        <section class="overflow-hidden rounded-xl border bg-card">

            <div class="border-b p-5">
                <h2 class="font-semibold">
                    Daftar Laporan Pemeriksaan
                </h2>

                <p class="mt-1 text-sm text-muted-foreground">
                    Laporan dikelompokkan berdasarkan Petugas dan tanggal pemeriksaan.
                </p>
            </div>

            <div
                v-if="reports.length"
                class="overflow-x-auto"
            >
                <table class="w-full text-left text-sm">

                    <thead class="bg-muted/50">
                        <tr>
                            <th class="whitespace-nowrap px-4 py-3">
                                Tanggal
                            </th>

                            <th class="px-4 py-3">
                                Petugas
                            </th>

                            <th class="px-4 py-3">
                                RT
                            </th>

                            <th class="px-4 py-3">
                                Total Objek
                            </th>

                            <th class="px-4 py-3">
                                Jentik Positif
                            </th>

                            <th class="px-4 py-3">
                                Jentik Negatif
                            </th>

                            <th class="px-4 py-3">
                                Status
                            </th>

                            <th class="px-4 py-3">
                                Aksi
                            </th>
                        </tr>
                    </thead>

                    <tbody>
                        <tr
                            v-for="report in reports"
                            :key="report.petugas_id + '-' + report.tanggal_pemeriksaan"
                            class="border-t"
                        >
                            <td class="whitespace-nowrap px-4 py-4">
                                {{ formatDate(report.tanggal_pemeriksaan) }}
                            </td>

                            <td class="px-4 py-4 font-medium">
                                {{ report.nama_petugas }}
                            </td>

                            <td class="px-4 py-4">
                                RT {{ report.rt }}
                            </td>

                            <td class="px-4 py-4">
                                {{ report.total_objek }}
                            </td>

                            <td class="px-4 py-4 font-semibold text-rose-600">
                                {{ report.jentik_positif }}
                            </td>

                            <td class="px-4 py-4 font-semibold text-emerald-600">
                                {{ report.jentik_negatif }}
                            </td>

                            <td class="px-4 py-4">
                                <span
                                    class="whitespace-nowrap rounded-full px-3 py-1 text-xs font-semibold"
                                    :class="statusClass(report.status_verifikasi)"
                                >
                                    {{ statusLabel(report.status_verifikasi) }}
                                </span>

                                <p
                                    v-if="report.catatan_revisi"
                                    class="mt-2 max-w-xs text-xs text-rose-600"
                                >
                                    Catatan: {{ report.catatan_revisi }}
                                </p>
                            </td>

                            <td class="px-4 py-4">
                                <div
                                    v-if="report.status_verifikasi !== 'disetujui'"
                                    class="flex min-w-36 flex-col gap-2"
                                >
                                    <button
                                        type="button"
                                        @click="approveReport(report)"
                                        class="rounded-lg bg-emerald-700 px-3 py-2 text-xs font-semibold text-white hover:bg-emerald-800"
                                    >
                                        Setujui
                                    </button>

                                    <button
                                        type="button"
                                        @click="reviseReport(report)"
                                        class="rounded-lg border border-rose-300 px-3 py-2 text-xs font-semibold text-rose-700 hover:bg-rose-50"
                                    >
                                        Minta Revisi
                                    </button>
                                </div>

                                <span
                                    v-else
                                    class="text-xs font-medium text-emerald-700"
                                >
                                    Selesai diverifikasi
                                </span>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>

            <!-- BELUM ADA LAPORAN -->
            <div
                v-else
                class="p-10 text-center"
            >
                <h3 class="font-semibold">
                    Belum ada laporan pemeriksaan
                </h3>

                <p class="mt-2 text-sm text-muted-foreground">
                    Laporan Petugas dari RW ini akan muncul setelah pemeriksaan disimpan.
                </p>
            </div>
        </section>
    </main>
</template>
