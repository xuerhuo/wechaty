import { createApp } from 'vue'
import './style.css'
import App from './App.vue'

// Ant Design Vue global registration
import Antd from 'ant-design-vue'
import 'ant-design-vue/dist/reset.css'

createApp(App)
  .use(Antd)
  .mount('#app')
