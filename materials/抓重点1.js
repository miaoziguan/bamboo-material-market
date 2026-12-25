/**
 * 竹林便签素材市场 · paper（便签皮肤）模板
 * ============================================================================
 * 这不是上架素材（文件名以 _ 开头，manifest 不登记，闸门不扫描）。
 * 新皮肤从它复制，把 TODO 填掉即可——下面每一条规则都对应一次真实事故。
 *
 * 【使用步骤】
 *   1. cp materials/_template.paper.js materials/抓重点1.js
 *   2. 全文替换两处命名：
 *        __bamboo_material_抓重点1   （全局变量，需与文件名一致）
 *        data-paper="抓重点1"         （css 作用域锚点）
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

// 文件名: 抓重点1.js  →  全局变量: __bamboo_material_抓重点1
// 版权：竹林用户专享 · 未经授权禁止使用（含个人使用）© 2026 羽鳞君 保留所有权利

const material = {
  type: 'paper',                 // 必填：paper = 便签皮肤（拖进画布新建卡片）
  name: '抓重点1',            // TODO: 市场展示名，与文件名一致

  // 市场列表缩略图（内联 SVG，零外链）。
  // 注意：这里是【缩略图】，不是卡片背景——卡片背景在 css() 的 ::after 里。
  // 根 <svg> 必须自带 width="100%" height="100%"；禁止 <style> / class= / 铺满画布的实色 rect。
  preview: `<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 314.922 277.5">
  <defs>
    <filter id="p91466-filter-1" filterUnits="userSpaceOnUse" x="71.922" y="34.5" width="245" height="245" color-interpolation-filters="sRGB">
      <feGaussianBlur in="SourceGraphic" stdDeviation="5" />
    </filter>
    <filter id="p91466-filter-2" filterUnits="userSpaceOnUse" x="35.922" y="-2" width="107" height="107" color-interpolation-filters="sRGB">
      <feGaussianBlur in="SourceGraphic" stdDeviation="5" />
    </filter>
  </defs>
  <path d="M15.33 56.868 C11.421 55.092 7.132 55.942 4.643 59.283 C1.012 64.157 0.593 71.169 1.53 76.955 C2.735 84.394 4.408 92.538 10.579 97.559 C17.444 103.146 22.328 100.312 27.316 94.367 C29.676 95.888 31.116 96.501 33.919 96.651 C43.01 97.137 47.547 95.049 55.051 90.043 C59.738 91.46 60.895 90.569 64.133 87.278 L53.598 62.81 C52.32 59.843 52.523 60.762 52.55 57.499 L52.782 29.727 C42.473 30.586 33.177 32.991 25.196 39.906 C19.527 44.817 17.546 49.86 15.33 56.868 Z" fill="#ffffff" />
  <path d="M15.33 56.868 C11.421 55.092 7.132 55.942 4.643 59.283 C1.012 64.157 0.593 71.169 1.53 76.955 C2.735 84.394 4.408 92.538 10.579 97.559 C17.444 103.146 22.328 100.312 27.316 94.367 C29.676 95.888 31.116 96.501 33.919 96.651 C43.01 97.137 47.547 95.049 55.051 90.043 C59.738 91.46 60.895 90.569 64.133 87.278 L53.598 62.81 C52.32 59.843 52.523 60.762 52.55 57.499 L52.782 29.727 C42.473 30.586 33.177 32.991 25.196 39.906 C19.527 44.817 17.546 49.86 15.33 56.868 Z" fill="#ffffff" />
  <g>
    <g>
      <path d="M100.922 43.5 L287.922 43.5 C298.965 43.5 307.922 52.457 307.922 63.5 L307.922 250.5 C307.922 261.543 298.965 270.5 287.922 270.5 L100.922 270.5 C89.88 270.5 80.922 261.543 80.922 250.5 L80.922 63.5 C80.922 52.457 89.88 43.5 100.922 43.5 Z" fill="#ffffff" />
      <path d="M57.956 20.034 C75.333 2.657 103.512 2.657 120.889 20.034 C138.266 37.411 138.266 65.589 120.889 82.966 C103.512 100.343 75.333 100.343 57.956 82.966 C40.579 65.589 40.579 37.411 57.956 20.034 Z" fill="#ffffff" />
    </g>
    <g>
      <g filter="url(#p91466-filter-1)">
        <path d="M100.922 51.5 L287.922 51.5 C294.55 51.5 299.922 56.873 299.922 63.5 L299.922 250.5 C299.922 257.127 294.55 262.5 287.922 262.5 L100.922 262.5 C94.295 262.5 88.922 257.127 88.922 250.5 L88.922 63.5 C88.922 56.873 94.295 51.5 100.922 51.5 Z" fill="#ffb5d5" />
      </g>
      <g filter="url(#p91466-filter-2)">
        <circle cx="89.422" cy="51.5" r="36.5" fill="#ffb5d5" />
      </g>
    </g>
    <circle cx="89.422" cy="51.5" r="23.092" fill="#ffffff" />
    <path transform="matrix(2.5 0 0 2.5 80.922 60)" fill="#ffb5d5" d="M3.504 -8.412Q3.012 -8.412 2.73 -8.13Q2.448 -7.848 2.448 -7.296V0.204Q2.448 0.756 2.724 1.044Q3 1.332 3.54 1.332Q4.068 1.332 4.338 1.044Q4.608 0.756 4.608 0.204V-7.296Q4.608 -7.86 4.344 -8.136Q4.08 -8.412 3.504 -8.412ZM2.916 -7.572Q2.916 -7.8 3.072 -7.956Q3.228 -8.112 3.456 -8.112Q3.684 -8.112 3.84 -7.956Q3.996 -7.8 3.996 -7.572Q3.996 -7.344 3.84 -7.188Q3.684 -7.032 3.456 -7.032Q3.228 -7.032 3.072 -7.188Q2.916 -7.344 2.916 -7.572Z" />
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

  // 注入到 .tw-card[data-paper="抓重点1"] 的 CSS（作用域隔离，不会污染其他素材）
  css() {
    return `
      .tw-card[data-paper="抓重点1"]{
        background:transparent;                 /* 必须透明：背景交给设计图，别盖掉它 */
        box-shadow:none;
        border:none;
        aspect-ratio: 314.922 / 277.5;                /* TODO: 设计稿宽高比，须与背景图一致 */
        --rice-paper:transparent;               /* 纸底色；若设计本身是不透明纸才改 */
        --ink-dark:#d6336c;                     /* 主墨色（正文）*/
        --ink-pale:#8c857c;                     /* 淡墨（标题等弱信息）*/
        --tw-rule-rgb:140,133,124;              /* 分隔线 RGB 三元组，与 --ink-pale 同色 */
        --edge-distort:0;
        --noise:0;
      }
      /* 齿边与噪点元素：不隐藏会带上主题默认装饰 */
      .tw-card[data-paper="抓重点1"] .tw-card-edge,
      .tw-card[data-paper="抓重点1"] .tw-card-noise{display:none;}
      /* 卡片主体：display:block 覆盖主题的 flex 布局，color 供正文继承 */
      .tw-card[data-paper="抓重点1"] .tw-card-main{
        background:transparent; color:#d6336c; position:relative; height:100%; padding:0; display:block;
      }
      /* 主题自带的标题栏：本设计自带标题，隐藏掉 */
      .tw-card[data-paper="抓重点1"] .tw-card-title{ visibility:hidden; }
      /* 交互层铺满卡片；border:none 是关键——清掉主题默认的 2px 下边框，否则卡片底部多一条灰线 */
      .tw-card[data-paper="抓重点1"] .tw-card-head{
        position:absolute; inset:0; border:none; padding:0; margin:0; z-index:1;
      }
      /* ── 文字编辑区：4 个百分比定义「用户能输入文字」的范围 ──
         top/left/right/bottom 都是相对于卡片。建议先用设计稿量出可写字块的位置。
         这里【不要写 font-size】——字号由主题 var(--tw-fs-base) 联动 A↑A↓ 按钮，
         paper 规则特异性更高，写死即使字号调节失效。 */
      .tw-card[data-paper="抓重点1"] .tw-card-text{
        position:absolute; top:30.0%; left:33.15%; right:8.8%; bottom:10.0%;
        color:#d6336c; z-index:2; overflow:auto;
        /* 不要写 text-align：全局 .tw-card-text 已设 justify（两端对齐），
           皮肤规则特异性更高，写死 left/center 会顶掉它 —— 生活渐变四款就是这样踩的。 */
      }
      /* ── 发丝级悬停滚动条 ──
         默认完全隐形（轨道与滑块皆透明），鼠标悬停卡片时才浮现 3px 淡墨滑块。
         既有「还有更多内容」的提示，又不破坏设计。勿改 scrollbar-width:none。 */
      .tw-card[data-paper="抓重点1"] .tw-card-text::-webkit-scrollbar{width:3px;height:3px;}
      .tw-card[data-paper="抓重点1"] .tw-card-text::-webkit-scrollbar-track{background:transparent;}
      .tw-card[data-paper="抓重点1"] .tw-card-text::-webkit-scrollbar-thumb{background:transparent;border-radius:2px;}
      .tw-card[data-paper="抓重点1"]:hover .tw-card-text::-webkit-scrollbar-thumb{background:rgba(35,24,21,0.12);}
      /* ── 设计图（卡片背景）──
         TODO: 用上面的命令生成 data-URI 整行替换。
         优先矢量 SVG（无限清晰）；若只有位图，长边务必 ≥1600px。
         background-size:100% 100% 会拉伸，故背景图宽高比必须与 aspect-ratio 一致。 */
      .tw-card[data-paper="抓重点1"] .tw-card-main::after{
        content:''; position:absolute; inset:0; pointer-events:none; z-index:0;
        background-image:url("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIHZpZXdCb3g9IjAgMCAzMTQuOTIyIDI3Ny41Ij48ZGVmcz48ZmlsdGVyIGlkPSJwOTE0NjYtZmlsdGVyLTEiIGZpbHRlclVuaXRzPSJ1c2VyU3BhY2VPblVzZSIgeD0iNzEuOTIyIiB5PSIzNC41IiB3aWR0aD0iMjQ1IiBoZWlnaHQ9IjI0NSIgY29sb3ItaW50ZXJwb2xhdGlvbi1maWx0ZXJzPSJzUkdCIj48ZmVHYXVzc2lhbkJsdXIgaW49IlNvdXJjZUdyYXBoaWMiIHN0ZERldmlhdGlvbj0iNSIgLz48L2ZpbHRlcj48ZmlsdGVyIGlkPSJwOTE0NjYtZmlsdGVyLTIiIGZpbHRlclVuaXRzPSJ1c2VyU3BhY2VPblVzZSIgeD0iMzUuOTIyIiB5PSItMiIgd2lkdGg9IjEwNyIgaGVpZ2h0PSIxMDciIGNvbG9yLWludGVycG9sYXRpb24tZmlsdGVycz0ic1JHQiI+PGZlR2F1c3NpYW5CbHVyIGluPSJTb3VyY2VHcmFwaGljIiBzdGREZXZpYXRpb249IjUiIC8+PC9maWx0ZXI+PC9kZWZzPjxnPjxnPjxwYXRoIGQ9Ik0xMDAuOTIyIDQzLjUgTDI4Ny45MjIgNDMuNSBDMjk4Ljk2NSA0My41IDMwNy45MjIgNTIuNDU3IDMwNy45MjIgNjMuNSBMMzA3LjkyMiAyNTAuNSBDMzA3LjkyMiAyNjEuNTQzIDI5OC45NjUgMjcwLjUgMjg3LjkyMiAyNzAuNSBMMTAwLjkyMiAyNzAuNSBDODkuODggMjcwLjUgODAuOTIyIDI2MS41NDMgODAuOTIyIDI1MC41IEw4MC45MjIgNjMuNSBDODAuOTIyIDUyLjQ1NyA4OS44OCA0My41IDEwMC45MjIgNDMuNSBaIiBmaWxsPSIjZmZmZmZmIiAvPjxwYXRoIGQ9Ik01Ny45NTYgMjAuMDM0IEM3NS4zMzMgMi42NTcgMTAzLjUxMiAyLjY1NyAxMjAuODg5IDIwLjAzNCBDMTM4LjI2NiAzNy40MTEgMTM4LjI2NiA2NS41ODkgMTIwLjg4OSA4Mi45NjYgQzEwMy41MTIgMTAwLjM0MyA3NS4zMzMgMTAwLjM0MyA1Ny45NTYgODIuOTY2IEM0MC41NzkgNjUuNTg5IDQwLjU3OSAzNy40MTEgNTcuOTU2IDIwLjAzNCBaIiBmaWxsPSIjZmZmZmZmIiAvPjwvZz48Zz48ZyBmaWx0ZXI9InVybCgjcDkxNDY2LWZpbHRlci0xKSI+PHBhdGggZD0iTTEwMC45MjIgNTEuNSBMMjg3LjkyMiA1MS41IEMyOTQuNTUgNTEuNSAyOTkuOTIyIDU2Ljg3MyAyOTkuOTIyIDYzLjUgTDI5OS45MjIgMjUwLjUgQzI5OS45MjIgMjU3LjEyNyAyOTQuNTUgMjYyLjUgMjg3LjkyMiAyNjIuNSBMMTAwLjkyMiAyNjIuNSBDOTQuMjk1IDI2Mi41IDg4LjkyMiAyNTcuMTI3IDg4LjkyMiAyNTAuNSBMODguOTIyIDYzLjUgQzg4LjkyMiA1Ni44NzMgOTQuMjk1IDUxLjUgMTAwLjkyMiA1MS41IFoiIGZpbGw9IiNmZmI1ZDUiIC8+PC9nPjxnIGZpbHRlcj0idXJsKCNwOTE0NjYtZmlsdGVyLTIpIj48Y2lyY2xlIGN4PSI4OS40MjIiIGN5PSI1MS41IiByPSIzNi41IiBmaWxsPSIjZmZiNWQ1IiAvPjwvZz48L2c+PGNpcmNsZSBjeD0iODkuNDIyIiBjeT0iNTEuNSIgcj0iMjMuMDkyIiBmaWxsPSIjZmZmZmZmIiAvPjxwYXRoIHRyYW5zZm9ybT0ibWF0cml4KDIuNSAwIDAgMi41IDgwLjkyMiA2MCkiIGZpbGw9IiNmZmI1ZDUiIGQ9Ik0zLjUwNCAtOC40MTJRMy4wMTIgLTguNDEyIDIuNzMgLTguMTNRMi40NDggLTcuODQ4IDIuNDQ4IC03LjI5NlYwLjIwNFEyLjQ0OCAwLjc1NiAyLjcyNCAxLjA0NFEzIDEuMzMyIDMuNTQgMS4zMzJRNC4wNjggMS4zMzIgNC4zMzggMS4wNDRRNC42MDggMC43NTYgNC42MDggMC4yMDRWLTcuMjk2UTQuNjA4IC03Ljg2IDQuMzQ0IC04LjEzNlE0LjA4IC04LjQxMiAzLjUwNCAtOC40MTJaTTIuOTE2IC03LjU3MlEyLjkxNiAtNy44IDMuMDcyIC03Ljk1NlEzLjIyOCAtOC4xMTIgMy40NTYgLTguMTEyUTMuNjg0IC04LjExMiAzLjg0IC03Ljk1NlEzLjk5NiAtNy44IDMuOTk2IC03LjU3MlEzLjk5NiAtNy4zNDQgMy44NCAtNy4xODhRMy42ODQgLTcuMDMyIDMuNDU2IC03LjAzMlEzLjIyOCAtNy4wMzIgMy4wNzIgLTcuMTg4UTIuOTE2IC03LjM0NCAyLjkxNiAtNy41NzJaIiAvPjwvZz48L3N2Zz4=");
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
      .tw-card[data-paper="抓重点1"] .tw-card-main::before,
      .tw-card[data-paper="抓重点1"]::after{
        content:''; position:absolute; inset:0; pointer-events:none;
        background-size:100% 100%; background-repeat:no-repeat; background-position:center;
        opacity:0; transform-origin:3% 36%;
        transition:opacity .16s ease;
      }
      .tw-card[data-paper="抓重点1"] .tw-card-main::before{
        z-index:0;
        background-image:url("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIHZpZXdCb3g9IjAgMCAzMTQuOTIyIDI3Ny41Ij48cGF0aCBkPSJNMTUuMzMgNTYuODY4IEMxMS40MjEgNTUuMDkyIDcuMTMyIDU1Ljk0MiA0LjY0MyA1OS4yODMgQzEuMDEyIDY0LjE1NyAwLjU5MyA3MS4xNjkgMS41MyA3Ni45NTUgQzIuNzM1IDg0LjM5NCA0LjQwOCA5Mi41MzggMTAuNTc5IDk3LjU1OSBDMTcuNDQ0IDEwMy4xNDYgMjIuMzI4IDEwMC4zMTIgMjcuMzE2IDk0LjM2NyBDMjkuNjc2IDk1Ljg4OCAzMS4xMTYgOTYuNTAxIDMzLjkxOSA5Ni42NTEgQzQzLjAxIDk3LjEzNyA0Ny41NDcgOTUuMDQ5IDU1LjA1MSA5MC4wNDMgQzU5LjczOCA5MS40NiA2MC44OTUgOTAuNTY5IDY0LjEzMyA4Ny4yNzggTDUzLjU5OCA2Mi44MSBDNTIuMzIgNTkuODQzIDUyLjUyMyA2MC43NjIgNTIuNTUgNTcuNDk5IEw1Mi43ODIgMjkuNzI3IEM0Mi40NzMgMzAuNTg2IDMzLjE3NyAzMi45OTEgMjUuMTk2IDM5LjkwNiBDMTkuNTI3IDQ0LjgxNyAxNy41NDYgNDkuODYgMTUuMzMgNTYuODY4IFoiIGZpbGw9IiNmZmZmZmYiIC8+PHBhdGggZD0iTTE1LjMzIDU2Ljg2OCBDMTEuNDIxIDU1LjA5MiA3LjEzMiA1NS45NDIgNC42NDMgNTkuMjgzIEMxLjAxMiA2NC4xNTcgMC41OTMgNzEuMTY5IDEuNTMgNzYuOTU1IEMyLjczNSA4NC4zOTQgNC40MDggOTIuNTM4IDEwLjU3OSA5Ny41NTkgQzE3LjQ0NCAxMDMuMTQ2IDIyLjMyOCAxMDAuMzEyIDI3LjMxNiA5NC4zNjcgQzI5LjY3NiA5NS44ODggMzEuMTE2IDk2LjUwMSAzMy45MTkgOTYuNjUxIEM0My4wMSA5Ny4xMzcgNDcuNTQ3IDk1LjA0OSA1NS4wNTEgOTAuMDQzIEM1OS43MzggOTEuNDYgNjAuODk1IDkwLjU2OSA2NC4xMzMgODcuMjc4IEw1My41OTggNjIuODEgQzUyLjMyIDU5Ljg0MyA1Mi41MjMgNjAuNzYyIDUyLjU1IDU3LjQ5OSBMNTIuNzgyIDI5LjcyNyBDNDIuNDczIDMwLjU4NiAzMy4xNzcgMzIuOTkxIDI1LjE5NiAzOS45MDYgQzE5LjUyNyA0NC44MTcgMTcuNTQ2IDQ5Ljg2IDE1LjMzIDU2Ljg2OCBaIiBmaWxsPSIjZmZmZmZmIiAvPjwvc3ZnPg==");
      }
      .tw-card[data-paper="抓重点1"]::after{
        z-index:1;
        background-image:url("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIHZpZXdCb3g9IjAgMCAzMTQuOTIyIDI3Ny41Ij48cGF0aCBkPSJNNjMuMTU2IDg4LjgzMiBDNjIuMzE2IDkwLjE2NiA1Ny4yMDYgOTEuMzA4IDU1LjY0NCA4OS45NzQiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzAwMDAwMCIgc3Ryb2tlLXdpZHRoPSIxLjYzMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiAvPjxwYXRoIGQ9Ik02My4xNTYgODguODMyIEM2Mi4zMTYgOTAuMTY2IDU3LjIwNiA5MS4zMDggNTUuNjQ0IDg5Ljk3NCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMDAwMDAwIiBzdHJva2Utd2lkdGg9IjIiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgLz48cGF0aCBkPSJNMTUuMzMgNTYuODY4IEMxNS4zMyA1Ni44NjggMy45MDIgNTAuNjQ1IDEuMjk0IDY4Ljk0OSBDLTEuMzEzIDg3LjI1MyAxMy45MDkgMTEyLjE0NyAyNy4wMjggOTQuNzMyIiBmaWxsPSJub25lIiBzdHJva2U9IiMwMDAwMDAiIHN0cm9rZS13aWR0aD0iMS42MzIiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgLz48cGF0aCBkPSJNMTUuMzMgNTYuODY4IEMxNS4zMyA1Ni44NjggMy45MDIgNTAuNjQ1IDEuMjk0IDY4Ljk0OSBDLTEuMzEzIDg3LjI1MyAxMy45MDkgMTEyLjE0NyAyNy4wMjggOTQuNzMyIiBmaWxsPSJub25lIiBzdHJva2U9IiMwMDAwMDAiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiAvPjxwYXRoIGQ9Ik01Ny4wOTggODguNDkyIEM1Ny4wOTggODguNDkyIDMwLjQwOCAxMTAuOTA5IDIwLjYxMiA4My41NzIiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzAwMDAwMCIgc3Ryb2tlLXdpZHRoPSIxLjYzMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiAvPjxwYXRoIGQ9Ik01Ny4wOTggODguNDkyIEM1Ny4wOTggODguNDkyIDMwLjQwOCAxMTAuOTA5IDIwLjYxMiA4My41NzIiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzAwMDAwMCIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIC8+PHBhdGggZD0iTTUwLjM4NyAyOS43MjcgQzUwLjM4NyAyOS43MjcgOC44NTggMzIuNjIzIDE2LjIgNzEuNDE2IiBmaWxsPSJub25lIiBzdHJva2U9IiMwMDAwMDAiIHN0cm9rZS13aWR0aD0iMS42MzIiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgLz48cGF0aCBkPSJNNTAuMzg3IDI5LjcyNyBDNTAuMzg3IDI5LjcyNyA4Ljg1OCAzMi42MjMgMTYuMiA3MS40MTYiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzAwMDAwMCIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIC8+PHBhdGggZD0iTTU0LjQ4NCA1NS42OTEgQzU3LjI4NyA1OC4wNTMgNzMuMDA4IDY0LjAyOCA3OS41NiA1My4wMDkgQzg1LjEyNiA0My42NDggNzguNjIxIDM3Ljg4NiA3My42NjEgMzcuNTEzIEM2OC43MDEgMzcuMTQxIDY3LjA4OSA0Mi4xNDUgNTkuODIxIDM4Ljc3MiBDNTEuMjkxIDM0LjgxMyAzNy40MDYgNDEuNjUgMzcuNDA2IDQxLjY1IEwyOC4xNjkgNTMuOTM0IEw0MC4yMjQgNjQuMDA0IEw0Ny44MTkgNjMuMTM2IEw1MC40NDYgNTcuNjc2IFoiIGZpbGw9IiNmZmZmZmYiIC8+PHBhdGggZD0iTTU0LjQ4NCA1NS42OTEgQzU3LjI4NyA1OC4wNTMgNzMuMDA4IDY0LjAyOCA3OS41NiA1My4wMDkgQzg1LjEyNiA0My42NDggNzguNjIxIDM3Ljg4NiA3My42NjEgMzcuNTEzIEM2OC43MDEgMzcuMTQxIDY3LjA4OSA0Mi4xNDUgNTkuODIxIDM4Ljc3MiBDNTEuMjkxIDM0LjgxMyAzNy40MDYgNDEuNjUgMzcuNDA2IDQxLjY1IEwyOC4xNjkgNTMuOTM0IEw0MC4yMjQgNjQuMDA0IEw0Ny44MTkgNjMuMTM2IEw1MC40NDYgNTcuNjc2IFoiIGZpbGw9IiNmZmZmZmYiIC8+PHBhdGggZD0iTTM3LjQwNiA0MS42NSBDMzcuNDA2IDQxLjY1IDUxLjI5MSAzNC44MTMgNTkuODIxIDM4Ljc3MiBDNjcuMDg5IDQyLjE0NSA2OC43MDEgMzcuMTQxIDczLjY2MSAzNy41MTMgQzc4LjYyMSAzNy44ODYgODUuMTI2IDQzLjY0OCA3OS41NiA1My4wMDkgQzczLjAwOCA2NC4wMjggNTcuMjg3IDU4LjA1MyA1NC40ODQgNTUuNjkxIiBmaWxsPSJub25lIiBzdHJva2U9IiMwMDAwMDAiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiAvPjxwYXRoIGQ9Ik01NC40ODQgNTYuNjYyIEM1NC40ODQgNTYuNjYyIDUxLjIxIDU5LjMyIDQ0LjkyMyA1Ni4wNTQiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzAwMDAwMCIgc3Ryb2tlLXdpZHRoPSIxLjYzMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiAvPjxwYXRoIGQ9Ik01NC40ODQgNTYuNjYyIEM1NC40ODQgNTYuNjYyIDUxLjIxIDU5LjMyIDQ0LjkyMyA1Ni4wNTQiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzAwMDAwMCIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIC8+PHBhdGggZD0iTTQ5LjcwNCA1OC4wNTYgQzQ5LjcwNCA1OC4wNTYgNDguMzU0IDU5LjY4OCA0My44MTEgNTkuNDQiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzAwMDAwMCIgc3Ryb2tlLXdpZHRoPSIxLjYzMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiAvPjxwYXRoIGQ9Ik00OS43MDQgNTguMDU2IEM0OS43MDQgNTguMDU2IDQ4LjM1NCA1OS42ODggNDMuODExIDU5LjQ0IiBmaWxsPSJub25lIiBzdHJva2U9IiMwMDAwMDAiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiAvPjxwYXRoIGQ9Ik01MC4zODcgNTguNzYxIEM1MC4zODcgNTguNzYxIDUyLjQ1NSA3Ni43NjQgMzAuMDEgNzkuMTM3IiBmaWxsPSJub25lIiBzdHJva2U9IiMwMDAwMDAiIHN0cm9rZS13aWR0aD0iMS42MzIiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgLz48cGF0aCBkPSJNNTAuMzg3IDU4Ljc2MSBDNTAuMzg3IDU4Ljc2MSA1Mi40NTUgNzYuNzY0IDMwLjAxIDc5LjEzNyIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMDAwMDAwIiBzdHJva2Utd2lkdGg9IjIiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgLz48cGF0aCBkPSJNMjYuMDAxIDk0LjczMiBDMjYuMDAxIDk0LjczMiAyMS42NTggOTQuNzMyIDE5LjA4MiA4OS43IiBmaWxsPSJub25lIiBzdHJva2U9IiMwMDAwMDAiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiAvPjwvc3ZnPg==");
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
      .tw-card[data-paper="抓重点1"].dragging[style*="--tw-drag-x"] .tw-card-main::before,
      .tw-card[data-paper="抓重点1"].dragging[style*="--tw-drag-x"]::after{
        opacity:1;
        animation:bm-zzd-grab .36s linear 1 both, bm-zzd-tug 2.6s ease-in-out .36s infinite;
      }
      `;
  },

  // paper 用：返回贴纸 DOM（本模板用 preview 作占位，按需改为 render() 自有结构）
  render() {
    return `<div class="bm-sticker-抓重点1"><div class="bm-sticker-inner">${this.preview}</div></div>`;
  },
};

window.__bamboo_material_抓重点1 = material;
