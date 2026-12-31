/**
 * 竹林便签素材市场 · paper（便签皮肤）— 红绸
 * 原插件内置纸样，拆分上架；视觉与内置版本 1:1 一致（600×300 定高画框）。
 * 版权：竹林用户专享 · 未经授权禁止使用（含个人使用）© 2026 羽鳞君 保留所有权利
 */

const material = {
  type: 'paper',
  name: '红绸',

  preview: `<svg width="100%" height="100%" viewBox="0 0 600 300" version="1.1" xmlns="http://www.w3.org/2000/svg" style="fill-rule:evenodd;clip-rule:evenodd;stroke-linecap:round;stroke-linejoin:round;stroke-miterlimit:1.5"><g transform="matrix(1.445783,0,0,0.977199,21.686747,4.885993)"><rect x="-15" y="-5" width="415" height="307" style="fill:white"/></g><g transform="matrix(1.328526,0,0,1.106342,183.326313,-13.738651)"><rect x="21.583" y="27.051" width="275.417" height="241.898" style="fill:none;stroke:rgb(224,186,179);stroke-width:0.82px"/></g><g transform="matrix(0.251256,0,0,0.251256,285.377023,-12.956411)"><g transform="matrix(50,0,0,50,708.347938,233.649715)"/><text x="156.448px" y="233.65px" style="'Source Han Serif CN', serif;font-size:50px;fill:rgb(224,186,179)">B<tspan x="188.598px 224.198px 273.148px 306.548px 345.498px " y="233.65px 233.65px 233.65px 233.65px 233.65px ">AMBOO</tspan> IMM<tspan x="513.648px 550.948px 584.698px 613.848px 649.298px 680.498px " y="233.65px 233.65px 233.65px 233.65px 233.65px 233.65px ">ORTALS</tspan></text></g><g transform="matrix(0.078712,0,0,0.078712,23.034884,28.625637)"><path d="M942 424c1062 122-874 1135-65 837 530-194-72 379 18 341 142-60 249 8 145 143-93 121-145 215-105 246 37 28 94-18 157-121-59 722-737 549-446 221 281-318 304-429 197-394-103 38-178-76 11-267 91-90 59-78-195 20-104 40-154 35-188-20-47-75 27-208 321-487 193-183 216-391 150-519Zm223 821c-76-83-45-257 86-289-41 75-13 93 48 93 261 1 455-197 546-84 57 70 36 203-236 488-212 221-243 391 179 89 236-168 420 208 122 348 50-69 31-149-40-144-154 13-297 108-521 231-152 85-229-7-184-155 32-104 174-262 286-413 115-157 196-328-30-193-67 40-194 97-256 29Zm730 572c-157 21-411 104-646 316-234 213-323 287-421 323-235 84-506-32-282-349 182-257 259-433 17-510-155-49-383-287-59-533 298-226 356-365 303-623-40-193 341-200 495 20 152 221-72 568 151 461 221-105 359-165 472-73 186 153-82 494-170 593-87 98 199-230 360 98 13-47 38-171 51-254 43-285-19-402-95-490-240-278-658 124-620 6 149-462-343-827-609-712-103 45-150 122-164 206-17 97 36 165 36 275 0 225-299 468-480 633-176 162-184 399-57 493 274 204 597-149 137 510-237 340 135 894 777 468 482-322 713-389 1045-364-189-75-405-218-241-494ZM1538 718c225-191 578-100 649 166 46-713-893-1134-1408-1022C597-98 395 92 474 326c161 475-96 328-47 62-51 162-199 165-248 63C7 703 196 932 371 904c178-27 299-243 232-551-65-300 349-461 638-271 366 240 315 518 297 636ZM102 1656c46 170 274 194 401 177-375 347-422 717-179 953 132 128 312 165 528 82 497-192 964-661 1256-418 135 112 94 456 20 598-119-76-245-122-452 0 271-391 82-454-496-35-237 172-485 279-772 187-206-66-374-259-398-783-20-441 43-664 92-761ZM0 3242v-527c52 419 234 497 419 527H0Zm2004-217c-276 131-512 109-322-215-155 191-570 409-878 431h894c133-21 266-135 306-216Zm195-1502s3 121-69 111c2 131-22 243-218 331 0 180 128 292 287 293v-735ZM77 703c-10 123 73 278 263 278-81 174-342 245-342 493l2-672c0-42 33-89 77-99Zm1343-861c209 49 759 430 779 792V-6c-12-43-118-142-204-152h-575Zm-725 0C480-64 328 150 371 451 300 351 101 313-1 512c0-379 95-576 220-670h476Zm-538 1C98-132-3 42-3 174l4-332 156 1Zm2045 3093c-30 146-91 182-170 106 0 76-112 193-236 199l406 1v-306Zm-2-659c-16 5-48 4-75-6 20 24 56 86-70 79 68 35 123 124 145 220v-293Zm-96-2435c40 18 81 53 96 82v-82h-96Z" style="fill:rgb(224,186,179);fill-rule:nonzero"/></g></svg>`,

  css() {
    return `
      .tw-card[data-paper="红绸"]{
        background:transparent;
        box-shadow:none;
        border:none;
        aspect-ratio: 600 / 300;
        --rice-paper:transparent;
        --ink-dark:#96483e;
        --ink-pale:#e0bab3;
        --tw-rule-rgb:224,186,179;
        --edge-distort:0;
        --noise:0;
      }
      .tw-card[data-paper="红绸"] .tw-card-edge,
      .tw-card[data-paper="红绸"] .tw-card-noise{display:none;}
      .tw-card[data-paper="红绸"] .tw-card-main{
        background:transparent; color:var(--ink-dark); position:relative; height:100%; padding:0; display:block;
      }
      .tw-card[data-paper="红绸"] .tw-card-title{ visibility:hidden; }
      .tw-card[data-paper="红绸"] .tw-card-head{
        position:absolute; inset:0; border:none; padding:0; margin:0; z-index:1;
      }
      .tw-card[data-paper="红绸"] .tw-card-text{
        position:absolute; top:24%; left:40%; right:8%; bottom:12%;
        color:var(--ink-dark);
        font-family:'Source Han Serif CN', 'Songti SC', 'STSong', 'SimSun', serif;
        z-index:2; overflow:auto;
      }
      .tw-card[data-paper="红绸"] .tw-card-text::-webkit-scrollbar{width:3px;height:3px;}
      .tw-card[data-paper="红绸"] .tw-card-text::-webkit-scrollbar-track{background:transparent;}
      .tw-card[data-paper="红绸"] .tw-card-text::-webkit-scrollbar-thumb{background:transparent;border-radius:2px;}
      .tw-card[data-paper="红绸"]:hover .tw-card-text::-webkit-scrollbar-thumb{background:rgba(35,24,21,0.12);}
      /* ── 素绸逐笔墨洇：触发区仅左侧绸带。5 笔浓红 SVG 各自独立成层，
         每笔沿笔画走势布置 6–11 个软边径向渐变墨点（@property 半径变量 --hm-r0..11 驱动），
         多取并集（mask-composite:add），按笔势先后依次洇开——前沿是羽毛状曲线墨锋，
         而非直线裁切；起笔小、行笔饱满、收笔洇开，全红驻留后按逆笔顺序逐点收墨褪回。
         时长 4.55s；真实 DOM 无嵌套 .tw-card，层宿主限定 main/noise/edge-*。 ── */
@property --hm-r0{ syntax:'<percentage>'; inherits:false; initial-value:0%; }
@property --hm-r1{ syntax:'<percentage>'; inherits:false; initial-value:0%; }
@property --hm-r2{ syntax:'<percentage>'; inherits:false; initial-value:0%; }
@property --hm-r3{ syntax:'<percentage>'; inherits:false; initial-value:0%; }
@property --hm-r4{ syntax:'<percentage>'; inherits:false; initial-value:0%; }
@property --hm-r5{ syntax:'<percentage>'; inherits:false; initial-value:0%; }
@property --hm-r6{ syntax:'<percentage>'; inherits:false; initial-value:0%; }
@property --hm-r7{ syntax:'<percentage>'; inherits:false; initial-value:0%; }
@property --hm-r8{ syntax:'<percentage>'; inherits:false; initial-value:0%; }
@property --hm-r9{ syntax:'<percentage>'; inherits:false; initial-value:0%; }
@property --hm-r10{ syntax:'<percentage>'; inherits:false; initial-value:0%; }
@property --hm-r11{ syntax:'<percentage>'; inherits:false; initial-value:0%; }
      .tw-card[data-paper="红绸"] .tw-card-head{ clip-path:inset(0 66.67% 0 0); }
      .tw-card[data-paper="红绸"] .tw-card-edge,
      .tw-card[data-paper="红绸"] .tw-card-noise{display:none;}
      .tw-card[data-paper="红绸"] .tw-card-edge-top,.tw-card[data-paper="红绸"] .tw-card-edge-bottom{
        display:block; position:absolute; inset:0; width:auto; height:auto;
        overflow:visible; background:none; pointer-events:none; z-index:1;
        clip-path:inset(0 66.67% 0 0);
      }
      .tw-card[data-paper="红绸"] .tw-card-edge-top::before{
        content:''; position:absolute; inset:0; pointer-events:none; z-index:1;
        background-image:url("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2MDAgMzAwIiB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIj48ZyB0cmFuc2Zvcm09Im1hdHJpeCgwLjA3ODcxMiwwLDAsMC4wNzg3MTIsMjMuMDM0ODg0LDI4LjYyNTYzNykiPjxwYXRoIGQ9Ik05NDIgNDI0YzEwNjIgMTIyLTg3NCAxMTM1LTY1IDgzNyA1MzAtMTk0LTcyIDM3OSAxOCAzNDEgMTQyLTYwIDI0OSA4IDE0NSAxNDMtOTMgMTIxLTE0NSAyMTUtMTA1IDI0NiAzNyAyOCA5NC0xOCAxNTctMTIxLTU5IDcyMi03MzcgNTQ5LTQ0NiAyMjEgMjgxLTMxOCAzMDQtNDI5IDE5Ny0zOTQtMTAzIDM4LTE3OC03NiAxMS0yNjcgOTEtOTAgNTktNzgtMTk1IDIwLTEwNCA0MC0xNTQgMzUtMTg4LTIwLTQ3LTc1IDI3LTIwOCAzMjEtNDg3IDE5My0xODMgMjE2LTM5MSAxNTAtNTE5Wm0yMjMgODIxYy03Ni04My00NS0yNTcgODYtMjg5LTQxIDc1LTEzIDkzIDQ4IDkzIDI2MSAxIDQ1NS0xOTcgNTQ2LTg0IDU3IDcwIDM2IDIwMy0yMzYgNDg4LTIxMiAyMjEtMjQzIDM5MSAxNzkgODkgMjM2LTE2OCA0MjAgMjA4IDEyMiAzNDggNTAtNjkgMzEtMTQ5LTQwLTE0NC0xNTQgMTMtMjk3IDEwOC01MjEgMjMxLTE1MiA4NS0yMjktNy0xODQtMTU1IDMyLTEwNCAxNzQtMjYyIDI4Ni00MTMgMTE1LTE1NyAxOTYtMzI4LTMwLTE5My02NyA0MC0xOTQgOTctMjU2IDI5Wm03MzAgNTcyYy0xNTcgMjEtNDExIDEwNC02NDYgMzE2LTIzNCAyMTMtMzIzIDI4Ny00MjEgMzIzLTIzNSA4NC01MDYtMzItMjgyLTM0OSAxODItMjU3IDI1OS00MzMgMTctNTEwLTE1NS00OS0zODMtMjg3LTU5LTUzMyAyOTgtMjI2IDM1Ni0zNjUgMzAzLTYyMy00MC0xOTMgMzQxLTIwMCA0OTUgMjAgMTUyIDIyMS03MiA1NjggMTUxIDQ2MSAyMjEtMTA1IDM1OS0xNjUgNDcyLTczIDE4NiAxNTMtODIgNDk0LTE3MCA1OTMtODcgOTggMTk5LTIzMCAzNjAgOTggMTMtNDcgMzgtMTcxIDUxLTI1NCA0My0yODUtMTktNDAyLTk1LTQ5MC0yNDAtMjc4LTY1OCAxMjQtNjIwIDYgMTQ5LTQ2Mi0zNDMtODI3LTYwOS03MTItMTAzIDQ1LTE1MCAxMjItMTY0IDIwNi0xNyA5NyAzNiAxNjUgMzYgMjc1IDAgMjI1LTI5OSA0NjgtNDgwIDYzMy0xNzYgMTYyLTE4NCAzOTktNTcgNDkzIDI3NCAyMDQgNTk3LTE0OSAxMzcgNTEwLTIzNyAzNDAgMTM1IDg5NCA3NzcgNDY4IDQ4Mi0zMjIgNzEzLTM4OSAxMDQ1LTM2NC0xODktNzUtNDA1LTIxOC0yNDEtNDk0Wk0xNTM4IDcxOGMyMjUtMTkxIDU3OC0xMDAgNjQ5IDE2NiA0Ni03MTMtODkzLTExMzQtMTQwOC0xMDIyQzU5Ny05OCAzOTUgOTIgNDc0IDMyNmMxNjEgNDc1LTk2IDMyOC00NyA2Mi01MSAxNjItMTk5IDE2NS0yNDggNjNDNyA3MDMgMTk2IDkzMiAzNzEgOTA0YzE3OC0yNyAyOTktMjQzIDIzMi01NTEtNjUtMzAwIDM0OS00NjEgNjM4LTI3MSAzNjYgMjQwIDMxNSA1MTggMjk3IDYzNlpNMTAyIDE2NTZjNDYgMTcwIDI3NCAxOTQgNDAxIDE3Ny0zNzUgMzQ3LTQyMiA3MTctMTc5IDk1MyAxMzIgMTI4IDMxMiAxNjUgNTI4IDgyIDQ5Ny0xOTIgOTY0LTY2MSAxMjU2LTQxOCAxMzUgMTEyIDk0IDQ1NiAyMCA1OTgtMTE5LTc2LTI0NS0xMjItNDUyIDAgMjcxLTM5MSA4Mi00NTQtNDk2LTM1LTIzNyAxNzItNDg1IDI3OS03NzIgMTg3LTIwNi02Ni0zNzQtMjU5LTM5OC03ODMtMjAtNDQxIDQzLTY2NCA5Mi03NjFaTTAgMzI0MnYtNTI3YzUyIDQxOSAyMzQgNDk3IDQxOSA1MjdIMFptMjAwNC0yMTdjLTI3NiAxMzEtNTEyIDEwOS0zMjItMjE1LTE1NSAxOTEtNTcwIDQwOS04NzggNDMxaDg5NGMxMzMtMjEgMjY2LTEzNSAzMDYtMjE2Wm0xOTUtMTUwMnMzIDEyMS02OSAxMTFjMiAxMzEtMjIgMjQzLTIxOCAzMzEgMCAxODAgMTI4IDI5MiAyODcgMjkzdi03MzVaTTc3IDcwM2MtMTAgMTIzIDczIDI3OCAyNjMgMjc4LTgxIDE3NC0zNDIgMjQ1LTM0MiA0OTNsMi02NzJjMC00MiAzMy04OSA3Ny05OVptMTM0My04NjFjMjA5IDQ5IDc1OSA0MzAgNzc5IDc5MlYtNmMtMTItNDMtMTE4LTE0Mi0yMDQtMTUyaC01NzVabS03MjUgMEM0ODAtNjQgMzI4IDE1MCAzNzEgNDUxIDMwMCAzNTEgMTAxIDMxMy0xIDUxMmMwLTM3OSA5NS01NzYgMjIwLTY3MGg0NzZabS01MzggMUM5OC0xMzItMyA0Mi0zIDE3NGw0LTMzMiAxNTYgMVptMjA0NSAzMDkzYy0zMCAxNDYtOTEgMTgyLTE3MCAxMDYgMCA3Ni0xMTIgMTkzLTIzNiAxOTlsNDA2IDF2LTMwNlptLTItNjU5Yy0xNiA1LTQ4IDQtNzUtNiAyMCAyNCA1NiA4Ni03MCA3OSA2OCAzNSAxMjMgMTI0IDE0NSAyMjB2LTI5M1ptLTk2LTI0MzVjNDAgMTggODEgNTMgOTYgODJ2LTgyaC05NloiIHN0eWxlPSJmaWxsOnJnYigyMjQsMTg2LDE3OSk7ZmlsbC1ydWxlOm5vbnplcm8iLz48L2c+PC9zdmc+");
        background-size:100% 100%; background-repeat:no-repeat; background-position:center;
      }
      .tw-card[data-paper="红绸"] .tw-card-noise{
        display:block; position:absolute; inset:0; width:auto; height:auto;
        overflow:visible; background:none; pointer-events:none; z-index:1;
        opacity:1; mix-blend-mode:normal;
      }
      .tw-card[data-paper="红绸"] .tw-card-noise::before,
      .tw-card[data-paper="红绸"] .tw-card-noise::after,
      .tw-card[data-paper="红绸"] .tw-card-main::before,
      .tw-card[data-paper="红绸"] .tw-card-edge-top::after,
      .tw-card[data-paper="红绸"] .tw-card-edge-bottom::before{
        content:''; position:absolute; inset:0; pointer-events:none; z-index:2;
        background-size:100% 100%; background-repeat:no-repeat; background-position:center;
        -webkit-mask-repeat:no-repeat; mask-repeat:no-repeat;
        -webkit-mask-composite:source-over; mask-composite:add;
      }
      .tw-card[data-paper="红绸"] .tw-card-noise::before{
        background-image:url("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2MDAgMzAwIiB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIj48ZyB0cmFuc2Zvcm09Im1hdHJpeCgwLjA3ODcxMiwwLDAsMC4wNzg3MTIsMjMuMDM0ODg0LDI4LjYyNTYzNykiPjxwYXRoIGQ9Ik0xNTM4IDcxOGMyMjUtMTkxIDU3OC0xMDAgNjQ5IDE2NiA0Ni03MTMtODkzLTExMzQtMTQwOC0xMDIyQzU5Ny05OCAzOTUgOTIgNDc0IDMyNmMxNjEgNDc1LTk2IDMyOC00NyA2Mi01MSAxNjItMTk5IDE2NS0yNDggNjNDNyA3MDMgMTk2IDkzMiAzNzEgOTA0YzE3OC0yNyAyOTktMjQzIDIzMi01NTEtNjUtMzAwIDM0OS00NjEgNjM4LTI3MSAzNjYgMjQwIDMxNSA1MTggMjk3IDYzNlpNIDE0MjAgLTE1OGMyMDkgNDkgNzU5IDQzMCA3NzkgNzkyVi02Yy0xMi00My0xMTgtMTQyLTIwNC0xNTJoLTU3NVpNIDY5NSAtMTU4QzQ4MC02NCAzMjggMTUwIDM3MSA0NTEgMzAwIDM1MSAxMDEgMzEzLTEgNTEyYzAtMzc5IDk1LTU3NiAyMjAtNjcwaDQ3NlpNIDE1NyAtMTU3Qzk4LTEzMi0zIDQyLTMgMTc0bDQtMzMyIDE1NiAxWk0gMjEwNCAtMTU4YzQwIDE4IDgxIDUzIDk2IDgydi04MmgtOTZaIiBzdHlsZT0iZmlsbDojYjUzNTJiO2ZpbGwtcnVsZTpub256ZXJvIi8+PC9nPjwvc3ZnPg==");
        -webkit-mask-image:radial-gradient(circle at 5% 7%, #000 0%, #000 calc(var(--hm-r0) * 0.55), transparent var(--hm-r0)),
          radial-gradient(circle at 11% 6%, #000 0%, #000 calc(var(--hm-r1) * 0.55), transparent var(--hm-r1)),
          radial-gradient(circle at 17% 8%, #000 0%, #000 calc(var(--hm-r2) * 0.55), transparent var(--hm-r2)),
          radial-gradient(circle at 23% 11%, #000 0%, #000 calc(var(--hm-r3) * 0.55), transparent var(--hm-r3)),
          radial-gradient(circle at 28% 16%, #000 0%, #000 calc(var(--hm-r4) * 0.55), transparent var(--hm-r4)),
          radial-gradient(circle at 31% 22%, #000 0%, #000 calc(var(--hm-r5) * 0.55), transparent var(--hm-r5)),
          radial-gradient(circle at 30% 28%, #000 0%, #000 calc(var(--hm-r6) * 0.55), transparent var(--hm-r6)),
          radial-gradient(circle at 26% 30%, #000 0%, #000 calc(var(--hm-r7) * 0.55), transparent var(--hm-r7));
        mask-image:radial-gradient(circle at 5% 7%, #000 0%, #000 calc(var(--hm-r0) * 0.55), transparent var(--hm-r0)),
          radial-gradient(circle at 11% 6%, #000 0%, #000 calc(var(--hm-r1) * 0.55), transparent var(--hm-r1)),
          radial-gradient(circle at 17% 8%, #000 0%, #000 calc(var(--hm-r2) * 0.55), transparent var(--hm-r2)),
          radial-gradient(circle at 23% 11%, #000 0%, #000 calc(var(--hm-r3) * 0.55), transparent var(--hm-r3)),
          radial-gradient(circle at 28% 16%, #000 0%, #000 calc(var(--hm-r4) * 0.55), transparent var(--hm-r4)),
          radial-gradient(circle at 31% 22%, #000 0%, #000 calc(var(--hm-r5) * 0.55), transparent var(--hm-r5)),
          radial-gradient(circle at 30% 28%, #000 0%, #000 calc(var(--hm-r6) * 0.55), transparent var(--hm-r6)),
          radial-gradient(circle at 26% 30%, #000 0%, #000 calc(var(--hm-r7) * 0.55), transparent var(--hm-r7));
      }
      .tw-card[data-paper="红绸"]:not(.editing):not(:focus-within):has(> .tw-card-main > .tw-card-head:hover) .tw-card-noise::before{ animation:bm-hong-ms3 4.55s linear 1 0s; }
      .tw-card[data-paper="红绸"] .tw-card-noise::after{
        background-image:url("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2MDAgMzAwIiB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIj48ZyB0cmFuc2Zvcm09Im1hdHJpeCgwLjA3ODcxMiwwLDAsMC4wNzg3MTIsMjMuMDM0ODg0LDI4LjYyNTYzNykiPjxwYXRoIGQ9Ik0gMTg5NSAxODE3Yy0xNTcgMjEtNDExIDEwNC02NDYgMzE2LTIzNCAyMTMtMzIzIDI4Ny00MjEgMzIzLTIzNSA4NC01MDYtMzItMjgyLTM0OSAxODItMjU3IDI1OS00MzMgMTctNTEwLTE1NS00OS0zODMtMjg3LTU5LTUzMyAyOTgtMjI2IDM1Ni0zNjUgMzAzLTYyMy00MC0xOTMgMzQxLTIwMCA0OTUgMjAgMTUyIDIyMS03MiA1NjggMTUxIDQ2MSAyMjEtMTA1IDM1OS0xNjUgNDcyLTczIDE4NiAxNTMtODIgNDk0LTE3MCA1OTMtODcgOTggMTk5LTIzMCAzNjAgOTggMTMtNDcgMzgtMTcxIDUxLTI1NCA0My0yODUtMTktNDAyLTk1LTQ5MC0yNDAtMjc4LTY1OCAxMjQtNjIwIDYgMTQ5LTQ2Mi0zNDMtODI3LTYwOS03MTItMTAzIDQ1LTE1MCAxMjItMTY0IDIwNi0xNyA5NyAzNiAxNjUgMzYgMjc1IDAgMjI1LTI5OSA0NjgtNDgwIDYzMy0xNzYgMTYyLTE4NCAzOTktNTcgNDkzIDI3NCAyMDQgNTk3LTE0OSAxMzcgNTEwLTIzNyAzNDAgMTM1IDg5NCA3NzcgNDY4IDQ4Mi0zMjIgNzEzLTM4OSAxMDQ1LTM2NC0xODktNzUtNDA1LTIxOC0yNDEtNDk0Wk0gMjE5OSAxNTIzczMgMTIxLTY5IDExMWMyIDEzMS0yMiAyNDMtMjE4IDMzMSAwIDE4MCAxMjggMjkyIDI4NyAyOTN2LTczNVpNNzcgNzAzYy0xMCAxMjMgNzMgMjc4IDI2MyAyNzgtODEgMTc0LTM0MiAyNDUtMzQyIDQ5M2wyLTY3MmMwLTQyIDMzLTg5IDc3LTk5Wk0gMjIwMCAyMjc3Yy0xNiA1LTQ4IDQtNzUtNiAyMCAyNCA1NiA4Ni03MCA3OSA2OCAzNSAxMjMgMTI0IDE0NSAyMjB2LTI5M1oiIHN0eWxlPSJmaWxsOiNiNTM1MmI7ZmlsbC1ydWxlOm5vbnplcm8iLz48L2c+PC9zdmc+");
        -webkit-mask-image:radial-gradient(circle at 14% 13%, #000 0%, #000 calc(var(--hm-r0) * 0.55), transparent var(--hm-r0)),
          radial-gradient(circle at 20% 18%, #000 0%, #000 calc(var(--hm-r1) * 0.55), transparent var(--hm-r1)),
          radial-gradient(circle at 25% 26%, #000 0%, #000 calc(var(--hm-r2) * 0.55), transparent var(--hm-r2)),
          radial-gradient(circle at 28% 36%, #000 0%, #000 calc(var(--hm-r3) * 0.55), transparent var(--hm-r3)),
          radial-gradient(circle at 29% 47%, #000 0%, #000 calc(var(--hm-r4) * 0.55), transparent var(--hm-r4)),
          radial-gradient(circle at 25% 57%, #000 0%, #000 calc(var(--hm-r5) * 0.55), transparent var(--hm-r5)),
          radial-gradient(circle at 17% 62%, #000 0%, #000 calc(var(--hm-r6) * 0.55), transparent var(--hm-r6)),
          radial-gradient(circle at 9% 66%, #000 0%, #000 calc(var(--hm-r7) * 0.55), transparent var(--hm-r7)),
          radial-gradient(circle at 6% 76%, #000 0%, #000 calc(var(--hm-r8) * 0.55), transparent var(--hm-r8)),
          radial-gradient(circle at 9% 86%, #000 0%, #000 calc(var(--hm-r9) * 0.55), transparent var(--hm-r9)),
          radial-gradient(circle at 15% 90%, #000 0%, #000 calc(var(--hm-r10) * 0.55), transparent var(--hm-r10));
        mask-image:radial-gradient(circle at 14% 13%, #000 0%, #000 calc(var(--hm-r0) * 0.55), transparent var(--hm-r0)),
          radial-gradient(circle at 20% 18%, #000 0%, #000 calc(var(--hm-r1) * 0.55), transparent var(--hm-r1)),
          radial-gradient(circle at 25% 26%, #000 0%, #000 calc(var(--hm-r2) * 0.55), transparent var(--hm-r2)),
          radial-gradient(circle at 28% 36%, #000 0%, #000 calc(var(--hm-r3) * 0.55), transparent var(--hm-r3)),
          radial-gradient(circle at 29% 47%, #000 0%, #000 calc(var(--hm-r4) * 0.55), transparent var(--hm-r4)),
          radial-gradient(circle at 25% 57%, #000 0%, #000 calc(var(--hm-r5) * 0.55), transparent var(--hm-r5)),
          radial-gradient(circle at 17% 62%, #000 0%, #000 calc(var(--hm-r6) * 0.55), transparent var(--hm-r6)),
          radial-gradient(circle at 9% 66%, #000 0%, #000 calc(var(--hm-r7) * 0.55), transparent var(--hm-r7)),
          radial-gradient(circle at 6% 76%, #000 0%, #000 calc(var(--hm-r8) * 0.55), transparent var(--hm-r8)),
          radial-gradient(circle at 9% 86%, #000 0%, #000 calc(var(--hm-r9) * 0.55), transparent var(--hm-r9)),
          radial-gradient(circle at 15% 90%, #000 0%, #000 calc(var(--hm-r10) * 0.55), transparent var(--hm-r10));
      }
      .tw-card[data-paper="红绸"]:not(.editing):not(:focus-within):has(> .tw-card-main > .tw-card-head:hover) .tw-card-noise::after{ animation:bm-hong-ms2 4.55s linear 1 0s; }
      .tw-card[data-paper="红绸"] .tw-card-main::before{
        background-image:url("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2MDAgMzAwIiB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIj48ZyB0cmFuc2Zvcm09Im1hdHJpeCgwLjA3ODcxMiwwLDAsMC4wNzg3MTIsMjMuMDM0ODg0LDI4LjYyNTYzNykiPjxwYXRoIGQ9Ik05NDIgNDI0YzEwNjIgMTIyLTg3NCAxMTM1LTY1IDgzNyA1MzAtMTk0LTcyIDM3OSAxOCAzNDEgMTQyLTYwIDI0OSA4IDE0NSAxNDMtOTMgMTIxLTE0NSAyMTUtMTA1IDI0NiAzNyAyOCA5NC0xOCAxNTctMTIxLTU5IDcyMi03MzcgNTQ5LTQ0NiAyMjEgMjgxLTMxOCAzMDQtNDI5IDE5Ny0zOTQtMTAzIDM4LTE3OC03NiAxMS0yNjcgOTEtOTAgNTktNzgtMTk1IDIwLTEwNCA0MC0xNTQgMzUtMTg4LTIwLTQ3LTc1IDI3LTIwOCAzMjEtNDg3IDE5My0xODMgMjE2LTM5MSAxNTAtNTE5WiIgc3R5bGU9ImZpbGw6I2I1MzUyYjtmaWxsLXJ1bGU6bm9uemVybyIvPjwvZz48L3N2Zz4=");
        -webkit-mask-image:radial-gradient(circle at 16% 27%, #000 0%, #000 calc(var(--hm-r0) * 0.55), transparent var(--hm-r0)),
          radial-gradient(circle at 13% 35%, #000 0%, #000 calc(var(--hm-r1) * 0.55), transparent var(--hm-r1)),
          radial-gradient(circle at 9% 44%, #000 0%, #000 calc(var(--hm-r2) * 0.55), transparent var(--hm-r2)),
          radial-gradient(circle at 10% 51%, #000 0%, #000 calc(var(--hm-r3) * 0.55), transparent var(--hm-r3)),
          radial-gradient(circle at 13% 56%, #000 0%, #000 calc(var(--hm-r4) * 0.55), transparent var(--hm-r4)),
          radial-gradient(circle at 10% 63%, #000 0%, #000 calc(var(--hm-r5) * 0.55), transparent var(--hm-r5)),
          radial-gradient(circle at 11% 70%, #000 0%, #000 calc(var(--hm-r6) * 0.55), transparent var(--hm-r6));
        mask-image:radial-gradient(circle at 16% 27%, #000 0%, #000 calc(var(--hm-r0) * 0.55), transparent var(--hm-r0)),
          radial-gradient(circle at 13% 35%, #000 0%, #000 calc(var(--hm-r1) * 0.55), transparent var(--hm-r1)),
          radial-gradient(circle at 9% 44%, #000 0%, #000 calc(var(--hm-r2) * 0.55), transparent var(--hm-r2)),
          radial-gradient(circle at 10% 51%, #000 0%, #000 calc(var(--hm-r3) * 0.55), transparent var(--hm-r3)),
          radial-gradient(circle at 13% 56%, #000 0%, #000 calc(var(--hm-r4) * 0.55), transparent var(--hm-r4)),
          radial-gradient(circle at 10% 63%, #000 0%, #000 calc(var(--hm-r5) * 0.55), transparent var(--hm-r5)),
          radial-gradient(circle at 11% 70%, #000 0%, #000 calc(var(--hm-r6) * 0.55), transparent var(--hm-r6));
      }
      .tw-card[data-paper="红绸"]:not(.editing):not(:focus-within):has(> .tw-card-main > .tw-card-head:hover) .tw-card-main::before{ animation:bm-hong-ms0 4.55s linear 1 0s; }
      .tw-card[data-paper="红绸"] .tw-card-edge-top::after{
        background-image:url("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2MDAgMzAwIiB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIj48ZyB0cmFuc2Zvcm09Im1hdHJpeCgwLjA3ODcxMiwwLDAsMC4wNzg3MTIsMjMuMDM0ODg0LDI4LjYyNTYzNykiPjxwYXRoIGQ9Ik0gMTE2NSAxMjQ1Yy03Ni04My00NS0yNTcgODYtMjg5LTQxIDc1LTEzIDkzIDQ4IDkzIDI2MSAxIDQ1NS0xOTcgNTQ2LTg0IDU3IDcwIDM2IDIwMy0yMzYgNDg4LTIxMiAyMjEtMjQzIDM5MSAxNzkgODkgMjM2LTE2OCA0MjAgMjA4IDEyMiAzNDggNTAtNjkgMzEtMTQ5LTQwLTE0NC0xNTQgMTMtMjk3IDEwOC01MjEgMjMxLTE1MiA4NS0yMjktNy0xODQtMTU1IDMyLTEwNCAxNzQtMjYyIDI4Ni00MTMgMTE1LTE1NyAxOTYtMzI4LTMwLTE5My02NyA0MC0xOTQgOTctMjU2IDI5WiIgc3R5bGU9ImZpbGw6I2I1MzUyYjtmaWxsLXJ1bGU6bm9uemVybyIvPjwvZz48L3N2Zz4=");
        -webkit-mask-image:radial-gradient(circle at 18% 38%, #000 0%, #000 calc(var(--hm-r0) * 0.55), transparent var(--hm-r0)),
          radial-gradient(circle at 23% 38%, #000 0%, #000 calc(var(--hm-r1) * 0.55), transparent var(--hm-r1)),
          radial-gradient(circle at 27% 41%, #000 0%, #000 calc(var(--hm-r2) * 0.55), transparent var(--hm-r2)),
          radial-gradient(circle at 22% 48%, #000 0%, #000 calc(var(--hm-r3) * 0.55), transparent var(--hm-r3)),
          radial-gradient(circle at 18% 56%, #000 0%, #000 calc(var(--hm-r4) * 0.55), transparent var(--hm-r4)),
          radial-gradient(circle at 23% 58%, #000 0%, #000 calc(var(--hm-r5) * 0.55), transparent var(--hm-r5)),
          radial-gradient(circle at 28% 57%, #000 0%, #000 calc(var(--hm-r6) * 0.55), transparent var(--hm-r6)),
          radial-gradient(circle at 30% 51%, #000 0%, #000 calc(var(--hm-r7) * 0.55), transparent var(--hm-r7));
        mask-image:radial-gradient(circle at 18% 38%, #000 0%, #000 calc(var(--hm-r0) * 0.55), transparent var(--hm-r0)),
          radial-gradient(circle at 23% 38%, #000 0%, #000 calc(var(--hm-r1) * 0.55), transparent var(--hm-r1)),
          radial-gradient(circle at 27% 41%, #000 0%, #000 calc(var(--hm-r2) * 0.55), transparent var(--hm-r2)),
          radial-gradient(circle at 22% 48%, #000 0%, #000 calc(var(--hm-r3) * 0.55), transparent var(--hm-r3)),
          radial-gradient(circle at 18% 56%, #000 0%, #000 calc(var(--hm-r4) * 0.55), transparent var(--hm-r4)),
          radial-gradient(circle at 23% 58%, #000 0%, #000 calc(var(--hm-r5) * 0.55), transparent var(--hm-r5)),
          radial-gradient(circle at 28% 57%, #000 0%, #000 calc(var(--hm-r6) * 0.55), transparent var(--hm-r6)),
          radial-gradient(circle at 30% 51%, #000 0%, #000 calc(var(--hm-r7) * 0.55), transparent var(--hm-r7));
      }
      .tw-card[data-paper="红绸"]:not(.editing):not(:focus-within):has(> .tw-card-main > .tw-card-head:hover) .tw-card-edge-top::after{ animation:bm-hong-ms1 4.55s linear 1 0s; }
      .tw-card[data-paper="红绸"] .tw-card-edge-bottom::before{
        background-image:url("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2MDAgMzAwIiB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIj48ZyB0cmFuc2Zvcm09Im1hdHJpeCgwLjA3ODcxMiwwLDAsMC4wNzg3MTIsMjMuMDM0ODg0LDI4LjYyNTYzNykiPjxwYXRoIGQ9Ik0xMDIgMTY1NmM0NiAxNzAgMjc0IDE5NCA0MDEgMTc3LTM3NSAzNDctNDIyIDcxNy0xNzkgOTUzIDEzMiAxMjggMzEyIDE2NSA1MjggODIgNDk3LTE5MiA5NjQtNjYxIDEyNTYtNDE4IDEzNSAxMTIgOTQgNDU2IDIwIDU5OC0xMTktNzYtMjQ1LTEyMi00NTIgMCAyNzEtMzkxIDgyLTQ1NC00OTYtMzUtMjM3IDE3Mi00ODUgMjc5LTc3MiAxODctMjA2LTY2LTM3NC0yNTktMzk4LTc4My0yMC00NDEgNDMtNjY0IDkyLTc2MVpNMCAzMjQydi01MjdjNTIgNDE5IDIzNCA0OTcgNDE5IDUyN0gwWk0gMjAwNCAzMDI1Yy0yNzYgMTMxLTUxMiAxMDktMzIyLTIxNS0xNTUgMTkxLTU3MCA0MDktODc4IDQzMWg4OTRjMTMzLTIxIDI2Ni0xMzUgMzA2LTIxNlpNIDIyMDIgMjkzNmMtMzAgMTQ2LTkxIDE4Mi0xNzAgMTA2IDAgNzYtMTEyIDE5My0yMzYgMTk5bDQwNiAxdi0zMDZaIiBzdHlsZT0iZmlsbDojYjUzNTJiO2ZpbGwtcnVsZTpub256ZXJvIi8+PC9nPjwvc3ZnPg==");
        -webkit-mask-image:radial-gradient(circle at 5% 88%, #000 0%, #000 calc(var(--hm-r0) * 0.55), transparent var(--hm-r0)),
          radial-gradient(circle at 5% 80%, #000 0%, #000 calc(var(--hm-r1) * 0.55), transparent var(--hm-r1)),
          radial-gradient(circle at 8% 73%, #000 0%, #000 calc(var(--hm-r2) * 0.55), transparent var(--hm-r2)),
          radial-gradient(circle at 15% 71%, #000 0%, #000 calc(var(--hm-r3) * 0.55), transparent var(--hm-r3)),
          radial-gradient(circle at 23% 71%, #000 0%, #000 calc(var(--hm-r4) * 0.55), transparent var(--hm-r4)),
          radial-gradient(circle at 29% 74%, #000 0%, #000 calc(var(--hm-r5) * 0.55), transparent var(--hm-r5)),
          radial-gradient(circle at 29% 82%, #000 0%, #000 calc(var(--hm-r6) * 0.55), transparent var(--hm-r6)),
          radial-gradient(circle at 24% 88%, #000 0%, #000 calc(var(--hm-r7) * 0.55), transparent var(--hm-r7)),
          radial-gradient(circle at 30% 90%, #000 0%, #000 calc(var(--hm-r8) * 0.55), transparent var(--hm-r8));
        mask-image:radial-gradient(circle at 5% 88%, #000 0%, #000 calc(var(--hm-r0) * 0.55), transparent var(--hm-r0)),
          radial-gradient(circle at 5% 80%, #000 0%, #000 calc(var(--hm-r1) * 0.55), transparent var(--hm-r1)),
          radial-gradient(circle at 8% 73%, #000 0%, #000 calc(var(--hm-r2) * 0.55), transparent var(--hm-r2)),
          radial-gradient(circle at 15% 71%, #000 0%, #000 calc(var(--hm-r3) * 0.55), transparent var(--hm-r3)),
          radial-gradient(circle at 23% 71%, #000 0%, #000 calc(var(--hm-r4) * 0.55), transparent var(--hm-r4)),
          radial-gradient(circle at 29% 74%, #000 0%, #000 calc(var(--hm-r5) * 0.55), transparent var(--hm-r5)),
          radial-gradient(circle at 29% 82%, #000 0%, #000 calc(var(--hm-r6) * 0.55), transparent var(--hm-r6)),
          radial-gradient(circle at 24% 88%, #000 0%, #000 calc(var(--hm-r7) * 0.55), transparent var(--hm-r7)),
          radial-gradient(circle at 30% 90%, #000 0%, #000 calc(var(--hm-r8) * 0.55), transparent var(--hm-r8));
      }
      .tw-card[data-paper="红绸"]:not(.editing):not(:focus-within):has(> .tw-card-main > .tw-card-head:hover) .tw-card-edge-bottom::before{ animation:bm-hong-ms4 4.55s linear 1 0s; }
      @keyframes bm-hong-ms3{
        0.00% { --hm-r0:0%; }
        2.53% { --hm-r1:0%; }
        5.05% { --hm-r2:0%; }
        7.47% { --hm-r0:19%; animation-timing-function:cubic-bezier(.16,.72,.3,1); }
        7.58% { --hm-r3:0%; }
        10.00% { --hm-r1:20%; animation-timing-function:cubic-bezier(.16,.72,.3,1); }
        10.11% { --hm-r4:0%; }
        12.53% { --hm-r2:21%; animation-timing-function:cubic-bezier(.16,.72,.3,1); }
        12.64% { --hm-r5:0%; }
        15.05% { --hm-r3:21%; animation-timing-function:cubic-bezier(.16,.72,.3,1); }
        15.16% { --hm-r6:0%; }
        17.58% { --hm-r4:21%; animation-timing-function:cubic-bezier(.16,.72,.3,1); }
        17.69% { --hm-r7:0%; }
        20.11% { --hm-r5:22%; animation-timing-function:cubic-bezier(.16,.72,.3,1); }
        22.64% { --hm-r6:22%; animation-timing-function:cubic-bezier(.16,.72,.3,1); }
        25.16% { --hm-r7:24%; animation-timing-function:cubic-bezier(.16,.72,.3,1); }
        81.76% { --hm-r7:24%; }
        83.34% { --hm-r6:22%; }
        84.92% { --hm-r5:22%; }
        86.51% { --hm-r4:21%; }
        86.59% { --hm-r7:0%; animation-timing-function:cubic-bezier(.4,0,.2,1); }
        88.09% { --hm-r3:21%; }
        88.18% { --hm-r6:0%; animation-timing-function:cubic-bezier(.4,0,.2,1); }
        89.67% { --hm-r2:21%; }
        89.76% { --hm-r5:0%; animation-timing-function:cubic-bezier(.4,0,.2,1); }
        91.25% { --hm-r1:20%; }
        91.34% { --hm-r4:0%; animation-timing-function:cubic-bezier(.4,0,.2,1); }
        92.84% { --hm-r0:19%; }
        92.92% { --hm-r3:0%; animation-timing-function:cubic-bezier(.4,0,.2,1); }
        94.51% { --hm-r2:0%; animation-timing-function:cubic-bezier(.4,0,.2,1); }
        96.09% { --hm-r1:0%; animation-timing-function:cubic-bezier(.4,0,.2,1); }
        97.67% { --hm-r0:0%; animation-timing-function:cubic-bezier(.4,0,.2,1); }
        100.00% {  }
      }
      @keyframes bm-hong-ms2{
        0.00% {  }
        10.99% { --hm-r0:0%; }
        13.52% { --hm-r1:0%; }
        16.04% { --hm-r2:0%; }
        18.46% { --hm-r0:19%; animation-timing-function:cubic-bezier(.16,.72,.3,1); }
        18.57% { --hm-r3:0%; }
        20.99% { --hm-r1:20%; animation-timing-function:cubic-bezier(.16,.72,.3,1); }
        21.10% { --hm-r4:0%; }
        23.52% { --hm-r2:20%; animation-timing-function:cubic-bezier(.16,.72,.3,1); }
        23.63% { --hm-r5:0%; }
        26.04% { --hm-r3:21%; animation-timing-function:cubic-bezier(.16,.72,.3,1); }
        26.15% { --hm-r6:0%; }
        28.57% { --hm-r4:21%; animation-timing-function:cubic-bezier(.16,.72,.3,1); }
        28.68% { --hm-r7:0%; }
        31.10% { --hm-r5:21%; animation-timing-function:cubic-bezier(.16,.72,.3,1); }
        31.21% { --hm-r8:0%; }
        33.63% { --hm-r6:21%; animation-timing-function:cubic-bezier(.16,.72,.3,1); }
        33.74% { --hm-r9:0%; }
        36.15% { --hm-r7:21%; animation-timing-function:cubic-bezier(.16,.72,.3,1); }
        36.26% { --hm-r10:0%; }
        38.68% { --hm-r8:22%; animation-timing-function:cubic-bezier(.16,.72,.3,1); }
        41.21% { --hm-r9:22%; animation-timing-function:cubic-bezier(.16,.72,.3,1); }
        43.74% { --hm-r10:24%; animation-timing-function:cubic-bezier(.16,.72,.3,1); }
        81.76% { --hm-r10:24%; }
        83.34% { --hm-r9:22%; }
        84.92% { --hm-r8:22%; }
        86.51% { --hm-r7:21%; }
        86.59% { --hm-r10:0%; animation-timing-function:cubic-bezier(.4,0,.2,1); }
        88.09% { --hm-r6:21%; }
        88.18% { --hm-r9:0%; animation-timing-function:cubic-bezier(.4,0,.2,1); }
        89.67% { --hm-r5:21%; }
        89.76% { --hm-r8:0%; animation-timing-function:cubic-bezier(.4,0,.2,1); }
        91.25% { --hm-r4:21%; }
        91.34% { --hm-r7:0%; animation-timing-function:cubic-bezier(.4,0,.2,1); }
        92.84% { --hm-r3:21%; }
        92.92% { --hm-r6:0%; animation-timing-function:cubic-bezier(.4,0,.2,1); }
        94.42% { --hm-r2:20%; }
        94.51% { --hm-r5:0%; animation-timing-function:cubic-bezier(.4,0,.2,1); }
        96.00% { --hm-r1:20%; }
        96.09% { --hm-r4:0%; animation-timing-function:cubic-bezier(.4,0,.2,1); }
        97.58% { --hm-r0:19%; }
        97.67% { --hm-r3:0%; animation-timing-function:cubic-bezier(.4,0,.2,1); }
        99.25% { --hm-r2:0%; animation-timing-function:cubic-bezier(.4,0,.2,1); }
        100.84% { --hm-r1:0%; animation-timing-function:cubic-bezier(.4,0,.2,1); }
        102.42% { --hm-r0:0%; animation-timing-function:cubic-bezier(.4,0,.2,1); }
      }
      @keyframes bm-hong-ms0{
        0.00% {  }
        24.62% { --hm-r0:0%; }
        27.14% { --hm-r1:0%; }
        29.67% { --hm-r2:0%; }
        32.09% { --hm-r0:17%; animation-timing-function:cubic-bezier(.16,.72,.3,1); }
        32.20% { --hm-r3:0%; }
        34.62% { --hm-r1:18%; animation-timing-function:cubic-bezier(.16,.72,.3,1); }
        34.73% { --hm-r4:0%; }
        37.14% { --hm-r2:18%; animation-timing-function:cubic-bezier(.16,.72,.3,1); }
        37.25% { --hm-r5:0%; }
        39.67% { --hm-r3:18%; animation-timing-function:cubic-bezier(.16,.72,.3,1); }
        39.78% { --hm-r6:0%; }
        42.20% { --hm-r4:18%; animation-timing-function:cubic-bezier(.16,.72,.3,1); }
        44.73% { --hm-r5:19%; animation-timing-function:cubic-bezier(.16,.72,.3,1); }
        47.25% { --hm-r6:20%; animation-timing-function:cubic-bezier(.16,.72,.3,1); }
        81.76% { --hm-r6:20%; }
        83.34% { --hm-r5:19%; }
        84.92% { --hm-r4:18%; }
        86.51% { --hm-r3:18%; }
        86.59% { --hm-r6:0%; animation-timing-function:cubic-bezier(.4,0,.2,1); }
        88.09% { --hm-r2:18%; }
        88.18% { --hm-r5:0%; animation-timing-function:cubic-bezier(.4,0,.2,1); }
        89.67% { --hm-r1:18%; }
        89.76% { --hm-r4:0%; animation-timing-function:cubic-bezier(.4,0,.2,1); }
        91.25% { --hm-r0:17%; }
        91.34% { --hm-r3:0%; animation-timing-function:cubic-bezier(.4,0,.2,1); }
        92.92% { --hm-r2:0%; animation-timing-function:cubic-bezier(.4,0,.2,1); }
        94.51% { --hm-r1:0%; animation-timing-function:cubic-bezier(.4,0,.2,1); }
        96.09% { --hm-r0:0%; animation-timing-function:cubic-bezier(.4,0,.2,1); }
        100.00% {  }
      }
      @keyframes bm-hong-ms1{
        0.00% {  }
        35.60% { --hm-r0:0%; }
        38.13% { --hm-r1:0%; }
        40.66% { --hm-r2:0%; }
        43.08% { --hm-r0:17%; animation-timing-function:cubic-bezier(.16,.72,.3,1); }
        43.19% { --hm-r3:0%; }
        45.60% { --hm-r1:17%; animation-timing-function:cubic-bezier(.16,.72,.3,1); }
        45.71% { --hm-r4:0%; }
        48.13% { --hm-r2:18%; animation-timing-function:cubic-bezier(.16,.72,.3,1); }
        48.24% { --hm-r5:0%; }
        50.66% { --hm-r3:18%; animation-timing-function:cubic-bezier(.16,.72,.3,1); }
        50.77% { --hm-r6:0%; }
        53.19% { --hm-r4:18%; animation-timing-function:cubic-bezier(.16,.72,.3,1); }
        53.30% { --hm-r7:0%; }
        55.71% { --hm-r5:18%; animation-timing-function:cubic-bezier(.16,.72,.3,1); }
        58.24% { --hm-r6:19%; animation-timing-function:cubic-bezier(.16,.72,.3,1); }
        60.77% { --hm-r7:20%; animation-timing-function:cubic-bezier(.16,.72,.3,1); }
        81.76% { --hm-r7:20%; }
        83.34% { --hm-r6:19%; }
        84.92% { --hm-r5:18%; }
        86.51% { --hm-r4:18%; }
        86.59% { --hm-r7:0%; animation-timing-function:cubic-bezier(.4,0,.2,1); }
        88.09% { --hm-r3:18%; }
        88.18% { --hm-r6:0%; animation-timing-function:cubic-bezier(.4,0,.2,1); }
        89.67% { --hm-r2:18%; }
        89.76% { --hm-r5:0%; animation-timing-function:cubic-bezier(.4,0,.2,1); }
        91.25% { --hm-r1:17%; }
        91.34% { --hm-r4:0%; animation-timing-function:cubic-bezier(.4,0,.2,1); }
        92.84% { --hm-r0:17%; }
        92.92% { --hm-r3:0%; animation-timing-function:cubic-bezier(.4,0,.2,1); }
        94.51% { --hm-r2:0%; animation-timing-function:cubic-bezier(.4,0,.2,1); }
        96.09% { --hm-r1:0%; animation-timing-function:cubic-bezier(.4,0,.2,1); }
        97.67% { --hm-r0:0%; animation-timing-function:cubic-bezier(.4,0,.2,1); }
        100.00% {  }
      }
      @keyframes bm-hong-ms4{
        0.00% {  }
        48.79% { --hm-r0:0%; }
        51.32% { --hm-r1:0%; }
        53.85% { --hm-r2:0%; }
        56.26% { --hm-r0:19%; animation-timing-function:cubic-bezier(.16,.72,.3,1); }
        56.37% { --hm-r3:0%; }
        58.79% { --hm-r1:20%; animation-timing-function:cubic-bezier(.16,.72,.3,1); }
        58.90% { --hm-r4:0%; }
        61.32% { --hm-r2:21%; animation-timing-function:cubic-bezier(.16,.72,.3,1); }
        61.43% { --hm-r5:0%; }
        63.85% { --hm-r3:21%; animation-timing-function:cubic-bezier(.16,.72,.3,1); }
        63.96% { --hm-r6:0%; }
        66.37% { --hm-r4:21%; animation-timing-function:cubic-bezier(.16,.72,.3,1); }
        66.48% { --hm-r7:0%; }
        68.90% { --hm-r5:21%; animation-timing-function:cubic-bezier(.16,.72,.3,1); }
        69.01% { --hm-r8:0%; }
        71.43% { --hm-r6:21%; animation-timing-function:cubic-bezier(.16,.72,.3,1); }
        73.96% { --hm-r7:22%; animation-timing-function:cubic-bezier(.16,.72,.3,1); }
        76.48% { --hm-r8:24%; animation-timing-function:cubic-bezier(.16,.72,.3,1); }
        81.76% { --hm-r8:24%; }
        83.34% { --hm-r7:22%; }
        84.92% { --hm-r6:21%; }
        86.51% { --hm-r5:21%; }
        86.59% { --hm-r8:0%; animation-timing-function:cubic-bezier(.4,0,.2,1); }
        88.09% { --hm-r4:21%; }
        88.18% { --hm-r7:0%; animation-timing-function:cubic-bezier(.4,0,.2,1); }
        89.67% { --hm-r3:21%; }
        89.76% { --hm-r6:0%; animation-timing-function:cubic-bezier(.4,0,.2,1); }
        91.25% { --hm-r2:21%; }
        91.34% { --hm-r5:0%; animation-timing-function:cubic-bezier(.4,0,.2,1); }
        92.84% { --hm-r1:20%; }
        92.92% { --hm-r4:0%; animation-timing-function:cubic-bezier(.4,0,.2,1); }
        94.42% { --hm-r0:19%; }
        94.51% { --hm-r3:0%; animation-timing-function:cubic-bezier(.4,0,.2,1); }
        96.09% { --hm-r2:0%; animation-timing-function:cubic-bezier(.4,0,.2,1); }
        97.67% { --hm-r1:0%; animation-timing-function:cubic-bezier(.4,0,.2,1); }
        99.25% { --hm-r0:0%; animation-timing-function:cubic-bezier(.4,0,.2,1); }
        100.00% {  }
      }

      .tw-card[data-paper="红绸"] .tw-card-main::after{
        content:''; position:absolute; inset:0; pointer-events:none; z-index:0;
        background-image:url("data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgNjAwIDMwMCIgdmVyc2lvbj0iMS4xIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHN0eWxlPSJmaWxsLXJ1bGU6ZXZlbm9kZDtjbGlwLXJ1bGU6ZXZlbm9kZDtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6MS41Ij48ZyB0cmFuc2Zvcm09Im1hdHJpeCgxLjQ0NTc4MywwLDAsMC45NzcxOTksMjEuNjg2NzQ3LDQuODg1OTkzKSI+PHJlY3QgeD0iLTE1IiB5PSItNSIgd2lkdGg9IjQxNSIgaGVpZ2h0PSIzMDciIHN0eWxlPSJmaWxsOndoaXRlIi8+PC9nPjxnIHRyYW5zZm9ybT0ibWF0cml4KDEuMzI4NTI2LDAsMCwxLjEwNjM0MiwxODMuMzI2MzEzLC0xMy43Mzg2NTEpIj48cmVjdCB4PSIyMS41ODMiIHk9IjI3LjA1MSIgd2lkdGg9IjI3NS40MTciIGhlaWdodD0iMjQxLjg5OCIgc3R5bGU9ImZpbGw6bm9uZTtzdHJva2U6cmdiKDIyNCwxODYsMTc5KTtzdHJva2Utd2lkdGg6MC44MnB4Ii8+PC9nPjxnIHRyYW5zZm9ybT0ibWF0cml4KDAuMjUxMjU2LDAsMCwwLjI1MTI1NiwyODUuMzc3MDIzLC0xMi45NTY0MTEpIj48ZyB0cmFuc2Zvcm09Im1hdHJpeCg1MCwwLDAsNTAsNzA4LjM0NzkzOCwyMzMuNjQ5NzE1KSIvPjx0ZXh0IHg9IjE1Ni40NDhweCIgeT0iMjMzLjY1cHgiIHN0eWxlPSInU291cmNlIEhhbiBTZXJpZiBDTicsIHNlcmlmO2ZvbnQtc2l6ZTo1MHB4O2ZpbGw6cmdiKDIyNCwxODYsMTc5KSI+Qjx0c3BhbiB4PSIxODguNTk4cHggMjI0LjE5OHB4IDI3My4xNDhweCAzMDYuNTQ4cHggMzQ1LjQ5OHB4ICIgeT0iMjMzLjY1cHggMjMzLjY1cHggMjMzLjY1cHggMjMzLjY1cHggMjMzLjY1cHggIj5BTUJPTzwvdHNwYW4+IElNTTx0c3BhbiB4PSI1MTMuNjQ4cHggNTUwLjk0OHB4IDU4NC42OThweCA2MTMuODQ4cHggNjQ5LjI5OHB4IDY4MC40OThweCAiIHk9IjIzMy42NXB4IDIzMy42NXB4IDIzMy42NXB4IDIzMy42NXB4IDIzMy42NXB4IDIzMy42NXB4ICI+T1JUQUxTPC90c3Bhbj48L3RleHQ+PC9nPjwvc3ZnPg==");
        background-size:100% 100%; background-repeat:no-repeat; background-position:center;
      }`;
  },

  render() {
    return `<div class="bm-sticker-红绸"><div class="bm-sticker-inner">${this.preview}</div></div>`;
  },
};

window.__bamboo_material_红绸 = material;
