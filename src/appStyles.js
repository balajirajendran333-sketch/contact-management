/* Replace the whole existing `const appStyles = ...` block in your file with this one.
   No Tailwind needed. Change any hex value inside :root / :root.dark to re-colour the app. */
const appStyles = (() => {
const sp = {0:0,"0\\.5":2,1:4,"1\\.5":6,2:8,"2\\.5":10,3:12,4:16,5:20,6:24,9:36,10:40};
const g = (p, f, s = "") => Object.entries(sp).map(([k, v]) => `.${p}-${k}${s}{${f(v)}}`).join("");
const sz = {2:8,4:16,8:32,9:36,10:40,16:64,20:80,36:144,44:176,60:240,64:256};
const spacing =
  g("p", v => `padding:${v}px`) + g("px", v => `padding-inline:${v}px`) + g("py", v => `padding-block:${v}px`) +
  g("pt", v => `padding-top:${v}px`) + g("pl", v => `padding-left:${v}px`) +
  g("mt", v => `margin-top:${v}px`) + g("mb", v => `margin-bottom:${v}px`) +
  g("mr", v => `margin-right:${v}px`) + g("ml", v => `margin-left:${v}px`) +
  g("gap", v => `gap:${v}px`) + g("space-y", v => `margin-top:${v}px`, ">*+*");
const sizes = Object.entries(sz).map(([k, v]) => `.w-${k}{width:${v}px}.h-${k}{height:${v}px}`).join("");

return String.raw`
:root{
 --bg:#e9efed;--surface:#fbfdfc;--soft:#f2f6f5;--tint:#dcefeb;--tint2:#e3eae8;--glass:rgba(251,253,252,.9);
 --line:#d3ddd9;--line2:#bccac5;--ink:#12201f;--ink2:#38504d;--muted:#647b77;--faint:#93a6a2;
 --brand:#0f766e;--brand-h:#0b5f59;--link:#0f766e;--accent-soft:#c9e8e2;--side:#0d2f2e;--bar:#163f3c;
 --danger:#c2374a;--danger-h:#a52a3b;--ok:#15803d;--warn-bg:#fdf0d2;--warn-ink:#7a4d06;--warn-t:#92580a;
 --emerald-bg:#d9f2e3;--emerald-fg:#14603a;--sky-bg:#d8ebf7;--sky-fg:#1d5a80;--violet-bg:#e7defa;--violet-fg:#5a3a9c;
 --amber-bg:#fbeccb;--amber-fg:#8a5a0a;--rose-bg:#fbdde0;--rose-fg:#9b2338}
:root.dark{
 --bg:#0a1514;--surface:#112221;--soft:#0e1c1b;--tint:#153a37;--tint2:#1a3230;--glass:rgba(17,34,33,.9);
 --line:#22403d;--line2:#2f524f;--ink:#e5f1ef;--ink2:#c3d6d3;--muted:#8ea6a3;--faint:#62807c;
 --link:#5eead4;--accent-soft:#17504b;--side:#071110;--bar:#0b2a28;--ok:#4ade80;--warn-bg:#3a2b0a;--warn-ink:#f6d58e;--warn-t:#f2c86b;
 --emerald-bg:#12382a;--emerald-fg:#86e0ad;--sky-bg:#12334a;--sky-fg:#8ccbf0;--violet-bg:#2c2350;--violet-fg:#c4b0f5;
 --amber-bg:#43310c;--amber-fg:#f2c86b;--rose-bg:#4a1a24;--rose-fg:#f4a3b1}

/* reset (zero specificity so utilities always win) */
:where(.rolodex-shell),:where(.rolodex-shell *){box-sizing:border-box}
:where(.rolodex-shell) :where(h1,h2,h3,p){margin:0}
:where(.rolodex-shell) :where(h1,h2,h3){font-size:inherit;font-weight:inherit}
:where(.rolodex-shell) :where(button,input,select,textarea){font:inherit;color:inherit;margin:0}
:where(.rolodex-shell) :where(button){background:none;border:0;padding:0;cursor:pointer}
:where(.rolodex-shell) :where(a){color:inherit;text-decoration:none}
:where(.rolodex-shell) :where(table){border-collapse:collapse}
:where(.rolodex-shell) :where(th){text-align:left}
:where(.rolodex-shell) :where(svg){display:block;flex-shrink:0}
:where(.rolodex-shell) :where(input[type=checkbox]){accent-color:var(--brand)}

/* layout utilities */
${spacing}${sizes}
.flex{display:flex}.inline-flex{display:inline-flex}.grid{display:grid}.block{display:block}.inline{display:inline}.inline-block{display:inline-block}.hidden{display:none}
.fixed{position:fixed}.absolute{position:absolute}.relative{position:relative}.sticky{position:sticky}
.top-0{top:0}.left-0{left:0}.right-0{right:0}.bottom-0{bottom:0}.left-3{left:12px}.left-4{left:16px}.bottom-4{bottom:16px}.top-2\.5{top:10px}
.inset-y-0{top:0;bottom:0}.inset-0{inset:0}.inset-4{inset:16px}
.z-20{z-index:20}.z-30{z-index:30}.z-40{z-index:40}.z-50{z-index:50}.z-\[60\]{z-index:60}.z-\[70\]{z-index:70}
.flex-col{flex-direction:column}.flex-wrap{flex-wrap:wrap}.flex-1{flex:1 1 0%}.shrink-0{flex-shrink:0}
.items-start{align-items:flex-start}.items-center{align-items:center}
.justify-between{justify-content:space-between}.justify-center{justify-content:center}.justify-end{justify-content:flex-end}
.place-items-center{place-items:center}
.grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}
.w-full{width:100%}.h-full{height:100%}.max-w-full{max-width:100%}.max-w-md{max-width:28rem}.max-w-lg{max-width:32rem}.max-w-7xl{max-width:80rem}
.min-w-0{min-width:0}.min-w-\[220px\]{min-width:220px}.min-w-\[640px\]{min-width:640px}.min-h-screen{min-height:100vh}.min-h-\[160px\]{min-height:160px}
.mx-auto{margin-inline:auto}.ml-auto{margin-left:auto}.mt-auto{margin-top:auto}
.overflow-x-auto{overflow-x:auto}.truncate{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.whitespace-pre-wrap{white-space:pre-wrap}.break-all{word-break:break-all}
.hover\:underline:hover,.underline{text-decoration:underline}.cursor-pointer{cursor:pointer}.backdrop-blur{backdrop-filter:blur(8px)}
.transition{transition:background-color .15s,border-color .15s,color .15s,box-shadow .15s}

/* type */
.text-xs{font-size:12px}.text-sm{font-size:14px}.text-lg{font-size:18px}.text-xl{font-size:20px}.text-2xl{font-size:26px}.text-\[11px\]{font-size:11px}
.text-left{text-align:left}.text-right{text-align:right}.text-center{text-align:center}
.font-medium{font-weight:500}.font-semibold{font-weight:600}.font-bold{font-weight:700}.leading-none{line-height:1}

/* radius, borders, shadow */
.rounded{border-radius:4px}.rounded-lg{border-radius:10px}.rounded-xl{border-radius:14px}.rounded-full{border-radius:9999px}.rounded-t-xl{border-radius:14px 14px 0 0}
.border{border:1px solid var(--line)}.border-t{border-top:1px solid var(--line)}.border-b{border-bottom:1px solid var(--line)}.border-r{border-right:1px solid var(--line)}.border-l-2{border-left:2px solid var(--line)}
.border-slate-100,.border-slate-200{border-color:var(--line)}.border-slate-300{border-color:var(--line2)}.border-indigo-400{border-color:var(--brand)}
.\!border-rose-500{border-color:var(--danger)!important}
.last\:border-0:last-child{border-width:0}
.shadow-lg{box-shadow:0 8px 24px rgba(0,0,0,.18)}.shadow-xl{box-shadow:0 16px 48px rgba(0,0,0,.28)}
.outline-none,.focus\:outline-none:focus{outline:none}
.focus\:ring-2:focus,.focus-visible\:ring-2:focus-visible{outline:none;box-shadow:0 0 0 2px var(--surface),0 0 0 4px var(--brand)}
.disabled\:opacity-50:disabled{opacity:.5;cursor:not-allowed}

/* backgrounds */
.bg-white{background:var(--surface)}.bg-white\/90{background:var(--glass)}.bg-black\/50{background:rgba(0,0,0,.55)}
.bg-slate-50{background:var(--soft)}.bg-slate-100{background:var(--tint2)}.bg-slate-800{background:var(--bar)}
.bg-indigo-50{background:var(--tint)}.bg-indigo-100{background:var(--accent-soft)}.bg-indigo-500,.bg-indigo-600{background:var(--brand)}
.bg-rose-600{background:var(--danger)}.bg-emerald-500{background:#10b981}.bg-amber-50{background:var(--warn-bg)}
.bg-emerald-100{background:var(--emerald-bg)}.bg-sky-100{background:var(--sky-bg)}.bg-violet-100{background:var(--violet-bg)}.bg-amber-100{background:var(--amber-bg)}.bg-rose-100{background:var(--rose-bg)}
.hover\:bg-slate-50:hover,.hover\:bg-indigo-50:hover{background:var(--tint)}.hover\:bg-slate-100:hover{background:var(--tint2)}
.hover\:bg-indigo-700:hover{background:var(--brand-h)}.hover\:bg-rose-700:hover{background:var(--danger-h)}
.hover\:border-indigo-400:hover{border-color:var(--brand)}

/* text colours */
.text-white{color:#fff}.text-slate-400{color:var(--faint)}.text-slate-500{color:var(--muted)}.text-slate-600,.text-slate-700{color:var(--ink2)}.text-slate-900{color:var(--ink)}
.text-indigo-500,.text-indigo-600,.text-indigo-700,.text-indigo-800,.hover\:text-indigo-600:hover{color:var(--link)}
.hover\:text-slate-900:hover{color:var(--ink)}.hover\:\!text-rose-600:hover{color:var(--danger)!important}
.text-rose-600{color:var(--danger)}.text-emerald-600{color:var(--ok)}.text-amber-700{color:var(--warn-t)}.text-amber-900{color:var(--warn-ink)}
.text-emerald-800{color:var(--emerald-fg)}.text-sky-800{color:var(--sky-fg)}.text-violet-800{color:var(--violet-fg)}.text-amber-800{color:var(--amber-fg)}.text-rose-800{color:var(--rose-fg)}

/* responsive */
@media(min-width:640px){.sm\:grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.sm\:right-6{right:24px}.sm\:w-\[520px\]{width:520px}.sm\:inset-10{inset:40px}.sm\:p-6{padding:24px}}
@media(min-width:768px){.md\:grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.md\:col-span-2{grid-column:span 2/span 2}}
@media(min-width:1024px){.lg\:grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.lg\:grid-cols-4{grid-template-columns:repeat(4,minmax(0,1fr))}.lg\:block{display:block}.lg\:hidden{display:none}.lg\:pl-60{padding-left:240px}}
@media(min-width:1280px){.xl\:grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.xl\:col-span-3{grid-column:span 3/span 3}}

/* ---------- interface theme ---------- */
.rolodex-shell{min-height:100vh;background:var(--bg);color:var(--ink);font:14px/1.5 "Segoe UI",system-ui,-apple-system,Roboto,"Helvetica Neue",sans-serif}
@media(min-width:1024px){.rolodex-shell{zoom:1.12}}
.rolodex-shell h1{letter-spacing:-.02em}
.rolodex-shell ::placeholder{color:var(--faint)}
.rolodex-shell input,.rolodex-shell select,.rolodex-shell textarea{border-radius:10px}
.rolodex-shell input:focus,.rolodex-shell select:focus,.rolodex-shell textarea:focus{border-color:var(--brand)}
.rolodex-shell button.rounded-xl.border{border-top:3px solid var(--brand)}
.rolodex-shell thead{background:var(--soft)}
.rolodex-shell header{border-color:var(--line)}

/* dark teal sidebar (desktop + mobile drawer) */
.rolodex-shell aside{background:var(--side);color:#e3f2ef;border-right:0}
.rolodex-shell aside .text-slate-500{color:#8fb8b2}
.rolodex-shell aside .border-slate-200{border-color:#1f4a47}
.rolodex-shell aside .border-slate-300{border-color:#2f5f5b}
.rolodex-shell aside .text-slate-700{color:#cfe4e1}
.rolodex-shell aside .bg-indigo-600{background:#14b8a6;color:#062321}
.rolodex-shell aside nav button{color:#cfe4e1;font-weight:500}
.rolodex-shell aside nav button:hover,.rolodex-shell aside .hover\:bg-slate-100:hover{background:#17403e}
.rolodex-shell aside nav button[aria-current=page]{background:var(--brand);color:#fff}
`;
})();

export default appStyles;
