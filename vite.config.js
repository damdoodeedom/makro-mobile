import {defineConfig} from 'vite';
import {VitePWA} from 'vite-plugin-pwa';
export default defineConfig({plugins:[VitePWA({registerType:'autoUpdate',manifest:{name:'Makro Payment Tracker',short_name:'Makro Pay',description:'ติดตามยอดซื้อและจ่ายคืน Makro',theme_color:'#075c4b',background_color:'#f3f7f5',display:'standalone',start_url:'/',icons:[{src:'/icon.svg',sizes:'any',type:'image/svg+xml',purpose:'any maskable'}]}})]});
