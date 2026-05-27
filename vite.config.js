import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    proxy: {
      '/api': {
        target: 'https://www.swiggy.com',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, ''),
        configure: (proxy) => {
          proxy.on('proxyReq', (proxyReq) => {
            proxyReq.setHeader('cookie', '__SW=KKYPRZr5_UzUwm3a1IVAcKnM9RQhnxOR; _device_id=c6e18fd7-ab27-8743-cfd6-581abd0f2784; _gcl_au=1.1.711384039.1778131937; userLocation={%22lat%22:%2212.97530%22%2C%22lng%22:%2277.59100%22%2C%22address%22:%22%22%2C%22area%22:%22%22%2C%22showUserDefaultAddressHint%22:false}; fontsLoaded=1; _gid=GA1.2.1522795984.1778306441; _guest_tid=b648e293-d079-4bfb-9694-4c1e45f0a56f; _sid=ra306cb48e4-6339-4db1-98db-d2842f98e; aws-waf-token=0b0ba6a3-7a09-49b2-ab33-216954f34995:HgoAb/eatdgeAAAA:a63SNHkAfoyz27tPonGJhIKYlbIs9XZnlPcjNgEdYBtOaN1uerMX1bOXyyD2BVnZxzXN2y67fWod+gptUnxwfb+3VSCmBkFYTss+f/hQfuJsuuBbMGPRBsS5z0EZZbRSZbiPgFtDJJbOMOGQmnysX7jAVk/sRI0FOTQYQ7/T4KQ3F23OvfINvSEv8Yq18piaCrL3Y363PfNI35JPFIwQm7yjjn2X+qBJp6MJsHt69V19JsApZykR; _ga=GA1.2.1675968368.1778131937; _ga_YE38MFJRBZ=GS2.1.s1778449742$o14$g1$t1778451263$j30$l0$h0; _ga_34JYJ0BCRN=GS2.1.s1778449742$o14$g1$t1778451263$j30$l0$h0');
            proxyReq.setHeader('user-agent', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/148.0.0.0 Safari/537.36');
            proxyReq.setHeader('referer', 'https://www.swiggy.com/');
            proxyReq.setHeader('origin', 'https://www.swiggy.com');
            proxyReq.setHeader('platform', 'dweb');
            proxyReq.setHeader('content-type', 'application/json');
          });
        },
      },
    },
  },
})