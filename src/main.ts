import { createApp } from 'vue';
import { createPinia } from 'pinia';
import injectPinia from './plugins/pinia';
import Antd from 'ant-design-vue';
import ElementPlus from 'element-plus';
import 'element-plus/dist/index.css';
import App from './App.vue';
import router from './router';
import './styles/main.css';
import 'ant-design-vue/dist/reset.css';

const app = createApp(App);
const pinia = createPinia();
injectPinia(app);

app.use(router);
app.use(Antd);
app.use(ElementPlus);
app.mount('#app');

