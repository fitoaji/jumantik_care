<script setup lang="ts">
import { Head, useForm, router } from '@inertiajs/vue3';
import { computed, ref, watch } from 'vue';

interface House {
    id: number;
    kode_rumah: string;
    alamat: string;
    nama_objek: string | null;
    jenis_tatanan: string | null;
}

interface ExaminationItem {
    rumah_id: number;
    hasil_jentik: 'positif' | 'negatif' | null;
    tiga_m_plus: boolean | null;
    catatan: string;
}

const props = defineProps<{
    houses: House[];
    tanggalPemeriksaan: string;
    isInspectionDay: boolean;
    totalObjects: number;
}>();

const selectedDate = ref(props.tanggalPemeriksaan);

const form = useForm({
    tanggal_pemeriksaan: props.tanggalPemeriksaan,

    items: props.houses.map((house): ExaminationItem => ({
        rumah_id: house.id,
        hasil_jentik: null,
        tiga_m_plus: null,
        catatan: '',
    })),
});

// Ganti tanggal pemeriksaan
watch(selectedDate, (newDate) => {
    if (!newDate || newDate === props.tanggalPemeriksaan) {
        return;
    }

    router.get(
        '/pemeriksaan/create',
        { tanggal_pemeriksaan: newDate },
        {
            preserveScroll: true,
            replace: true,
        }
    );
});

// Reset input ketika daftar objek dari server berubah
watch(
    () => props.houses,
    (houses) => {
        form.tanggal_pemeriksaan = props.tanggalPemeriksaan;

        form.items = houses.map((house) => ({
            rumah_id: house.id,
            hasil_jentik: null,
            tiga_m_plus: null,
            catatan: '',
        }));
    }
);

// Cek kelengkapan objek
function isComplete(index: number): boolean {
    const item = form.items[index];

    return (
        item?.hasil_jentik !== null &&
        item?.hasil_jentik !== undefined &&
        item?.tiga_m_plus !== null &&
        item?.tiga_m_plus !== undefined
    );
}

// Jumlah objek siap disimpan
const readyCount = computed(() => {
    return form.items.filter((item) =>
        item.hasil_jentik !== null &&
        item.tiga_m_plus !== null
    ).length;
});

// Jumlah objek yang sudah tersimpan
const savedCount = computed(() => {
    return Math.max(
        0,
        props.totalObjects - props.houses.length
    );
});

// Total progres
const completedCount = computed(() => {
    return savedCount.value + readyCount.value;
});

// Progres dalam persen
const progressPercentage = computed(() => {
    if (!props.totalObjects) return 0;

    return Math.round(
        (completedCount.value / props.totalObjects) * 100
    );
});

// Simpan pemeriksaan
function submit() {
    if (!props.isInspectionDay) {
        alert('Pemeriksaan hanya dapat dilakukan pada hari Selasa dan Jumat.');
        return;
    }

    const completedItems = form.items.filter((item) =>
        item.hasil_jentik !== null &&
        item.tiga_m_plus !== null
    );

    if (!completedItems.length) {
        alert('Isi hasil jentik dan 3M Plus minimal satu objek.');
        return;
    }

    form.transform((data) => ({
        tanggal_pemeriksaan: data.tanggal_pemeriksaan,

        items: data.items
            .filter((item) =>
                item.hasil_jentik !== null &&
                item.tiga_m_plus !== null
            )
            .map((item) => ({
                rumah_id: item.rumah_id,
                hasil_jentik: item.hasil_jentik,
                tiga_m_plus: item.tiga_m_plus,
                catatan: item.catatan,
            })),
    })).post('/pemeriksaan', {
        preserveScroll: true,
    });
}
</script>

