/**
 * 竹林便签素材市场 · paper（便签皮肤）模板
 * ============================================================================
 * 这不是上架素材（文件名以 _ 开头，manifest 不登记，闸门不扫描）。
 * 新皮肤从它复制，把 TODO 填掉即可——下面每一条规则都对应一次真实事故。
 *
 * 【使用步骤】
 *   1. cp materials/_template.paper.js materials/抓重点3.js
 *   2. 全文替换两处命名：
 *        __bamboo_material_抓重点3   （全局变量，需与文件名一致）
 *        data-paper="抓重点3"         （css 作用域锚点）
 *   3. 用设计稿替换 preview（市场缩略图）与 css() 里的背景图
 *   4. 改 aspect-ratio（设计稿宽高比）与 .tw-card-text 的 4 个百分比（文字编辑区）
 *   5. node scripts/check-materials.js          ← 必须 exit 0 才能提交
 *
 * 【设计稿嵌入 css() 的方法】（二选一，推荐 base64，无转义陷阱）
 *   node -e 'console.log("data:image/svg+xml;base64,"+require("fs").readFileSync("design.svg").toString("base64"))'
 *   node -e 'console.log("data:image/png;base64,"+require("fs").readFileSync("design.png").toString("base64"))'
 *   把输出整行贴到下面 ::after 的 background-image 里。
 *
 * 【便签皮肤制作红线（每条都是踩过的坑）】
 *   1. 设计稿优先交付【矢量 SVG】。位图长边建议 ≥1600px——低于此值用户一放大就发虚
 *      （好好吃饭曾压到 500px、梦珑香梨曾整张被栅格成 400px，双双被投诉）。
 *      矢量 SVG 无限清晰，且文件通常更小。
 *   2. 卡片 background 必须 transparent（或不写）。写死不透明色会把整张卡打成实色底，
 *      盖掉设计图——好好吃饭曾因 background:#ffffff 看起来「没有背景」。
 *   3. .tw-card-head 必须显式 border:none。主题默认给它一条
 *      border-bottom:2px solid rgba(var(--tw-rule-rgb),.14)，而 paper 规则特异性更高，
 *      不显式清除就会在卡片底部多出一条灰线（好好吃饭事故）。
 *   4. .tw-card-edge / .tw-card-noise 必须 display:none，否则带上主题默认的齿边与噪点。
 *   5. .tw-card-text 【禁止写 font-size】。主题的字号链路是
 *        A↑A↓ 按钮 → --tw-text-zoom → --tw-fs-base → .tw-card-text{font-size:var(--tw-fs-base)}
 *      paper 规则特异性 (0,3,0) 高于基础规则 (0,1,0)，一旦写死就掐断链路，
 *      字号按钮全程无反应（好好吃饭事故）。要调大小就改 --tw-type-fs 或接受主题默认。
 *   6. 滚动条用下面的「发丝级悬停」四联，不要用 scrollbar-width:none——
 *      新版 Chromium 中它会彻底禁用滚动条，并让 ::-webkit-scrollbar 规则全部失效。
 *   7. 背景图宽高比必须与 aspect-ratio 一致。background-size:100% 100% 是强行拉伸，
 *      差超过 1% 就会看出变形（闸门 css-viewbox-aspect 会拦）。
 *   8. preview（市场缩略图）另有独立要求：根 <svg> 必须带 width="100%" height="100%"、
 *      禁止内嵌 <style> 与 class=、禁止铺满画布的不透明 <rect>、viewBox 贴合内容。
 *      详见 README「素材制作红线」。
 * ============================================================================
 */

// 文件名: 抓重点3.js  →  全局变量: __bamboo_material_抓重点3
// 版权：竹林用户专享 · 未经授权禁止使用（含个人使用）© 2026 羽鳞君 保留所有权利

