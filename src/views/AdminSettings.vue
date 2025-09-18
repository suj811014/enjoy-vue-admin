<template>
    <main class="p-4">
        <n-space vertical size="large">
            <n-card :title="$t('adminSettings.language')">
                <n-radio-group v-model:value="language" name="language-group" @update:value="handleLanguageChange">
                    <n-space>
                        <n-radio value="en">英文 (English)</n-radio>
                        <n-radio value="zh-TW">繁體中文 (Traditional Chinese)</n-radio>
                    </n-space>
                </n-radio-group>
            </n-card>
            <n-card :title="$t('adminSettings.theme')">
                <n-radio-group v-model:value="theme" name="theme-group" @update:value="handleThemeChange">
                    <n-space>
                        <n-radio value="light">{{ $t('adminSettings.light') }}</n-radio>
                        <n-radio value="dark">{{ $t('adminSettings.dark') }}</n-radio>
                    </n-space>
                </n-radio-group>
            </n-card>
        </n-space>
    </main>
</template>

<script setup>
import { ref } from 'vue';
import { useI18n } from 'vue-i18n';
import { NCard, NRadioGroup, NRadio, NSpace } from 'naive-ui';
import { useThemeStore } from '@/stores/useThemeStore';

const { locale } = useI18n();
const themeStore = useThemeStore();

const language = ref(localStorage.getItem('locale') || 'en');
const theme = ref(themeStore.themeName);

const handleLanguageChange = (value) => {
  language.value = value;
  locale.value = value;
  localStorage.setItem('locale', value);
};

const handleThemeChange = (value) => {
  theme.value = value;
  themeStore.setTheme(value);
};
</script>