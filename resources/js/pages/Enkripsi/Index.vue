<script setup>
import { useForm } from '@inertiajs/vue3';

const props = defineProps({
    hasil: {
        type: Object,
        default: null,
    },
    success: {
        type: String,
        default: null,
    },
});

const form = useForm({
    teks: '',
});

function submit() {
    form.post('/uji-enkripsi', {
        preserveScroll: true,
    });
}
</script>

<template>
    <div class="min-h-screen bg-gray-950 text-white p-6 md:p-10">
        <div class="max-w-4xl mx-auto">
            <h1 class="text-3xl font-bold mb-2">
                Pengujian Enkripsi dan Dekripsi
            </h1>

            <p class="text-gray-400 mb-8">
                Pengujian keamanan data pada aplikasi Jumantik Care.
            </p>

            <div
                v-if="success"
                class="bg-green-900/40 border border-green-600 p-4 rounded-lg mb-6"
            >
                {{ success }}
            </div>

            <div class="bg-gray-900 border border-gray-800 rounded-xl p-6">
                <h2 class="text-xl font-semibold mb-4">
                    Masukkan Data
                </h2>

                <form @submit.prevent="submit">
                    <textarea
                        v-model="form.teks"
                        rows="4"
                        placeholder="Masukkan catatan pemeriksaan..."
                        class="w-full bg-gray-800 border border-gray-700 rounded-lg p-4 text-white focus:outline-none focus:border-green-500"
                    ></textarea>

                    <p
                        v-if="form.errors.teks"
                        class="text-red-400 text-sm mt-2"
                    >
                        {{ form.errors.teks }}
                    </p>

                    <button
                        type="submit"
                        :disabled="form.processing"
                        class="mt-4 bg-green-600 hover:bg-green-700 disabled:opacity-50 px-6 py-3 rounded-lg font-semibold"
                    >
                        {{ form.processing ? 'Memproses...' : 'Enkripsi dan Simpan' }}
                    </button>
                </form>
            </div>

            <div
                v-if="hasil"
                class="mt-8 space-y-5"
            >
                <div class="bg-gray-900 border border-gray-800 rounded-xl p-6">
                    <h2 class="text-lg font-semibold text-green-400 mb-3">
                        Hasil Enkripsi
                    </h2>

                    <p class="text-sm text-gray-400 mb-2">
                        Data terenkripsi (Ciphertext)
                    </p>

                    <div class="bg-gray-800 rounded-lg p-4 break-all text-sm">
                        {{ hasil.ciphertext }}
                    </div>
                </div>

                <div class="bg-gray-900 border border-gray-800 rounded-xl p-6">
                    <h2 class="text-lg font-semibold text-blue-400 mb-3">
                        Hasil Dekripsi
                    </h2>

                    <p class="text-sm text-gray-400 mb-2">
                        Data asli (Plaintext)
                    </p>

                    <div class="bg-gray-800 rounded-lg p-4 break-words">
                        {{ hasil.plaintext }}
                    </div>
                </div>

                <div class="bg-green-900/30 border border-green-700 rounded-xl p-5">
                    <p class="font-semibold text-green-400">
                        Pengujian berhasil
                    </p>

                    <p class="text-sm text-gray-300 mt-1">
                        Data berhasil dienkripsi, disimpan, diambil kembali,
                        dan didekripsi menggunakan Laravel Crypt.
                    </p>
                </div>
            </div>
        </div>
    </div>
</template>