const material = {
  type: 'paper',                 // 必填：paper = 便签皮肤（拖进画布新建卡片）
  name: '抓重点3',            // TODO: 市场展示名，与文件名一致

  // 市场列表缩略图（内联 SVG，零外链）。
  // 注意：这里是【缩略图】，不是卡片背景——卡片背景在 css() 的 ::after 里。
  // 根 <svg> 必须自带 width="100%" height="100%"；禁止 <style> / class= / 铺满画布的实色 rect。
  preview: `<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 313.81 277.5">
  <defs>
    <filter id="p91468-filter-1" filterUnits="userSpaceOnUse" x="70.81" y="34.5" width="245" height="245" color-interpolation-filters="sRGB">
      <feGaussianBlur in="SourceGraphic" stdDeviation="5" />
    </filter>
    <filter id="p91468-filter-2" filterUnits="userSpaceOnUse" x="34.81" y="-2" width="107" height="107" color-interpolation-filters="sRGB">
      <feGaussianBlur in="SourceGraphic" stdDeviation="5" />
    </filter>
  </defs>
  <path d="M15.33 56.868 C11.421 55.092 7.132 55.942 4.643 59.283 C1.012 64.157 0.593 71.169 1.53 76.955 C2.735 84.394 4.408 92.538 10.579 97.559 C17.444 103.146 22.328 100.312 27.316 94.367 C29.676 95.888 31.116 96.501 33.919 96.651 C43.01 97.137 47.547 95.049 55.051 90.043 C59.738 91.46 60.895 90.569 64.133 87.278 L53.598 62.81 C52.32 59.843 52.523 60.762 52.55 57.499 L52.782 29.727 C42.473 30.586 33.177 32.991 25.196 39.906 C19.527 44.817 17.546 49.86 15.33 56.868 Z" fill="#ffffff" />
  <path d="M15.33 56.868 C11.421 55.092 7.132 55.942 4.643 59.283 C1.012 64.157 0.593 71.169 1.53 76.955 C2.735 84.394 4.408 92.538 10.579 97.559 C17.444 103.146 22.328 100.312 27.316 94.367 C29.676 95.888 31.116 96.501 33.919 96.651 C43.01 97.137 47.547 95.049 55.051 90.043 C59.738 91.46 60.895 90.569 64.133 87.278 L53.598 62.81 C52.32 59.843 52.523 60.762 52.55 57.499 L52.782 29.727 C42.473 30.586 33.177 32.991 25.196 39.906 C19.527 44.817 17.546 49.86 15.33 56.868 Z" fill="#ffffff" />
  <g>
    <g>
      <path d="M99.81 43.5 L286.81 43.5 C297.852 43.5 306.81 52.457 306.81 63.5 L306.81 250.5 C306.81 261.542 297.852 270.5 286.81 270.5 L99.81 270.5 C88.767 270.5 79.81 261.542 79.81 250.5 L79.81 63.5 C79.81 52.457 88.767 43.5 99.81 43.5 Z" fill="#ffffff" />
      <path d="M56.843 20.033 C74.22 2.656 102.399 2.656 119.776 20.033 C137.153 37.41 137.153 65.589 119.776 82.966 C102.399 100.343 74.22 100.343 56.843 82.966 C39.466 65.589 39.466 37.41 56.843 20.033 Z" fill="#ffffff" />
    </g>
    <g>
      <g filter="url(#p91468-filter-1)">
        <path d="M99.81 51.5 L286.81 51.5 C293.438 51.5 298.81 56.873 298.81 63.5 L298.81 250.5 C298.81 257.127 293.438 262.5 286.81 262.5 L99.81 262.5 C93.183 262.5 87.81 257.127 87.81 250.5 L87.81 63.5 C87.81 56.873 93.183 51.5 99.81 51.5 Z" fill="#d4e9ca" />
      </g>
      <g filter="url(#p91468-filter-2)">
        <circle cx="88.31" cy="51.5" r="36.5" fill="#d4e9ca" />
      </g>
    </g>
    <circle cx="88.31" cy="51.5" r="23.092" fill="#ffffff" />
    <path transform="matrix(2.5 0 0 2.5 79.81 61)" fill="#d4e9ca" d="M3.66 -8.34Q4.344 -8.34 4.968 -8.088Q5.592 -7.836 6.012 -7.338Q6.432 -6.84 6.516 -6.156L6.54 -5.796Q6.54 -5.016 6.12 -4.488Q5.7 -3.96 5.088 -3.672Q5.784 -3.456 6.198 -2.964Q6.612 -2.472 6.648 -1.8Q6.708 -0.804 6.264 -0.084Q5.82 0.636 5.1 1.002Q4.38 1.368 3.612 1.368Q2.856 1.368 2.16 1.092Q1.464 0.816 1.032 0.264Q0.6 -0.288 0.6 -1.08Q0.6 -1.356 0.648 -1.596Q0.72 -2.016 1.062 -2.244Q1.404 -2.472 1.824 -2.472Q2.256 -2.472 2.55 -2.238Q2.844 -2.004 2.808 -1.596Q2.772 -1.236 2.772 -0.948Q2.772 -0.276 2.97 0.006Q3.168 0.288 3.612 0.288Q3.792 0.288 4.002 0.036Q4.212 -0.216 4.356 -0.69Q4.5 -1.164 4.5 -1.8Q4.5 -2.328 4.314 -2.712Q4.128 -3.096 3.54 -3.096Q3.384 -3.096 3.3 -3.084Q3.24 -3.072 3.132 -3.072Q2.844 -3.072 2.694 -3.216Q2.544 -3.36 2.544 -3.576Q2.544 -3.828 2.736 -3.978Q2.928 -4.128 3.204 -4.164Q3.816 -4.26 4.116 -4.806Q4.416 -5.352 4.416 -6Q4.416 -6.384 4.332 -6.6Q4.116 -7.26 3.612 -7.26Q3.348 -7.26 3.168 -7.092Q2.988 -6.924 2.868 -6.564Q2.76 -6.276 2.76 -5.892Q2.76 -5.736 2.772 -5.652L2.784 -5.244Q2.784 -4.848 2.484 -4.632Q2.184 -4.416 1.764 -4.416Q1.332 -4.416 0.996 -4.65Q0.66 -4.884 0.648 -5.292Q0.624 -6.276 1.044 -6.966Q1.464 -7.656 2.166 -7.998Q2.868 -8.34 3.66 -8.34ZM2.292 -5.412Q2.292 -5.64 2.13 -5.802Q1.968 -5.964 1.74 -5.964Q1.512 -5.964 1.344 -5.802Q1.176 -5.64 1.176 -5.412Q1.176 -5.184 1.344 -5.016Q1.512 -4.848 1.74 -4.848Q1.968 -4.848 2.13 -5.016Q2.292 -5.184 2.292 -5.412ZM2.292 -1.452Q2.292 -1.68 2.13 -1.842Q1.968 -2.004 1.74 -2.004Q1.512 -2.004 1.344 -1.842Q1.176 -1.68 1.176 -1.452Q1.176 -1.224 1.344 -1.056Q1.512 -0.888 1.74 -0.888Q1.968 -0.888 2.13 -1.056Q2.292 -1.224 2.292 -1.452Z" />
  </g>
  <path d="M63.156 88.832 C62.316 90.166 57.206 91.308 55.644 89.974" fill="none" stroke="#000000" stroke-width="1.632" stroke-linecap="round" stroke-linejoin="round" />
  <path d="M63.156 88.832 C62.316 90.166 57.206 91.308 55.644 89.974" fill="none" stroke="#000000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
  <path d="M15.33 56.868 C15.33 56.868 3.902 50.645 1.294 68.949 C-1.313 87.253 13.909 112.147 27.028 94.732" fill="none" stroke="#000000" stroke-width="1.632" stroke-linecap="round" stroke-linejoin="round" />
  <path d="M15.33 56.868 C15.33 56.868 3.902 50.645 1.294 68.949 C-1.313 87.253 13.909 112.147 27.028 94.732" fill="none" stroke="#000000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
  <path d="M57.098 88.492 C57.098 88.492 30.408 110.909 20.612 83.572" fill="none" stroke="#000000" stroke-width="1.632" stroke-linecap="round" stroke-linejoin="round" />
  <path d="M57.098 88.492 C57.098 88.492 30.408 110.909 20.612 83.572" fill="none" stroke="#000000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
  <path d="M50.387 29.727 C50.387 29.727 8.858 32.623 16.2 71.416" fill="none" stroke="#000000" stroke-width="1.632" stroke-linecap="round" stroke-linejoin="round" />
  <path d="M50.387 29.727 C50.387 29.727 8.858 32.623 16.2 71.416" fill="none" stroke="#000000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
  <path d="M54.484 55.691 C57.287 58.053 73.008 64.028 79.56 53.009 C85.126 43.648 78.621 37.886 73.661 37.513 C68.701 37.141 67.089 42.145 59.821 38.772 C51.291 34.813 37.406 41.65 37.406 41.65 L28.169 53.934 L40.224 64.004 L47.819 63.136 L50.446 57.676 Z" fill="#ffffff" />
  <path d="M54.484 55.691 C57.287 58.053 73.008 64.028 79.56 53.009 C85.126 43.648 78.621 37.886 73.661 37.513 C68.701 37.141 67.089 42.145 59.821 38.772 C51.291 34.813 37.406 41.65 37.406 41.65 L28.169 53.934 L40.224 64.004 L47.819 63.136 L50.446 57.676 Z" fill="#ffffff" />
  <path d="M37.406 41.65 C37.406 41.65 51.291 34.813 59.821 38.772 C67.089 42.145 68.701 37.141 73.661 37.513 C78.621 37.886 85.126 43.648 79.56 53.009 C73.008 64.028 57.287 58.053 54.484 55.691" fill="none" stroke="#000000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
  <path d="M54.484 56.662 C54.484 56.662 51.21 59.32 44.923 56.054" fill="none" stroke="#000000" stroke-width="1.632" stroke-linecap="round" stroke-linejoin="round" />
  <path d="M54.484 56.662 C54.484 56.662 51.21 59.32 44.923 56.054" fill="none" stroke="#000000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
  <path d="M49.704 58.056 C49.704 58.056 48.354 59.688 43.811 59.44" fill="none" stroke="#000000" stroke-width="1.632" stroke-linecap="round" stroke-linejoin="round" />
  <path d="M49.704 58.056 C49.704 58.056 48.354 59.688 43.811 59.44" fill="none" stroke="#000000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
  <path d="M50.387 58.761 C50.387 58.761 52.455 76.764 30.01 79.137" fill="none" stroke="#000000" stroke-width="1.632" stroke-linecap="round" stroke-linejoin="round" />
  <path d="M50.387 58.761 C50.387 58.761 52.455 76.764 30.01 79.137" fill="none" stroke="#000000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
  <path d="M26.001 94.732 C26.001 94.732 21.658 94.732 19.082 89.7" fill="none" stroke="#000000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
</svg>`,

  // 注入到 .tw-card[data-paper="抓重点3"] 的 CSS（作用域隔离，不会污染其他素材）
  css() {
    return `
      .tw-card[data-paper="抓重点3"]{
        background:transparent;                 /* 必须透明：背景交给设计图，别盖掉它 */
        box-shadow:none;
        border:none;
        aspect-ratio: 313.81 / 277.5;                /* TODO: 设计稿宽高比，须与背景图一致 */
        --rice-paper:transparent;               /* 纸底色；若设计本身是不透明纸才改 */
        --ink-dark:#2e7d32;                     /* 主墨色（正文）*/
        --ink-pale:#8c857c;                     /* 淡墨（标题等弱信息）*/
        --tw-rule-rgb:140,133,124;              /* 分隔线 RGB 三元组，与 --ink-pale 同色 */
        --edge-distort:0;
        --noise:0;
      }
      /* 齿边与噪点元素：不隐藏会带上主题默认装饰 */
      .tw-card[data-paper="抓重点3"] .tw-card-edge,
      .tw-card[data-paper="抓重点3"] .tw-card-noise{display:none;}
      /* 卡片主体：display:block 覆盖主题的 flex 布局，color 供正文继承 */
      .tw-card[data-paper="抓重点3"] .tw-card-main{
        background:transparent; color:#2e7d32; position:relative; height:100%; padding:0; display:block;
      }
      /* 主题自带的标题栏：本设计自带标题，隐藏掉 */
      .tw-card[data-paper="抓重点3"] .tw-card-title{ visibility:hidden; }
      /* 交互层铺满卡片；border:none 是关键——清掉主题默认的 2px 下边框，否则卡片底部多一条灰线 */
      .tw-card[data-paper="抓重点3"] .tw-card-head{
        position:absolute; inset:0; border:none; padding:0; margin:0; z-index:1;
      }
      /* ── 文字编辑区：4 个百分比定义「用户能输入文字」的范围 ──
         top/left/right/bottom 都是相对于卡片。建议先用设计稿量出可写字块的位置。
         这里【不要写 font-size】——字号由主题 var(--tw-fs-base) 联动 A↑A↓ 按钮，
         paper 规则特异性更高，写死即使字号调节失效。 */
      .tw-card[data-paper="抓重点3"] .tw-card-text{
        position:absolute; top:30.0%; left:32.91%; right:8.83%; bottom:10.0%;
        color:#2e7d32; z-index:2; overflow:auto;
        /* 不要写 text-align：全局 .tw-card-text 已设 justify（两端对齐），
           皮肤规则特异性更高，写死 left/center 会顶掉它 —— 生活渐变四款就是这样踩的。 */
      }
      /* ── 发丝级悬停滚动条 ──
         默认完全隐形（轨道与滑块皆透明），鼠标悬停卡片时才浮现 3px 淡墨滑块。
         既有「还有更多内容」的提示，又不破坏设计。勿改 scrollbar-width:none。 */
      .tw-card[data-paper="抓重点3"] .tw-card-text::-webkit-scrollbar{width:3px;height:3px;}
      .tw-card[data-paper="抓重点3"] .tw-card-text::-webkit-scrollbar-track{background:transparent;}
      .tw-card[data-paper="抓重点3"] .tw-card-text::-webkit-scrollbar-thumb{background:transparent;border-radius:2px;}
      .tw-card[data-paper="抓重点3"]:hover .tw-card-text::-webkit-scrollbar-thumb{background:rgba(35,24,21,0.12);}
      /* ── 设计图（卡片背景）──
         TODO: 用上面的命令生成 data-URI 整行替换。
         优先矢量 SVG（无限清晰）；若只有位图，长边务必 ≥1600px。
         background-size:100% 100% 会拉伸，故背景图宽高比必须与 aspect-ratio 一致。 */
      .tw-card[data-paper="抓重点3"] .tw-card-main::after{
        content:''; position:absolute; inset:0; pointer-events:none; z-index:0;
        background-image:url("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIHZpZXdCb3g9IjAgMCAzMTMuODEgMjc3LjUiPjxkZWZzPjxmaWx0ZXIgaWQ9InA5MTQ2OC1maWx0ZXItMSIgZmlsdGVyVW5pdHM9InVzZXJTcGFjZU9uVXNlIiB4PSI3MC44MSIgeT0iMzQuNSIgd2lkdGg9IjI0NSIgaGVpZ2h0PSIyNDUiIGNvbG9yLWludGVycG9sYXRpb24tZmlsdGVycz0ic1JHQiI+PGZlR2F1c3NpYW5CbHVyIGluPSJTb3VyY2VHcmFwaGljIiBzdGREZXZpYXRpb249IjUiIC8+PC9maWx0ZXI+PGZpbHRlciBpZD0icDkxNDY4LWZpbHRlci0yIiBmaWx0ZXJVbml0cz0idXNlclNwYWNlT25Vc2UiIHg9IjM0LjgxIiB5PSItMiIgd2lkdGg9IjEwNyIgaGVpZ2h0PSIxMDciIGNvbG9yLWludGVycG9sYXRpb24tZmlsdGVycz0ic1JHQiI+PGZlR2F1c3NpYW5CbHVyIGluPSJTb3VyY2VHcmFwaGljIiBzdGREZXZpYXRpb249IjUiIC8+PC9maWx0ZXI+PC9kZWZzPjxnPjxnPjxwYXRoIGQ9Ik05OS44MSA0My41IEwyODYuODEgNDMuNSBDMjk3Ljg1MiA0My41IDMwNi44MSA1Mi40NTcgMzA2LjgxIDYzLjUgTDMwNi44MSAyNTAuNSBDMzA2LjgxIDI2MS41NDIgMjk3Ljg1MiAyNzAuNSAyODYuODEgMjcwLjUgTDk5LjgxIDI3MC41IEM4OC43NjcgMjcwLjUgNzkuODEgMjYxLjU0MiA3OS44MSAyNTAuNSBMNzkuODEgNjMuNSBDNzkuODEgNTIuNDU3IDg4Ljc2NyA0My41IDk5LjgxIDQzLjUgWiIgZmlsbD0iI2ZmZmZmZiIgLz48cGF0aCBkPSJNNTYuODQzIDIwLjAzMyBDNzQuMjIgMi42NTYgMTAyLjM5OSAyLjY1NiAxMTkuNzc2IDIwLjAzMyBDMTM3LjE1MyAzNy40MSAxMzcuMTUzIDY1LjU4OSAxMTkuNzc2IDgyLjk2NiBDMTAyLjM5OSAxMDAuMzQzIDc0LjIyIDEwMC4zNDMgNTYuODQzIDgyLjk2NiBDMzkuNDY2IDY1LjU4OSAzOS40NjYgMzcuNDEgNTYuODQzIDIwLjAzMyBaIiBmaWxsPSIjZmZmZmZmIiAvPjwvZz48Zz48ZyBmaWx0ZXI9InVybCgjcDkxNDY4LWZpbHRlci0xKSI+PHBhdGggZD0iTTk5LjgxIDUxLjUgTDI4Ni44MSA1MS41IEMyOTMuNDM4IDUxLjUgMjk4LjgxIDU2Ljg3MyAyOTguODEgNjMuNSBMMjk4LjgxIDI1MC41IEMyOTguODEgMjU3LjEyNyAyOTMuNDM4IDI2Mi41IDI4Ni44MSAyNjIuNSBMOTkuODEgMjYyLjUgQzkzLjE4MyAyNjIuNSA4Ny44MSAyNTcuMTI3IDg3LjgxIDI1MC41IEw4Ny44MSA2My41IEM4Ny44MSA1Ni44NzMgOTMuMTgzIDUxLjUgOTkuODEgNTEuNSBaIiBmaWxsPSIjZDRlOWNhIiAvPjwvZz48ZyBmaWx0ZXI9InVybCgjcDkxNDY4LWZpbHRlci0yKSI+PGNpcmNsZSBjeD0iODguMzEiIGN5PSI1MS41IiByPSIzNi41IiBmaWxsPSIjZDRlOWNhIiAvPjwvZz48L2c+PGNpcmNsZSBjeD0iODguMzEiIGN5PSI1MS41IiByPSIyMy4wOTIiIGZpbGw9IiNmZmZmZmYiIC8+PHBhdGggdHJhbnNmb3JtPSJtYXRyaXgoMi41IDAgMCAyLjUgNzkuODEgNjEpIiBmaWxsPSIjZDRlOWNhIiBkPSJNMy42NiAtOC4zNFE0LjM0NCAtOC4zNCA0Ljk2OCAtOC4wODhRNS41OTIgLTcuODM2IDYuMDEyIC03LjMzOFE2LjQzMiAtNi44NCA2LjUxNiAtNi4xNTZMNi41NCAtNS43OTZRNi41NCAtNS4wMTYgNi4xMiAtNC40ODhRNS43IC0zLjk2IDUuMDg4IC0zLjY3MlE1Ljc4NCAtMy40NTYgNi4xOTggLTIuOTY0UTYuNjEyIC0yLjQ3MiA2LjY0OCAtMS44UTYuNzA4IC0wLjgwNCA2LjI2NCAtMC4wODRRNS44MiAwLjYzNiA1LjEgMS4wMDJRNC4zOCAxLjM2OCAzLjYxMiAxLjM2OFEyLjg1NiAxLjM2OCAyLjE2IDEuMDkyUTEuNDY0IDAuODE2IDEuMDMyIDAuMjY0UTAuNiAtMC4yODggMC42IC0xLjA4UTAuNiAtMS4zNTYgMC42NDggLTEuNTk2UTAuNzIgLTIuMDE2IDEuMDYyIC0yLjI0NFExLjQwNCAtMi40NzIgMS44MjQgLTIuNDcyUTIuMjU2IC0yLjQ3MiAyLjU1IC0yLjIzOFEyLjg0NCAtMi4wMDQgMi44MDggLTEuNTk2UTIuNzcyIC0xLjIzNiAyLjc3MiAtMC45NDhRMi43NzIgLTAuMjc2IDIuOTcgMC4wMDZRMy4xNjggMC4yODggMy42MTIgMC4yODhRMy43OTIgMC4yODggNC4wMDIgMC4wMzZRNC4yMTIgLTAuMjE2IDQuMzU2IC0wLjY5UTQuNSAtMS4xNjQgNC41IC0xLjhRNC41IC0yLjMyOCA0LjMxNCAtMi43MTJRNC4xMjggLTMuMDk2IDMuNTQgLTMuMDk2UTMuMzg0IC0zLjA5NiAzLjMgLTMuMDg0UTMuMjQgLTMuMDcyIDMuMTMyIC0zLjA3MlEyLjg0NCAtMy4wNzIgMi42OTQgLTMuMjE2UTIuNTQ0IC0zLjM2IDIuNTQ0IC0zLjU3NlEyLjU0NCAtMy44MjggMi43MzYgLTMuOTc4UTIuOTI4IC00LjEyOCAzLjIwNCAtNC4xNjRRMy44MTYgLTQuMjYgNC4xMTYgLTQuODA2UTQuNDE2IC01LjM1MiA0LjQxNiAtNlE0LjQxNiAtNi4zODQgNC4zMzIgLTYuNlE0LjExNiAtNy4yNiAzLjYxMiAtNy4yNlEzLjM0OCAtNy4yNiAzLjE2OCAtNy4wOTJRMi45ODggLTYuOTI0IDIuODY4IC02LjU2NFEyLjc2IC02LjI3NiAyLjc2IC01Ljg5MlEyLjc2IC01LjczNiAyLjc3MiAtNS42NTJMMi43ODQgLTUuMjQ0UTIuNzg0IC00Ljg0OCAyLjQ4NCAtNC42MzJRMi4xODQgLTQuNDE2IDEuNzY0IC00LjQxNlExLjMzMiAtNC40MTYgMC45OTYgLTQuNjVRMC42NiAtNC44ODQgMC42NDggLTUuMjkyUTAuNjI0IC02LjI3NiAxLjA0NCAtNi45NjZRMS40NjQgLTcuNjU2IDIuMTY2IC03Ljk5OFEyLjg2OCAtOC4zNCAzLjY2IC04LjM0Wk0yLjI5MiAtNS40MTJRMi4yOTIgLTUuNjQgMi4xMyAtNS44MDJRMS45NjggLTUuOTY0IDEuNzQgLTUuOTY0UTEuNTEyIC01Ljk2NCAxLjM0NCAtNS44MDJRMS4xNzYgLTUuNjQgMS4xNzYgLTUuNDEyUTEuMTc2IC01LjE4NCAxLjM0NCAtNS4wMTZRMS41MTIgLTQuODQ4IDEuNzQgLTQuODQ4UTEuOTY4IC00Ljg0OCAyLjEzIC01LjAxNlEyLjI5MiAtNS4xODQgMi4yOTIgLTUuNDEyWk0yLjI5MiAtMS40NTJRMi4yOTIgLTEuNjggMi4xMyAtMS44NDJRMS45NjggLTIuMDA0IDEuNzQgLTIuMDA0UTEuNTEyIC0yLjAwNCAxLjM0NCAtMS44NDJRMS4xNzYgLTEuNjggMS4xNzYgLTEuNDUyUTEuMTc2IC0xLjIyNCAxLjM0NCAtMS4wNTZRMS41MTIgLTAuODg4IDEuNzQgLTAuODg4UTEuOTY4IC0wLjg4OCAyLjEzIC0xLjA1NlEyLjI5MiAtMS4yMjQgMi4yOTIgLTEuNDUyWiIgLz48L2c+PC9zdmc+");
        background-size:100% 100%; background-repeat:no-repeat; background-position:center;
      }
      /* ── 「抓」手部动效层 ──
         作者把「手」（掌 + 指 + 速写线）画在气泡左侧的留白里，默认收着不显示：
         只有真正拖动时才探手：CardInteractions 在 pointerdown 先挂 .dragging，
         产生位移后才往 style 写 --tw-drag-x/y，所以用「.dragging + [style*=--tw-drag-x]」双条件门控
         （按下没动不触发，避免点选便签时闪一下手）；此时手从左侧探出「抓住」气泡左缘，
         轻拽两下，松手两个条件都摘掉即淡出归位。
         手分两层夹住底图——掌（.tw-card-main::before，z-index:0，排在 ::after 之前）在下、
         指与速写线（.tw-card::after，z-index:1）在上，复刻设计稿「掌 → 气泡 → 指」的叠放次序
         （底图里标号圆的粉色柔光会漫到掌上，掌若压在上层那层粉晕就没了）。
         支点 transform-origin 落在左下的手腕 (3% 36%)，整只手绕腕轻摆，指尖贴着气泡左缘晃动。
         只动 transform/opacity（合成层属性），拖动期不掉帧；不做 drop-shadow（拖动时主题会 filter:none）。 */
      .tw-card[data-paper="抓重点3"] .tw-card-main::before,
      .tw-card[data-paper="抓重点3"]::after{
        content:''; position:absolute; inset:0; pointer-events:none;
        background-size:100% 100%; background-repeat:no-repeat; background-position:center;
        opacity:0; transform-origin:3% 36%;
        transition:opacity .16s ease;
      }
      .tw-card[data-paper="抓重点3"] .tw-card-main::before{
        z-index:0;
        background-image:url("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIHZpZXdCb3g9IjAgMCAzMTMuODEgMjc3LjUiPjxwYXRoIGQ9Ik0xNS4zMyA1Ni44NjggQzExLjQyMSA1NS4wOTIgNy4xMzIgNTUuOTQyIDQuNjQzIDU5LjI4MyBDMS4wMTIgNjQuMTU3IDAuNTkzIDcxLjE2OSAxLjUzIDc2Ljk1NSBDMi43MzUgODQuMzk0IDQuNDA4IDkyLjUzOCAxMC41NzkgOTcuNTU5IEMxNy40NDQgMTAzLjE0NiAyMi4zMjggMTAwLjMxMiAyNy4zMTYgOTQuMzY3IEMyOS42NzYgOTUuODg4IDMxLjExNiA5Ni41MDEgMzMuOTE5IDk2LjY1MSBDNDMuMDEgOTcuMTM3IDQ3LjU0NyA5NS4wNDkgNTUuMDUxIDkwLjA0MyBDNTkuNzM4IDkxLjQ2IDYwLjg5NSA5MC41NjkgNjQuMTMzIDg3LjI3OCBMNTMuNTk4IDYyLjgxIEM1Mi4zMiA1OS44NDMgNTIuNTIzIDYwLjc2MiA1Mi41NSA1Ny40OTkgTDUyLjc4MiAyOS43MjcgQzQyLjQ3MyAzMC41ODYgMzMuMTc3IDMyLjk5MSAyNS4xOTYgMzkuOTA2IEMxOS41MjcgNDQuODE3IDE3LjU0NiA0OS44NiAxNS4zMyA1Ni44NjggWiIgZmlsbD0iI2ZmZmZmZiIgLz48cGF0aCBkPSJNMTUuMzMgNTYuODY4IEMxMS40MjEgNTUuMDkyIDcuMTMyIDU1Ljk0MiA0LjY0MyA1OS4yODMgQzEuMDEyIDY0LjE1NyAwLjU5MyA3MS4xNjkgMS41MyA3Ni45NTUgQzIuNzM1IDg0LjM5NCA0LjQwOCA5Mi41MzggMTAuNTc5IDk3LjU1OSBDMTcuNDQ0IDEwMy4xNDYgMjIuMzI4IDEwMC4zMTIgMjcuMzE2IDk0LjM2NyBDMjkuNjc2IDk1Ljg4OCAzMS4xMTYgOTYuNTAxIDMzLjkxOSA5Ni42NTEgQzQzLjAxIDk3LjEzNyA0Ny41NDcgOTUuMDQ5IDU1LjA1MSA5MC4wNDMgQzU5LjczOCA5MS40NiA2MC44OTUgOTAuNTY5IDY0LjEzMyA4Ny4yNzggTDUzLjU5OCA2Mi44MSBDNTIuMzIgNTkuODQzIDUyLjUyMyA2MC43NjIgNTIuNTUgNTcuNDk5IEw1Mi43ODIgMjkuNzI3IEM0Mi40NzMgMzAuNTg2IDMzLjE3NyAzMi45OTEgMjUuMTk2IDM5LjkwNiBDMTkuNTI3IDQ0LjgxNyAxNy41NDYgNDkuODYgMTUuMzMgNTYuODY4IFoiIGZpbGw9IiNmZmZmZmYiIC8+PC9zdmc+");
      }
      .tw-card[data-paper="抓重点3"]::after{
        z-index:1;
        background-image:url("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIHZpZXdCb3g9IjAgMCAzMTMuODEgMjc3LjUiPjxwYXRoIGQ9Ik02My4xNTYgODguODMyIEM2Mi4zMTYgOTAuMTY2IDU3LjIwNiA5MS4zMDggNTUuNjQ0IDg5Ljk3NCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMDAwMDAwIiBzdHJva2Utd2lkdGg9IjEuNjMyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIC8+PHBhdGggZD0iTTYzLjE1NiA4OC44MzIgQzYyLjMxNiA5MC4xNjYgNTcuMjA2IDkxLjMwOCA1NS42NDQgODkuOTc0IiBmaWxsPSJub25lIiBzdHJva2U9IiMwMDAwMDAiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiAvPjxwYXRoIGQ9Ik0xNS4zMyA1Ni44NjggQzE1LjMzIDU2Ljg2OCAzLjkwMiA1MC42NDUgMS4yOTQgNjguOTQ5IEMtMS4zMTMgODcuMjUzIDEzLjkwOSAxMTIuMTQ3IDI3LjAyOCA5NC43MzIiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzAwMDAwMCIgc3Ryb2tlLXdpZHRoPSIxLjYzMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiAvPjxwYXRoIGQ9Ik0xNS4zMyA1Ni44NjggQzE1LjMzIDU2Ljg2OCAzLjkwMiA1MC42NDUgMS4yOTQgNjguOTQ5IEMtMS4zMTMgODcuMjUzIDEzLjkwOSAxMTIuMTQ3IDI3LjAyOCA5NC43MzIiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzAwMDAwMCIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIC8+PHBhdGggZD0iTTU3LjA5OCA4OC40OTIgQzU3LjA5OCA4OC40OTIgMzAuNDA4IDExMC45MDkgMjAuNjEyIDgzLjU3MiIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMDAwMDAwIiBzdHJva2Utd2lkdGg9IjEuNjMyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIC8+PHBhdGggZD0iTTU3LjA5OCA4OC40OTIgQzU3LjA5OCA4OC40OTIgMzAuNDA4IDExMC45MDkgMjAuNjEyIDgzLjU3MiIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMDAwMDAwIiBzdHJva2Utd2lkdGg9IjIiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgLz48cGF0aCBkPSJNNTAuMzg3IDI5LjcyNyBDNTAuMzg3IDI5LjcyNyA4Ljg1OCAzMi42MjMgMTYuMiA3MS40MTYiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzAwMDAwMCIgc3Ryb2tlLXdpZHRoPSIxLjYzMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiAvPjxwYXRoIGQ9Ik01MC4zODcgMjkuNzI3IEM1MC4zODcgMjkuNzI3IDguODU4IDMyLjYyMyAxNi4yIDcxLjQxNiIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMDAwMDAwIiBzdHJva2Utd2lkdGg9IjIiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgLz48cGF0aCBkPSJNNTQuNDg0IDU1LjY5MSBDNTcuMjg3IDU4LjA1MyA3My4wMDggNjQuMDI4IDc5LjU2IDUzLjAwOSBDODUuMTI2IDQzLjY0OCA3OC42MjEgMzcuODg2IDczLjY2MSAzNy41MTMgQzY4LjcwMSAzNy4xNDEgNjcuMDg5IDQyLjE0NSA1OS44MjEgMzguNzcyIEM1MS4yOTEgMzQuODEzIDM3LjQwNiA0MS42NSAzNy40MDYgNDEuNjUgTDI4LjE2OSA1My45MzQgTDQwLjIyNCA2NC4wMDQgTDQ3LjgxOSA2My4xMzYgTDUwLjQ0NiA1Ny42NzYgWiIgZmlsbD0iI2ZmZmZmZiIgLz48cGF0aCBkPSJNNTQuNDg0IDU1LjY5MSBDNTcuMjg3IDU4LjA1MyA3My4wMDggNjQuMDI4IDc5LjU2IDUzLjAwOSBDODUuMTI2IDQzLjY0OCA3OC42MjEgMzcuODg2IDczLjY2MSAzNy41MTMgQzY4LjcwMSAzNy4xNDEgNjcuMDg5IDQyLjE0NSA1OS44MjEgMzguNzcyIEM1MS4yOTEgMzQuODEzIDM3LjQwNiA0MS42NSAzNy40MDYgNDEuNjUgTDI4LjE2OSA1My45MzQgTDQwLjIyNCA2NC4wMDQgTDQ3LjgxOSA2My4xMzYgTDUwLjQ0NiA1Ny42NzYgWiIgZmlsbD0iI2ZmZmZmZiIgLz48cGF0aCBkPSJNMzcuNDA2IDQxLjY1IEMzNy40MDYgNDEuNjUgNTEuMjkxIDM0LjgxMyA1OS44MjEgMzguNzcyIEM2Ny4wODkgNDIuMTQ1IDY4LjcwMSAzNy4xNDEgNzMuNjYxIDM3LjUxMyBDNzguNjIxIDM3Ljg4NiA4NS4xMjYgNDMuNjQ4IDc5LjU2IDUzLjAwOSBDNzMuMDA4IDY0LjAyOCA1Ny4yODcgNTguMDUzIDU0LjQ4NCA1NS42OTEiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzAwMDAwMCIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIC8+PHBhdGggZD0iTTU0LjQ4NCA1Ni42NjIgQzU0LjQ4NCA1Ni42NjIgNTEuMjEgNTkuMzIgNDQuOTIzIDU2LjA1NCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMDAwMDAwIiBzdHJva2Utd2lkdGg9IjEuNjMyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIC8+PHBhdGggZD0iTTU0LjQ4NCA1Ni42NjIgQzU0LjQ4NCA1Ni42NjIgNTEuMjEgNTkuMzIgNDQuOTIzIDU2LjA1NCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMDAwMDAwIiBzdHJva2Utd2lkdGg9IjIiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgLz48cGF0aCBkPSJNNDkuNzA0IDU4LjA1NiBDNDkuNzA0IDU4LjA1NiA0OC4zNTQgNTkuNjg4IDQzLjgxMSA1OS40NCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMDAwMDAwIiBzdHJva2Utd2lkdGg9IjEuNjMyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIC8+PHBhdGggZD0iTTQ5LjcwNCA1OC4wNTYgQzQ5LjcwNCA1OC4wNTYgNDguMzU0IDU5LjY4OCA0My44MTEgNTkuNDQiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzAwMDAwMCIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIC8+PHBhdGggZD0iTTUwLjM4NyA1OC43NjEgQzUwLjM4NyA1OC43NjEgNTIuNDU1IDc2Ljc2NCAzMC4wMSA3OS4xMzciIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzAwMDAwMCIgc3Ryb2tlLXdpZHRoPSIxLjYzMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiAvPjxwYXRoIGQ9Ik01MC4zODcgNTguNzYxIEM1MC4zODcgNTguNzYxIDUyLjQ1NSA3Ni43NjQgMzAuMDEgNzkuMTM3IiBmaWxsPSJub25lIiBzdHJva2U9IiMwMDAwMDAiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiAvPjxwYXRoIGQ9Ik0yNi4wMDEgOTQuNzMyIEMyNi4wMDEgOTQuNzMyIDIxLjY1OCA5NC43MzIgMTkuMDgyIDg5LjciIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzAwMDAwMCIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIC8+PC9zdmc+");
      }
      @keyframes bm-zzd-grab{
        0%   { opacity:0; transform:translate(-3.2%, 2.4%) rotate(-9deg) scale(.9);
                animation-timing-function:cubic-bezier(.2,.9,.28,1); }
        62%  { opacity:1; transform:translate(.5%, -.4%) rotate(2.6deg) scale(1.045);
                animation-timing-function:ease-in-out; }
        100% { opacity:1; transform:translate(0, 0) rotate(0deg) scale(1); }
      }
      @keyframes bm-zzd-tug{
        0%, 100% { transform:rotate(0deg) translateY(0); }
        25%      { transform:rotate(-1.7deg) translateY(-.4%); }
        75%      { transform:rotate(1.5deg) translateY(.4%); }
      }
      /* 仅在「真正拖动」时探手：按下不动不会触发手（只点选一下不该闪手）。
         CardInteractions 按下即挂 .dragging，位移真正产生后才往 style 写 --tw-drag-x/y，
         所以用 [style*="--tw-drag-x"] 当「已开始拖动」的信号；松手两个条件都摘掉即淡出归位。 */
      .tw-card[data-paper="抓重点3"].dragging[style*="--tw-drag-x"] .tw-card-main::before,
      .tw-card[data-paper="抓重点3"].dragging[style*="--tw-drag-x"]::after{
        opacity:1;
        animation:bm-zzd-grab .36s linear 1 both, bm-zzd-tug 2.6s ease-in-out .36s infinite;
      }
      `;
  },

  // paper 用：返回贴纸 DOM（本模板用 preview 作占位，按需改为 render() 自有结构）
  render() {
    return `<div class="bm-sticker-抓重点3"><div class="bm-sticker-inner">${this.preview}</div></div>`;
  },
};

window.__bamboo_material_抓重点3 = material;
