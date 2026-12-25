/**
 * 竹林便签素材市场 · paper（便签皮肤）模板
 * ============================================================================
 * 这不是上架素材（文件名以 _ 开头，manifest 不登记，闸门不扫描）。
 * 新皮肤从它复制，把 TODO 填掉即可——下面每一条规则都对应一次真实事故。
 *
 * 【使用步骤】
 *   1. cp materials/_template.paper.js materials/抓重点2.js
 *   2. 全文替换两处命名：
 *        __bamboo_material_抓重点2   （全局变量，需与文件名一致）
 *        data-paper="抓重点2"         （css 作用域锚点）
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

// 文件名: 抓重点2.js  →  全局变量: __bamboo_material_抓重点2
// 版权：竹林用户专享 · 未经授权禁止使用（含个人使用）© 2026 羽鳞君 保留所有权利

const material = {
  type: 'paper',                 // 必填：paper = 便签皮肤（拖进画布新建卡片）
  name: '抓重点2',            // TODO: 市场展示名，与文件名一致

  // 市场列表缩略图（内联 SVG，零外链）。
  // 注意：这里是【缩略图】，不是卡片背景——卡片背景在 css() 的 ::after 里。
  // 根 <svg> 必须自带 width="100%" height="100%"；禁止 <style> / class= / 铺满画布的实色 rect。
  preview: `<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 314.897 277.5">
  <defs>
    <filter id="p91467-filter-1" filterUnits="userSpaceOnUse" x="71.897" y="34.5" width="245" height="245" color-interpolation-filters="sRGB">
      <feGaussianBlur in="SourceGraphic" stdDeviation="5" />
    </filter>
    <filter id="p91467-filter-2" filterUnits="userSpaceOnUse" x="35.897" y="-2" width="107" height="107" color-interpolation-filters="sRGB">
      <feGaussianBlur in="SourceGraphic" stdDeviation="5" />
    </filter>
  </defs>
  <path d="M15.33 56.868 C11.421 55.092 7.132 55.942 4.643 59.283 C1.012 64.157 0.593 71.169 1.53 76.955 C2.735 84.394 4.408 92.538 10.579 97.559 C17.444 103.146 22.328 100.312 27.316 94.367 C29.676 95.888 31.116 96.501 33.919 96.651 C43.01 97.137 47.547 95.049 55.051 90.043 C59.738 91.46 60.895 90.569 64.133 87.278 L53.598 62.81 C52.32 59.843 52.523 60.762 52.55 57.499 L52.782 29.727 C42.473 30.586 33.177 32.991 25.196 39.906 C19.527 44.817 17.546 49.86 15.33 56.868 Z" fill="#ffffff" />
  <path d="M15.33 56.868 C11.421 55.092 7.132 55.942 4.643 59.283 C1.012 64.157 0.593 71.169 1.53 76.955 C2.735 84.394 4.408 92.538 10.579 97.559 C17.444 103.146 22.328 100.312 27.316 94.367 C29.676 95.888 31.116 96.501 33.919 96.651 C43.01 97.137 47.547 95.049 55.051 90.043 C59.738 91.46 60.895 90.569 64.133 87.278 L53.598 62.81 C52.32 59.843 52.523 60.762 52.55 57.499 L52.782 29.727 C42.473 30.586 33.177 32.991 25.196 39.906 C19.527 44.817 17.546 49.86 15.33 56.868 Z" fill="#ffffff" />
  <g>
    <g>
      <path d="M100.896 43.5 L287.896 43.5 C298.939 43.5 307.896 52.457 307.896 63.5 L307.896 250.5 C307.896 261.542 298.939 270.5 287.896 270.5 L100.896 270.5 C89.853 270.5 80.896 261.542 80.896 250.5 L80.896 63.5 C80.896 52.457 89.853 43.5 100.896 43.5 Z" fill="#ffffff" />
      <path d="M57.93 20.033 C75.307 2.656 103.485 2.656 120.863 20.033 C138.24 37.41 138.24 65.589 120.863 82.966 C103.485 100.343 75.307 100.343 57.93 82.966 C40.553 65.589 40.553 37.41 57.93 20.033 Z" fill="#ffffff" />
    </g>
    <g>
      <g filter="url(#p91467-filter-1)">
        <path d="M100.897 51.5 L287.897 51.5 C294.524 51.5 299.897 56.873 299.897 63.5 L299.897 250.5 C299.897 257.127 294.524 262.5 287.897 262.5 L100.897 262.5 C94.269 262.5 88.897 257.127 88.897 250.5 L88.897 63.5 C88.897 56.873 94.269 51.5 100.897 51.5 Z" fill="#75d6ff" />
      </g>
      <g filter="url(#p91467-filter-2)">
        <circle cx="89.397" cy="51.5" r="36.5" fill="#75d6ff" />
      </g>
    </g>
    <circle cx="89.397" cy="51.5" r="23.092" fill="#ffffff" />
    <path transform="matrix(2.5 0 0 2.5 80.897 61)" fill="#75d6ff" d="M0.864 -5.664Q0.864 -6.576 1.29 -7.212Q1.716 -7.848 2.4 -8.154Q3.084 -8.46 3.84 -8.46Q4.536 -8.46 5.13 -8.202Q5.724 -7.944 6.036 -7.488Q6.36 -6.996 6.36 -6.336Q6.36 -5.556 5.946 -4.62Q5.532 -3.684 4.992 -2.862Q4.452 -2.04 3.66 -0.96L2.964 0.024L5.748 -0.336Q6.06 -0.384 6.264 -0.192Q6.468 0 6.468 0.264Q6.468 0.492 6.3 0.66Q6.132 0.828 5.796 0.876L2.172 1.308Q1.86 1.332 1.752 1.332Q0.6 1.332 0.6 0.42Q0.6 -0.432 1.572 -1.836L2.34 -2.916Q3.372 -4.332 3.894 -5.214Q4.416 -6.096 4.416 -6.756Q4.416 -6.84 4.392 -7.008Q4.344 -7.212 4.17 -7.332Q3.996 -7.452 3.78 -7.452Q3.456 -7.452 3.21 -7.182Q2.964 -6.912 2.964 -6.384Q2.964 -6.18 3.024 -5.856Q3.06 -5.676 3.06 -5.508Q3.06 -4.992 2.736 -4.716Q2.412 -4.44 1.968 -4.44Q1.56 -4.44 1.242 -4.662Q0.924 -4.884 0.888 -5.256Q0.864 -5.544 0.864 -5.664ZM2.532 -5.412Q2.532 -5.64 2.37 -5.802Q2.208 -5.964 1.98 -5.964Q1.752 -5.964 1.584 -5.802Q1.416 -5.64 1.416 -5.412Q1.416 -5.184 1.584 -5.016Q1.752 -4.848 1.98 -4.848Q2.208 -4.848 2.37 -5.016Q2.532 -5.184 2.532 -5.412Z" />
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

  // 注入到 .tw-card[data-paper="抓重点2"] 的 CSS（作用域隔离，不会污染其他素材）
  css() {
    return `
      .tw-card[data-paper="抓重点2"]{
        background:transparent;                 /* 必须透明：背景交给设计图，别盖掉它 */
        box-shadow:none;
        border:none;
        aspect-ratio: 314.897 / 277.5;                /* TODO: 设计稿宽高比，须与背景图一致 */
        --rice-paper:transparent;               /* 纸底色；若设计本身是不透明纸才改 */
        --ink-dark:#1971c2;                     /* 主墨色（正文）*/
        --ink-pale:#8c857c;                     /* 淡墨（标题等弱信息）*/
        --tw-rule-rgb:140,133,124;              /* 分隔线 RGB 三元组，与 --ink-pale 同色 */
        --edge-distort:0;
        --noise:0;
      }
      /* 齿边与噪点元素：不隐藏会带上主题默认装饰 */
      .tw-card[data-paper="抓重点2"] .tw-card-edge,
      .tw-card[data-paper="抓重点2"] .tw-card-noise{display:none;}
      /* 卡片主体：display:block 覆盖主题的 flex 布局，color 供正文继承 */
      .tw-card[data-paper="抓重点2"] .tw-card-main{
        background:transparent; color:#1971c2; position:relative; height:100%; padding:0; display:block;
      }
      /* 主题自带的标题栏：本设计自带标题，隐藏掉 */
      .tw-card[data-paper="抓重点2"] .tw-card-title{ visibility:hidden; }
      /* 交互层铺满卡片；border:none 是关键——清掉主题默认的 2px 下边框，否则卡片底部多一条灰线 */
      .tw-card[data-paper="抓重点2"] .tw-card-head{
        position:absolute; inset:0; border:none; padding:0; margin:0; z-index:1;
      }
      /* ── 文字编辑区：4 个百分比定义「用户能输入文字」的范围 ──
         top/left/right/bottom 都是相对于卡片。建议先用设计稿量出可写字块的位置。
         这里【不要写 font-size】——字号由主题 var(--tw-fs-base) 联动 A↑A↓ 按钮，
         paper 规则特异性更高，写死即使字号调节失效。 */
      .tw-card[data-paper="抓重点2"] .tw-card-text{
        position:absolute; top:30.0%; left:33.15%; right:8.8%; bottom:10.0%;
        color:#1971c2; z-index:2; overflow:auto;
        /* 不要写 text-align：全局 .tw-card-text 已设 justify（两端对齐），
           皮肤规则特异性更高，写死 left/center 会顶掉它 —— 生活渐变四款就是这样踩的。 */
      }
      /* ── 发丝级悬停滚动条 ──
         默认完全隐形（轨道与滑块皆透明），鼠标悬停卡片时才浮现 3px 淡墨滑块。
         既有「还有更多内容」的提示，又不破坏设计。勿改 scrollbar-width:none。 */
      .tw-card[data-paper="抓重点2"] .tw-card-text::-webkit-scrollbar{width:3px;height:3px;}
      .tw-card[data-paper="抓重点2"] .tw-card-text::-webkit-scrollbar-track{background:transparent;}
      .tw-card[data-paper="抓重点2"] .tw-card-text::-webkit-scrollbar-thumb{background:transparent;border-radius:2px;}
      .tw-card[data-paper="抓重点2"]:hover .tw-card-text::-webkit-scrollbar-thumb{background:rgba(35,24,21,0.12);}
      /* ── 设计图（卡片背景）──
         TODO: 用上面的命令生成 data-URI 整行替换。
         优先矢量 SVG（无限清晰）；若只有位图，长边务必 ≥1600px。
         background-size:100% 100% 会拉伸，故背景图宽高比必须与 aspect-ratio 一致。 */
      .tw-card[data-paper="抓重点2"] .tw-card-main::after{
        content:''; position:absolute; inset:0; pointer-events:none; z-index:0;
        background-image:url("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIHZpZXdCb3g9IjAgMCAzMTQuODk3IDI3Ny41Ij48ZGVmcz48ZmlsdGVyIGlkPSJwOTE0NjctZmlsdGVyLTEiIGZpbHRlclVuaXRzPSJ1c2VyU3BhY2VPblVzZSIgeD0iNzEuODk3IiB5PSIzNC41IiB3aWR0aD0iMjQ1IiBoZWlnaHQ9IjI0NSIgY29sb3ItaW50ZXJwb2xhdGlvbi1maWx0ZXJzPSJzUkdCIj48ZmVHYXVzc2lhbkJsdXIgaW49IlNvdXJjZUdyYXBoaWMiIHN0ZERldmlhdGlvbj0iNSIgLz48L2ZpbHRlcj48ZmlsdGVyIGlkPSJwOTE0NjctZmlsdGVyLTIiIGZpbHRlclVuaXRzPSJ1c2VyU3BhY2VPblVzZSIgeD0iMzUuODk3IiB5PSItMiIgd2lkdGg9IjEwNyIgaGVpZ2h0PSIxMDciIGNvbG9yLWludGVycG9sYXRpb24tZmlsdGVycz0ic1JHQiI+PGZlR2F1c3NpYW5CbHVyIGluPSJTb3VyY2VHcmFwaGljIiBzdGREZXZpYXRpb249IjUiIC8+PC9maWx0ZXI+PC9kZWZzPjxnPjxnPjxwYXRoIGQ9Ik0xMDAuODk2IDQzLjUgTDI4Ny44OTYgNDMuNSBDMjk4LjkzOSA0My41IDMwNy44OTYgNTIuNDU3IDMwNy44OTYgNjMuNSBMMzA3Ljg5NiAyNTAuNSBDMzA3Ljg5NiAyNjEuNTQyIDI5OC45MzkgMjcwLjUgMjg3Ljg5NiAyNzAuNSBMMTAwLjg5NiAyNzAuNSBDODkuODUzIDI3MC41IDgwLjg5NiAyNjEuNTQyIDgwLjg5NiAyNTAuNSBMODAuODk2IDYzLjUgQzgwLjg5NiA1Mi40NTcgODkuODUzIDQzLjUgMTAwLjg5NiA0My41IFoiIGZpbGw9IiNmZmZmZmYiIC8+PHBhdGggZD0iTTU3LjkzIDIwLjAzMyBDNzUuMzA3IDIuNjU2IDEwMy40ODUgMi42NTYgMTIwLjg2MyAyMC4wMzMgQzEzOC4yNCAzNy40MSAxMzguMjQgNjUuNTg5IDEyMC44NjMgODIuOTY2IEMxMDMuNDg1IDEwMC4zNDMgNzUuMzA3IDEwMC4zNDMgNTcuOTMgODIuOTY2IEM0MC41NTMgNjUuNTg5IDQwLjU1MyAzNy40MSA1Ny45MyAyMC4wMzMgWiIgZmlsbD0iI2ZmZmZmZiIgLz48L2c+PGc+PGcgZmlsdGVyPSJ1cmwoI3A5MTQ2Ny1maWx0ZXItMSkiPjxwYXRoIGQ9Ik0xMDAuODk3IDUxLjUgTDI4Ny44OTcgNTEuNSBDMjk0LjUyNCA1MS41IDI5OS44OTcgNTYuODczIDI5OS44OTcgNjMuNSBMMjk5Ljg5NyAyNTAuNSBDMjk5Ljg5NyAyNTcuMTI3IDI5NC41MjQgMjYyLjUgMjg3Ljg5NyAyNjIuNSBMMTAwLjg5NyAyNjIuNSBDOTQuMjY5IDI2Mi41IDg4Ljg5NyAyNTcuMTI3IDg4Ljg5NyAyNTAuNSBMODguODk3IDYzLjUgQzg4Ljg5NyA1Ni44NzMgOTQuMjY5IDUxLjUgMTAwLjg5NyA1MS41IFoiIGZpbGw9IiM3NWQ2ZmYiIC8+PC9nPjxnIGZpbHRlcj0idXJsKCNwOTE0NjctZmlsdGVyLTIpIj48Y2lyY2xlIGN4PSI4OS4zOTciIGN5PSI1MS41IiByPSIzNi41IiBmaWxsPSIjNzVkNmZmIiAvPjwvZz48L2c+PGNpcmNsZSBjeD0iODkuMzk3IiBjeT0iNTEuNSIgcj0iMjMuMDkyIiBmaWxsPSIjZmZmZmZmIiAvPjxwYXRoIHRyYW5zZm9ybT0ibWF0cml4KDIuNSAwIDAgMi41IDgwLjg5NyA2MSkiIGZpbGw9IiM3NWQ2ZmYiIGQ9Ik0wLjg2NCAtNS42NjRRMC44NjQgLTYuNTc2IDEuMjkgLTcuMjEyUTEuNzE2IC03Ljg0OCAyLjQgLTguMTU0UTMuMDg0IC04LjQ2IDMuODQgLTguNDZRNC41MzYgLTguNDYgNS4xMyAtOC4yMDJRNS43MjQgLTcuOTQ0IDYuMDM2IC03LjQ4OFE2LjM2IC02Ljk5NiA2LjM2IC02LjMzNlE2LjM2IC01LjU1NiA1Ljk0NiAtNC42MlE1LjUzMiAtMy42ODQgNC45OTIgLTIuODYyUTQuNDUyIC0yLjA0IDMuNjYgLTAuOTZMMi45NjQgMC4wMjRMNS43NDggLTAuMzM2UTYuMDYgLTAuMzg0IDYuMjY0IC0wLjE5MlE2LjQ2OCAwIDYuNDY4IDAuMjY0UTYuNDY4IDAuNDkyIDYuMyAwLjY2UTYuMTMyIDAuODI4IDUuNzk2IDAuODc2TDIuMTcyIDEuMzA4UTEuODYgMS4zMzIgMS43NTIgMS4zMzJRMC42IDEuMzMyIDAuNiAwLjQyUTAuNiAtMC40MzIgMS41NzIgLTEuODM2TDIuMzQgLTIuOTE2UTMuMzcyIC00LjMzMiAzLjg5NCAtNS4yMTRRNC40MTYgLTYuMDk2IDQuNDE2IC02Ljc1NlE0LjQxNiAtNi44NCA0LjM5MiAtNy4wMDhRNC4zNDQgLTcuMjEyIDQuMTcgLTcuMzMyUTMuOTk2IC03LjQ1MiAzLjc4IC03LjQ1MlEzLjQ1NiAtNy40NTIgMy4yMSAtNy4xODJRMi45NjQgLTYuOTEyIDIuOTY0IC02LjM4NFEyLjk2NCAtNi4xOCAzLjAyNCAtNS44NTZRMy4wNiAtNS42NzYgMy4wNiAtNS41MDhRMy4wNiAtNC45OTIgMi43MzYgLTQuNzE2UTIuNDEyIC00LjQ0IDEuOTY4IC00LjQ0UTEuNTYgLTQuNDQgMS4yNDIgLTQuNjYyUTAuOTI0IC00Ljg4NCAwLjg4OCAtNS4yNTZRMC44NjQgLTUuNTQ0IDAuODY0IC01LjY2NFpNMi41MzIgLTUuNDEyUTIuNTMyIC01LjY0IDIuMzcgLTUuODAyUTIuMjA4IC01Ljk2NCAxLjk4IC01Ljk2NFExLjc1MiAtNS45NjQgMS41ODQgLTUuODAyUTEuNDE2IC01LjY0IDEuNDE2IC01LjQxMlExLjQxNiAtNS4xODQgMS41ODQgLTUuMDE2UTEuNzUyIC00Ljg0OCAxLjk4IC00Ljg0OFEyLjIwOCAtNC44NDggMi4zNyAtNS4wMTZRMi41MzIgLTUuMTg0IDIuNTMyIC01LjQxMloiIC8+PC9nPjwvc3ZnPg==");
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
      .tw-card[data-paper="抓重点2"] .tw-card-main::before,
      .tw-card[data-paper="抓重点2"]::after{
        content:''; position:absolute; inset:0; pointer-events:none;
        background-size:100% 100%; background-repeat:no-repeat; background-position:center;
        opacity:0; transform-origin:3% 36%;
        transition:opacity .16s ease;
      }
      .tw-card[data-paper="抓重点2"] .tw-card-main::before{
        z-index:0;
        background-image:url("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIHZpZXdCb3g9IjAgMCAzMTQuODk3IDI3Ny41Ij48cGF0aCBkPSJNMTUuMzMgNTYuODY4IEMxMS40MjEgNTUuMDkyIDcuMTMyIDU1Ljk0MiA0LjY0MyA1OS4yODMgQzEuMDEyIDY0LjE1NyAwLjU5MyA3MS4xNjkgMS41MyA3Ni45NTUgQzIuNzM1IDg0LjM5NCA0LjQwOCA5Mi41MzggMTAuNTc5IDk3LjU1OSBDMTcuNDQ0IDEwMy4xNDYgMjIuMzI4IDEwMC4zMTIgMjcuMzE2IDk0LjM2NyBDMjkuNjc2IDk1Ljg4OCAzMS4xMTYgOTYuNTAxIDMzLjkxOSA5Ni42NTEgQzQzLjAxIDk3LjEzNyA0Ny41NDcgOTUuMDQ5IDU1LjA1MSA5MC4wNDMgQzU5LjczOCA5MS40NiA2MC44OTUgOTAuNTY5IDY0LjEzMyA4Ny4yNzggTDUzLjU5OCA2Mi44MSBDNTIuMzIgNTkuODQzIDUyLjUyMyA2MC43NjIgNTIuNTUgNTcuNDk5IEw1Mi43ODIgMjkuNzI3IEM0Mi40NzMgMzAuNTg2IDMzLjE3NyAzMi45OTEgMjUuMTk2IDM5LjkwNiBDMTkuNTI3IDQ0LjgxNyAxNy41NDYgNDkuODYgMTUuMzMgNTYuODY4IFoiIGZpbGw9IiNmZmZmZmYiIC8+PHBhdGggZD0iTTE1LjMzIDU2Ljg2OCBDMTEuNDIxIDU1LjA5MiA3LjEzMiA1NS45NDIgNC42NDMgNTkuMjgzIEMxLjAxMiA2NC4xNTcgMC41OTMgNzEuMTY5IDEuNTMgNzYuOTU1IEMyLjczNSA4NC4zOTQgNC40MDggOTIuNTM4IDEwLjU3OSA5Ny41NTkgQzE3LjQ0NCAxMDMuMTQ2IDIyLjMyOCAxMDAuMzEyIDI3LjMxNiA5NC4zNjcgQzI5LjY3NiA5NS44ODggMzEuMTE2IDk2LjUwMSAzMy45MTkgOTYuNjUxIEM0My4wMSA5Ny4xMzcgNDcuNTQ3IDk1LjA0OSA1NS4wNTEgOTAuMDQzIEM1OS43MzggOTEuNDYgNjAuODk1IDkwLjU2OSA2NC4xMzMgODcuMjc4IEw1My41OTggNjIuODEgQzUyLjMyIDU5Ljg0MyA1Mi41MjMgNjAuNzYyIDUyLjU1IDU3LjQ5OSBMNTIuNzgyIDI5LjcyNyBDNDIuNDczIDMwLjU4NiAzMy4xNzcgMzIuOTkxIDI1LjE5NiAzOS45MDYgQzE5LjUyNyA0NC44MTcgMTcuNTQ2IDQ5Ljg2IDE1LjMzIDU2Ljg2OCBaIiBmaWxsPSIjZmZmZmZmIiAvPjwvc3ZnPg==");
      }
      .tw-card[data-paper="抓重点2"]::after{
        z-index:1;
        background-image:url("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIHZpZXdCb3g9IjAgMCAzMTQuODk3IDI3Ny41Ij48cGF0aCBkPSJNNjMuMTU2IDg4LjgzMiBDNjIuMzE2IDkwLjE2NiA1Ny4yMDYgOTEuMzA4IDU1LjY0NCA4OS45NzQiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzAwMDAwMCIgc3Ryb2tlLXdpZHRoPSIxLjYzMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiAvPjxwYXRoIGQ9Ik02My4xNTYgODguODMyIEM2Mi4zMTYgOTAuMTY2IDU3LjIwNiA5MS4zMDggNTUuNjQ0IDg5Ljk3NCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMDAwMDAwIiBzdHJva2Utd2lkdGg9IjIiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgLz48cGF0aCBkPSJNMTUuMzMgNTYuODY4IEMxNS4zMyA1Ni44NjggMy45MDIgNTAuNjQ1IDEuMjk0IDY4Ljk0OSBDLTEuMzEzIDg3LjI1MyAxMy45MDkgMTEyLjE0NyAyNy4wMjggOTQuNzMyIiBmaWxsPSJub25lIiBzdHJva2U9IiMwMDAwMDAiIHN0cm9rZS13aWR0aD0iMS42MzIiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgLz48cGF0aCBkPSJNMTUuMzMgNTYuODY4IEMxNS4zMyA1Ni44NjggMy45MDIgNTAuNjQ1IDEuMjk0IDY4Ljk0OSBDLTEuMzEzIDg3LjI1MyAxMy45MDkgMTEyLjE0NyAyNy4wMjggOTQuNzMyIiBmaWxsPSJub25lIiBzdHJva2U9IiMwMDAwMDAiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiAvPjxwYXRoIGQ9Ik01Ny4wOTggODguNDkyIEM1Ny4wOTggODguNDkyIDMwLjQwOCAxMTAuOTA5IDIwLjYxMiA4My41NzIiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzAwMDAwMCIgc3Ryb2tlLXdpZHRoPSIxLjYzMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiAvPjxwYXRoIGQ9Ik01Ny4wOTggODguNDkyIEM1Ny4wOTggODguNDkyIDMwLjQwOCAxMTAuOTA5IDIwLjYxMiA4My41NzIiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzAwMDAwMCIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIC8+PHBhdGggZD0iTTUwLjM4NyAyOS43MjcgQzUwLjM4NyAyOS43MjcgOC44NTggMzIuNjIzIDE2LjIgNzEuNDE2IiBmaWxsPSJub25lIiBzdHJva2U9IiMwMDAwMDAiIHN0cm9rZS13aWR0aD0iMS42MzIiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgLz48cGF0aCBkPSJNNTAuMzg3IDI5LjcyNyBDNTAuMzg3IDI5LjcyNyA4Ljg1OCAzMi42MjMgMTYuMiA3MS40MTYiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzAwMDAwMCIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIC8+PHBhdGggZD0iTTU0LjQ4NCA1NS42OTEgQzU3LjI4NyA1OC4wNTMgNzMuMDA4IDY0LjAyOCA3OS41NiA1My4wMDkgQzg1LjEyNiA0My42NDggNzguNjIxIDM3Ljg4NiA3My42NjEgMzcuNTEzIEM2OC43MDEgMzcuMTQxIDY3LjA4OSA0Mi4xNDUgNTkuODIxIDM4Ljc3MiBDNTEuMjkxIDM0LjgxMyAzNy40MDYgNDEuNjUgMzcuNDA2IDQxLjY1IEwyOC4xNjkgNTMuOTM0IEw0MC4yMjQgNjQuMDA0IEw0Ny44MTkgNjMuMTM2IEw1MC40NDYgNTcuNjc2IFoiIGZpbGw9IiNmZmZmZmYiIC8+PHBhdGggZD0iTTU0LjQ4NCA1NS42OTEgQzU3LjI4NyA1OC4wNTMgNzMuMDA4IDY0LjAyOCA3OS41NiA1My4wMDkgQzg1LjEyNiA0My42NDggNzguNjIxIDM3Ljg4NiA3My42NjEgMzcuNTEzIEM2OC43MDEgMzcuMTQxIDY3LjA4OSA0Mi4xNDUgNTkuODIxIDM4Ljc3MiBDNTEuMjkxIDM0LjgxMyAzNy40MDYgNDEuNjUgMzcuNDA2IDQxLjY1IEwyOC4xNjkgNTMuOTM0IEw0MC4yMjQgNjQuMDA0IEw0Ny44MTkgNjMuMTM2IEw1MC40NDYgNTcuNjc2IFoiIGZpbGw9IiNmZmZmZmYiIC8+PHBhdGggZD0iTTM3LjQwNiA0MS42NSBDMzcuNDA2IDQxLjY1IDUxLjI5MSAzNC44MTMgNTkuODIxIDM4Ljc3MiBDNjcuMDg5IDQyLjE0NSA2OC43MDEgMzcuMTQxIDczLjY2MSAzNy41MTMgQzc4LjYyMSAzNy44ODYgODUuMTI2IDQzLjY0OCA3OS41NiA1My4wMDkgQzczLjAwOCA2NC4wMjggNTcuMjg3IDU4LjA1MyA1NC40ODQgNTUuNjkxIiBmaWxsPSJub25lIiBzdHJva2U9IiMwMDAwMDAiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiAvPjxwYXRoIGQ9Ik01NC40ODQgNTYuNjYyIEM1NC40ODQgNTYuNjYyIDUxLjIxIDU5LjMyIDQ0LjkyMyA1Ni4wNTQiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzAwMDAwMCIgc3Ryb2tlLXdpZHRoPSIxLjYzMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiAvPjxwYXRoIGQ9Ik01NC40ODQgNTYuNjYyIEM1NC40ODQgNTYuNjYyIDUxLjIxIDU5LjMyIDQ0LjkyMyA1Ni4wNTQiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzAwMDAwMCIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIC8+PHBhdGggZD0iTTQ5LjcwNCA1OC4wNTYgQzQ5LjcwNCA1OC4wNTYgNDguMzU0IDU5LjY4OCA0My44MTEgNTkuNDQiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzAwMDAwMCIgc3Ryb2tlLXdpZHRoPSIxLjYzMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiAvPjxwYXRoIGQ9Ik00OS43MDQgNTguMDU2IEM0OS43MDQgNTguMDU2IDQ4LjM1NCA1OS42ODggNDMuODExIDU5LjQ0IiBmaWxsPSJub25lIiBzdHJva2U9IiMwMDAwMDAiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiAvPjxwYXRoIGQ9Ik01MC4zODcgNTguNzYxIEM1MC4zODcgNTguNzYxIDUyLjQ1NSA3Ni43NjQgMzAuMDEgNzkuMTM3IiBmaWxsPSJub25lIiBzdHJva2U9IiMwMDAwMDAiIHN0cm9rZS13aWR0aD0iMS42MzIiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgLz48cGF0aCBkPSJNNTAuMzg3IDU4Ljc2MSBDNTAuMzg3IDU4Ljc2MSA1Mi40NTUgNzYuNzY0IDMwLjAxIDc5LjEzNyIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMDAwMDAwIiBzdHJva2Utd2lkdGg9IjIiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgLz48cGF0aCBkPSJNMjYuMDAxIDk0LjczMiBDMjYuMDAxIDk0LjczMiAyMS42NTggOTQuNzMyIDE5LjA4MiA4OS43IiBmaWxsPSJub25lIiBzdHJva2U9IiMwMDAwMDAiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiAvPjwvc3ZnPg==");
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
      .tw-card[data-paper="抓重点2"].dragging[style*="--tw-drag-x"] .tw-card-main::before,
      .tw-card[data-paper="抓重点2"].dragging[style*="--tw-drag-x"]::after{
        opacity:1;
        animation:bm-zzd-grab .36s linear 1 both, bm-zzd-tug 2.6s ease-in-out .36s infinite;
      }
      `;
  },

  // paper 用：返回贴纸 DOM（本模板用 preview 作占位，按需改为 render() 自有结构）
  render() {
    return `<div class="bm-sticker-抓重点2"><div class="bm-sticker-inner">${this.preview}</div></div>`;
  },
};

window.__bamboo_material_抓重点2 = material;
