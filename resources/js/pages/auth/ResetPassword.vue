
<script setup lang="ts">
import { Form, Head } from '@inertiajs/vue3';
import { onMounted, ref } from 'vue';
import InputError from '@/components/InputError.vue';
import PasswordInput from '@/components/PasswordInput.vue';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';

defineOptions({
    layout: {
        title: 'Reset password',
        description: 'Please enter your new password below',
    },
});

defineProps<{
    passwordRules: string;
}>();

const accessToken = ref('');
const recoveryError = ref('');

onMounted(() => {
    const params = new URLSearchParams(
        window.location.hash.substring(1)
    );

    const token = params.get('access_token');
    const type = params.get('type');
    const error = params.get('error_description');

    if (error) {
        recoveryError.value = decodeURIComponent(error.replace(/\+/g, ' '));
        return;
    }

    if (token && type === 'recovery') {
        accessToken.value = token;

        // Menghapus token dari address bar setelah dibaca
        window.history.replaceState(
            {},
            document.title,
            window.location.pathname + window.location.search
        );
    } else {
        recoveryError.value =
            'Link recovery tidak valid atau sudah kedaluwarsa. Silakan minta link baru.';
    }
});
</script>

<template>
    <Head title="Reset password" />

    <div class="grid gap-6">

        <div
            v-if="recoveryError"
            class="text-center text-sm text-red-500"
        >
            {{ recoveryError }}
        </div>

        <Form
            action="/password/recovery/update"
            method="post"
            v-slot="{ errors, processing }"
        >
            <input
                type="hidden"
                name="access_token"
                :value="accessToken"
            />

            <div class="grid gap-6">

                <div class="grid gap-2">
                    <Label for="password">
                        Password Baru
                    </Label>

                    <PasswordInput
                        id="password"
                        name="password"
                        autocomplete="new-password"
                        placeholder="Masukkan password baru"
                        :passwordrules="passwordRules"
                    />

                    <InputError :message="errors.password" />
                </div>

                <div class="grid gap-2">
                    <Label for="password_confirmation">
                        Konfirmasi Password
                    </Label>

                    <PasswordInput
                        id="password_confirmation"
                        name="password_confirmation"
                        autocomplete="new-password"
                        placeholder="Masukkan ulang password"
                        :passwordrules="passwordRules"
                    />

                    <InputError
                        :message="errors.password_confirmation"
                    />
                </div>

                <InputError :message="errors.access_token" />

                <Button
                    type="submit"
                    class="mt-4 w-full"
                    :disabled="processing || !accessToken"
                >
                    <Spinner v-if="processing" />
                    Reset Password
                </Button>

            </div>
        </Form>
    </div>
</template>
