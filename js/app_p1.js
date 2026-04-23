const el = {
  box: document.getElementById('flexbox'),
  display: document.getElementById('displaySel'),
  dir: document.getElementById('directionSel'),
  wrap: document.getElementById('wrapSel'),
  gap: document.getElementById('gapInp'),
  flow: document.getElementById('flowOut'),
  css: document.getElementById('cssOut')
};

function clampGap(v){
  const n = parseInt(String(v).replace(/[^0-9-]/g,''),10);
  if (Number.isNaN(n)) return 0; return Math.max(0, Math.min(64, n));
}

function render(){
  const disp = el.display.value;
  const dir  = el.dir.value;
  const wrap = el.wrap.value;
  const gap  = clampGap(el.gap.value);

  el.box.style.display = disp;
  el.box.style.flexDirection = dir;
  el.box.style.flexWrap = wrap;
  el.box.style.gap = gap + 'px';

  el.flow.value = dir + ' ' + wrap;
  el.css.innerHTML = `/* Копіюйте цей блок у свій проект */
.container {
  display: ${disp};
  flex-direction: ${dir};
  flex-wrap: ${wrap};
  /* або шортгенд */
  /* flex-flow: ${dir} ${wrap}; */
  gap: ${gap}px;
}`;
}

['change','input'].forEach(ev=>{
  el.display.addEventListener(ev, render);
  el.dir.addEventListener(ev, render);
  el.wrap.addEventListener(ev, render);
  el.gap.addEventListener(ev, render);
});

render();