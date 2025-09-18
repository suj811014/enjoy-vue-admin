<template>
  <main>
    <div>
      <!-- <h2>{{ title }}</h2> -->
      <!-- <h3>{{ subtitle }}</h3> -->
    </div>
    <div>
      <n-message-provider>
        <n-dialog-provider>
          <ShoppingList />
        </n-dialog-provider>
      </n-message-provider>
    </div>
  </main>
</template>
<script setup>
import { ref } from "vue";
import { NMessageProvider, NDialogProvider  } from "naive-ui";
import ShoppingList from "@/components/features/shoppinglist/ShoppingList.vue";

const title = ref("Shopping List");
const subtitle = ref("Subtitle");
</script>
