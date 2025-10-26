<script setup lang="ts">
import { SmileOutlined } from '@ant-design/icons-vue'
</script>

<template>
  <a-config-provider theme="light">
    <div style="max-width: 720px; margin: 40px auto; padding: 24px">
      <a-card>
        <a-space direction="vertical" size="large" style="width: 100%">
          <a-typography-title :level="2" style="margin-bottom: 0">
            Hello World
          </a-typography-title>
          <a-alert type="success" message="欢迎使用 Vue 3 + Ant Design Vue" show-icon />

          <a-input-group compact>
            <a-input style="width: calc(100% - 120px)" placeholder="在这里输入你的名字" />
            <a-button type="primary">
              <template #icon>
                <SmileOutlined />
              </template>
              打招呼
            </a-button>
          </a-input-group>

          <a-divider />
          <a-space>
            <a-button type="primary">主要按钮</a-button>
            <a-button>默认按钮</a-button>
            <a-button type="dashed">虚线按钮</a-button>
          </a-space>
        </a-space>
      </a-card>
    </div>
  </a-config-provider>
</template>

<style scoped>
/* minimal styles only */
</style>
