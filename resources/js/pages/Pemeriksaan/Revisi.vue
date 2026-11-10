<script setup lang="ts">
import { Head, Link, useForm } from '@inertiajs/vue3';

type InspectionItem = {
    id: number;
    rumah_id: number;
    kode_rumah: string;
    nama_objek: string | null;
    jenis_tatanan: string | null;
    alamat: string | null;
    hasil_jentik: string;
    tiga_m_plus: boolean;
    catatan: string | null;
};

const props = defineProps<{
    items: InspectionItem[];
    tanggalPemeriksaan: string;
    catatanRevisi: string | null;
}>();

const form = useForm({
    tanggal_pemeriksaan: props.tanggalPemeriksaan,

    items: props.items.map(item => ({
        id: item.id,
        hasil_jentik: item.hasil_jentik,
        tiga_m_plus: item.tiga_m_plus,
        catatan: item.catatan ?? '',
    })),
});

const submit = () => {
    if (!window.confirm(
        'Kirim ulang laporan setelah semua perbaikan selesai?'
    )) {
        return;
    }

    form.put('/pemeriksaan/revisi', {
        preserveScroll: true,
    });
};
</script>

<template>
    <Head title="Perbaikan Laporan Pemeriksaan" />

    <main class="mx-auto max-w-5xl space-y-6 p-4 md:p-6">

        <!-- HEADER -->
        <header class="flex flex-wrap items-center justify-between gap-3">
            <div>
                <p class="text-sm font-medium text-rose-600">
                    Perbaikan Laporan Jumantik
                </p>

                <h1 class="mt-1 text-2xl font-bold">
                    Perbaiki Pemeriksaan
                </h1>

                <p class="mt-1 text-sm text-muted-foreground">
                    Tanggal pemeriksaan: {{ tanggalPemeriksaan }}
                </p>
            </div>

            <Link
                href="/pemeriksaan"
                class="rounded-lg border px-4 py-2 text-sm hover:bg-muted"
            >
                Kembali
            </Link>
        </header>

        <!-- CATATAN KETUA -->
        <section class="rounded-xl border border-rose-300 bg-rose-50 p-5">
            <div class="flex items-start gap-3">
                <div>
                    <h2 class="font-semibold text-rose-800">
                        Catatan Revisi dari Ketua Jumantik
                    </h2>

                    <p class="mt-2 text-sm leading-6 text-rose-700">
                        {{ catatanRevisi || 'Tidak ada catatan revisi.' }}
                    </p>
                </div>
            </div>
        </section>

        <!-- PETUNJUK -->
        <section class="rounded-xl border bg-card p-5">
            <h2 class="font-semibold">
                Petunjuk Perbaikan
            </h2>

            <p class="mt-2 text-sm leading-6 text-muted-foreground">
                Periksa kembali setiap objek berdasarkan catatan dari Ketua Jumantik.
                Perubahan akan dikirim sebagai satu laporan dan statusnya akan kembali
                menjadi Menunggu setelah berhasil disimpan.
            </p>
        </section>

        <!-- FORM -->
        <form @submit.prevent="submit" class="space-y-5">

            <section
                v-for="(item, index) in items"
                :key="item.id"
                class="space-y-4 rounded-xl border bg-card p-5"
            >
                <!-- IDENTITAS OBJEK -->
                <div class="flex flex-wrap items-start justify-between gap-3 border-b pb-4">
                    <div>
                        <p class="text-xs font-medium text-muted-foreground">
                            Objek {{ index + 1 }}
                        </p>

                        <h2 class="mt-1 font-semibold">
                            {{ item.nama_objek || item.kode_rumah }}
                        </h2>

                        <p class="mt-1 text-sm text-muted-foreground">
                            {{ item.jenis_tatanan || 'Jenis tatanan tidak tersedia' }}
                        </p>

                        <p class="mt-1 text-xs text-muted-foreground">
                            {{ item.alamat || 'Alamat tidak tersedia' }}
                        </p>
                    </div>

                    <span class="rounded-full bg-rose-100 px-3 py-1 text-xs font-semibold text-rose-700">
                        Perlu diperbaiki
                    </span>
                </div>

                <!-- HASIL JENTIK -->
                <div>
                    <label class="mb-2 block text-sm font-semibold">
                        Hasil Pemeriksaan Jentik
                    </label>

                    <div class="grid grid-cols-2 gap-3">

                        <label
                            class="flex cursor-pointer items-center gap-2 rounded-lg border p-3"
                            :class="form.items[index].hasil_jentik === 'positif'
                                ? 'border-rose-500 bg-rose-50'
                                : 'border-border'"
                        >
                            <input
                                v-model="form.items[index].hasil_jentik"
                                type="radio"
                                value="positif"
                                class="accent-rose-600"
                            />

                            <span class="text-sm font-medium">
                                Positif
                            </span>
                        </label>

                        <label
                            class="flex cursor-pointer items-center gap-2 rounded-lg border p-3"
                            :class="form.items[index].hasil_jentik === 'negatif'
                                ? 'border-emerald-500 bg-emerald-50'
                                : 'border-border'"
                        >
                            <input
                                v-model="form.items[index].hasil_jentik"
                                type="radio"
                                value="negatif"
                                class="accent-emerald-600"
                            />

                            <span class="text-sm font-medium">
                                Negatif
                            </span>
                        </label>

                    </div>
                </div>

                <!-- 3M PLUS -->
                <div>
                    <label class="mb-2 block text-sm font-semibold">
                        Pelaksanaan 3M Plus
                    </label>

                    <div class="grid grid-cols-2 gap-3">

                        <label
                            class="flex cursor-pointer items-center gap-2 rounded-lg border p-3"
                            :class="form.items[index].tiga_m_plus === true
                                ? 'border-emerald-500 bg-emerald-50'
                                : 'border-border'"
                        >
                            <input
                                v-model="form.items[index].tiga_m_plus"
                                type="radio"
                                :value="true"
                                class="accent-emerald-600"
                            />

                            <span class="text-sm font-medium">
                                Sudah
                            </span>
                        </label>

                        <label
                            class="flex cursor-pointer items-center gap-2 rounded-lg border p-3"
                            :class="form.items[index].tiga_m_plus === false
                                ? 'border-rose-500 bg-rose-50'
                                : 'border-border'"
                        >
                            <input
                                v-model="form.items[index].tiga_m_plus"
                                type="radio"
                                :value="false"
                                class="accent-rose-600"
                            />

                            <span class="text-sm font-medium">
                                Belum
                            </span>
                        </label>

                    </div>
                </div>

                <!-- CATATAN -->
                <div>
                    <label class="mb-2 block text-sm font-semibold">
                        Catatan Pemeriksaan
                    </label>

                    <textarea
                        v-model="form.items[index].catatan"
                        rows="3"
                        maxlength="2000"
                        placeholder="Masukkan catatan perbaikan..."
                        class="w-full rounded-lg border bg-background p-3 text-sm outline-none focus:border-emerald-600"
                    ></textarea>
                </div>

            </section>

            <!-- ERROR VALIDASI -->
            <div
                v-if="Object.keys(form.errors).length"
                class="rounded-lg border border-rose-300 bg-rose-50 p-4 text-sm text-rose-700"
            >
                <p class="font-semibold">
                    Periksa kembali data yang kamu masukkan.
                </p>

                <ul class="mt-2 list-inside list-disc">
                    <li
                        v-for="(error, key) in form.errors"
                        :key="key"
                    >
                        {{ error }}
                    </li>
                </ul>
            </div>

            <!-- TOMBOL -->
            <div class="flex flex-wrap justify-end gap-3 border-t pt-5">

                <Link
                    href="/pemeriksaan"
                    class="rounded-lg border px-5 py-3 text-sm font-semibold hover:bg-muted"
                >
                    Batal
                </Link>

                <button
                    type="submit"
                    :disabled="form.processing"
                    class="rounded-lg bg-emerald-700 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-50"
                >
                    {{
                        form.processing
                            ? 'Mengirim Perbaikan...'
                            : 'Kirim Ulang Laporan'
                    }}
                </button>

            </div>

        </form>
    </main>
</template>