<template>
    <Head title="Pemeriksaan Jumantik" />

    <main class="mx-auto max-w-5xl space-y-6 p-4 md:p-6">

        <!-- HEADER -->
        <header>
            <p class="text-sm font-medium text-emerald-700">
                Petugas Jumantik
            </p>

            <h1 class="mt-1 text-2xl font-bold">
                Form Pemeriksaan Jentik
            </h1>

            <p class="mt-1 text-sm text-muted-foreground">
                Isi hasil pemeriksaan objek di wilayah RT Anda.
            </p>
        </header>

        <!-- FLASH SUCCESS -->
        <section
            v-if="$page.props.flash?.success"
            class="rounded-lg border border-emerald-300 bg-emerald-50 p-4 text-sm text-emerald-800"
        >
            {{ $page.props.flash.success }}
        </section>

        <!-- TANGGAL -->
        <section class="space-y-3 rounded-xl border bg-card p-5">

            <h2 class="font-semibold">
                Informasi Pemeriksaan
            </h2>

            <div class="space-y-2">
                <label for="tanggal" class="text-sm font-medium">
                    Tanggal pemeriksaan
                </label>

                <input
                    id="tanggal"
                    v-model="selectedDate"
                    type="date"
                    class="w-full rounded-lg border bg-background px-3 py-2.5"
                />

                <p class="text-xs text-muted-foreground">
                    Jadwal pemeriksaan setiap Selasa dan Jumat.
                </p>
            </div>

            <p
                v-if="!isInspectionDay"
                class="rounded-lg bg-red-50 p-3 text-sm text-red-700"
            >
                Tanggal yang dipilih bukan hari pemeriksaan.
                Silakan pilih Selasa atau Jumat.
            </p>

            <p
                v-if="form.errors.tanggal_pemeriksaan"
                class="text-sm text-red-600"
            >
                {{ form.errors.tanggal_pemeriksaan }}
            </p>

        </section>

        <!-- PROGRES -->
        <section class="space-y-4 rounded-xl border bg-card p-5">

            <div class="flex items-center justify-between gap-3">
                <div>
                    <h2 class="font-bold">
                        Progres Pemeriksaan
                    </h2>

                    <p class="text-sm text-muted-foreground">
                        Progres objek pada tanggal ini.
                    </p>
                </div>

                <span class="rounded-full bg-emerald-100 px-3 py-1 text-sm font-bold text-emerald-800">
                    {{ completedCount }}/{{ totalObjects }}
                </span>
            </div>

            <div class="h-3 overflow-hidden rounded-full bg-muted">
                <div
                    class="h-full rounded-full bg-emerald-600 transition-all duration-300"
                    :style="{ width: progressPercentage + '%' }"
                ></div>
            </div>

            <div class="flex flex-wrap justify-between gap-2 text-sm">
                <span class="text-emerald-700">
                    {{ completedCount }} objek selesai
                </span>

                <span class="text-amber-700">
                    {{ totalObjects - completedCount }} belum selesai
                </span>
            </div>

        </section>

        <!-- DAFTAR OBJEK -->
        <section class="space-y-4">

            <div>
                <h2 class="text-lg font-bold">
                    Daftar Objek Pemeriksaan
                </h2>

                <p class="text-sm text-muted-foreground">
                    Hanya objek yang belum diperiksa ditampilkan.
                </p>
            </div>

            <p
                v-if="form.errors.items"
                class="rounded-lg bg-red-50 p-3 text-sm text-red-600"
            >
                {{ form.errors.items }}
            </p>

            <!-- SEMUA SELESAI -->
            <div
                v-if="!houses.length && totalObjects > 0 && isInspectionDay"
                class="space-y-3 rounded-xl border border-emerald-300 bg-emerald-50 p-6 text-center"
            >
                <div class="text-3xl">🎉</div>

                <h3 class="font-bold text-emerald-800">
                    Semua objek sudah diperiksa!
                </h3>

                <p class="text-sm text-emerald-700">
                    Seluruh {{ totalObjects }} objek sudah selesai
                    diperiksa pada tanggal ini.
                </p>
            </div>

            <!-- BELUM ADA OBJEK -->
            <div
                v-else-if="!houses.length && totalObjects === 0"
                class="rounded-xl border border-amber-300 bg-amber-50 p-5 text-sm text-amber-800"
            >
                Belum ada objek aktif di wilayah Anda.
                Hubungi Koordinator untuk melengkapi data objek.
            </div>

            <!-- OBJEK PEMERIKSAAN -->
            <template v-if="isInspectionDay">

                <article
                    v-for="(house, index) in houses"
                    :key="house.id"
                    class="space-y-5 rounded-xl border bg-card p-5"
                >

                    <!-- INFORMASI OBJEK -->
                    <div>
                        <div class="flex flex-wrap items-center justify-between gap-2">

                            <h3 class="font-bold">
                                {{ index + 1 }}.
                                {{ house.nama_objek || house.kode_rumah }}
                            </h3>

                            <span
                                v-if="isComplete(index)"
                                class="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800"
                            >
                                Siap disimpan
                            </span>

                            <span
                                v-else
                                class="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-800"
                            >
                                Belum lengkap
                            </span>

                        </div>

                        <p class="mt-1 text-sm text-muted-foreground">
                            {{ house.kode_rumah }} — {{ house.alamat }}
                        </p>

                        <span class="mt-2 inline-block rounded-full bg-emerald-100 px-3 py-1 text-xs font-medium text-emerald-800">
                            {{ house.jenis_tatanan || 'Belum dikategorikan' }}
                        </span>
                    </div>

                    <hr />

                    <!-- HASIL JENTIK -->
                    <fieldset class="space-y-3">

                        <legend class="text-sm font-semibold">
                            Hasil Pemeriksaan Jentik
                            <span class="text-red-500">*</span>
                        </legend>

                        <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">

                            <label
                                class="flex cursor-pointer items-center gap-3 rounded-lg border p-3"
                                :class="form.items[index].hasil_jentik === 'negatif'
                                    ? 'border-emerald-500 bg-emerald-50'
                                    : 'hover:bg-muted'"
                            >
                                <input
                                    v-model="form.items[index].hasil_jentik"
                                    type="radio"
                                    :name="`jentik-${house.id}`"
                                    value="negatif"
                                    class="accent-emerald-600"
                                />

                                <span class="text-sm">
                                    Tidak ditemukan jentik
                                </span>
                            </label>

                            <label
                                class="flex cursor-pointer items-center gap-3 rounded-lg border p-3"
                                :class="form.items[index].hasil_jentik === 'positif'
                                    ? 'border-red-500 bg-red-50'
                                    : 'hover:bg-muted'"
                            >
                                <input
                                    v-model="form.items[index].hasil_jentik"
                                    type="radio"
                                    :name="`jentik-${house.id}`"
                                    value="positif"
                                    class="accent-red-600"
                                />

                                <span class="text-sm">
                                    Ditemukan jentik
                                </span>
                            </label>

                        </div>
                    </fieldset>

                    <!-- 3M PLUS -->
                    <fieldset class="space-y-3">

                        <legend class="text-sm font-semibold">
                            Pelaksanaan 3M Plus
                            <span class="text-red-500">*</span>
                        </legend>

                        <div class="grid grid-cols-2 gap-3">

                            <label
                                class="flex cursor-pointer items-center gap-2 rounded-lg border p-3"
                                :class="form.items[index].tiga_m_plus === true
                                    ? 'border-emerald-500 bg-emerald-50'
                                    : 'hover:bg-muted'"
                            >
                                <input
                                    v-model="form.items[index].tiga_m_plus"
                                    type="radio"
                                    :name="`3m-${house.id}`"
                                    :value="true"
                                    class="accent-emerald-600"
                                />

                                <span class="text-sm">
                                    Ya
                                </span>
                            </label>

                            <label
                                class="flex cursor-pointer items-center gap-2 rounded-lg border p-3"
                                :class="form.items[index].tiga_m_plus === false
                                    ? 'border-red-500 bg-red-50'
                                    : 'hover:bg-muted'"
                            >
                                <input
                                    v-model="form.items[index].tiga_m_plus"
                                    type="radio"
                                    :name="`3m-${house.id}`"
                                    :value="false"
                                    class="accent-red-600"
                                />

                                <span class="text-sm">
                                    Tidak
                                </span>
                            </label>

                        </div>
                    </fieldset>

                    <!-- CATATAN -->
                    <div class="space-y-2">

                        <label
                            :for="`catatan-${house.id}`"
                            class="text-sm font-semibold"
                        >
                            Catatan pemeriksaan
                        </label>

                        <textarea
                            :id="`catatan-${house.id}`"
                            v-model="form.items[index].catatan"
                            rows="2"
                            maxlength="2000"
                            class="w-full rounded-lg border bg-background px-3 py-2.5 text-sm"
                            placeholder="Tambahkan catatan jika diperlukan..."
                        ></textarea>

                    </div>

                </article>

            </template>

        </section>

        <!-- TOMBOL SIMPAN -->
        <footer
            v-if="houses.length && isInspectionDay"
            class="flex flex-col gap-3 rounded-xl border bg-card p-5 sm:flex-row sm:items-center sm:justify-between"
        >

            <div>
                <p class="text-sm font-semibold">
                    {{ readyCount }} objek siap disimpan.
                </p>

                <p class="text-xs text-muted-foreground">
                    Objek belum lengkap tidak akan ikut disimpan.
                </p>
            </div>

            <button
                type="button"
                @click="submit"
                :disabled="form.processing || readyCount === 0"
                class="rounded-lg bg-emerald-700 px-6 py-3 text-sm font-semibold text-white hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-50"
            >
                {{
                    form.processing
                        ? 'Menyimpan...'
                        : `Simpan ${readyCount} Pemeriksaan`
                }}
            </button>

        </footer>

    </main>
</template>