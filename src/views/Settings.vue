<template>
  <main>
    <div>
      <!-- <h2>{{ title }}</h2> -->
      <!-- <h3>{{ subtitle }}</h3> -->
      <div>
        <n-form label-placement="top" label-width="100">
          <n-form-item label="營業額">
            <n-input v-model:value="store.revenue" placeholder="請輸入營業額" />
          </n-form-item>

          <n-form-item label="成本">
            <n-input v-model:value="store.cost" placeholder="請輸入成本" />
          </n-form-item>

          <n-form-item label="出貨量">
            <n-input
              v-model:value="store.shipment"
              placeholder="請輸入出貨量"
            />
          </n-form-item>
        </n-form>
      </div>
    </div>
  </main>
</template>
<script setup>
import { ref } from "vue";
// store
import { useBusinessStore } from '@/stores/useBusinessStore'
import { NForm, NFormItem, NInput } from 'naive-ui'

const title = ref("This is Setting Page.");
// const subtitle = ref("Subtitle");
const store = useBusinessStore()


</script>
