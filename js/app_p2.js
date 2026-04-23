const el = {
  box: document.getElementById('flexbox'),
  dir: document.getElementById('directionSel'),
  wrap: document.getElementById('wrapSel'),
  justify: document.getElementById('justifySel'),
  aitems: document.getElementById('alignItemsSel'),
  acontent: document.getElementById('alignContentSel'),
  size: document.getElementById('sizeInp'),
  gaps: document.getElementById('gapsInp'),
  css: document.getElementById('cssOut')
};

function parseSize(input){
  // expects e.g. "min-height:260;" or "height:300;" or "min-height:260;min-width:300;"
  const raw = String(input).replace(/[^a-zA-Z0-9\-:;]/g,'');
  const parts = raw.split(';').filter(Boolean);
  const style = {};
  for(const p of parts){
    const [k,v] = p.split(':');
    if(k && v){ style[k.trim()] = v.trim().replace(/[^0-9]/g,'') + 'px'; }
  }
  return style; // {"min-height":"260px", ...}
}

function parseGaps(input){
  // pattern: "gap / row-gap / column-gap" -> e.g. "12 / 8 / 20"
  const m = String(input).match(/(\d+)\s*\/\s*(\d+)\s*\/\s*(\d+)/);
  if(!m) return {gap:12,row:12,col:12};
  return {gap: +m[1], row:+m[2], col:+m[3]};
}

function applyStyles(){
  const dir = el.dir.value;
  const wrap = el.wrap.value;
  const jc = el.justify.value;
  const ai = el.aitems.value;
  const ac = el.acontent.value;
  const size = parseSize(el.size.value);
  const G = parseGaps(el.gaps.value);

  // reset size first
  el.box.style.removeProperty('min-height');
  el.box.style.removeProperty('min-width');
  el.box.style.removeProperty('height');
  el.box.style.removeProperty('width');

  el.box.style.flexDirection = dir;
  el.box.style.flexWrap = wrap;
  el.box.style.justifyContent = jc;
  el.box.style.alignItems = ai;
  el.box.style.alignContent = ac;
  el.box.style.gap = G.gap + 'px';
  el.box.style.rowGap = G.row + 'px';
  el.box.style.columnGap = G.col + 'px';

  for(const k in size){ el.box.style.setProperty(k, size[k]); }

  const sizeCSS = Object.entries(size).map(([k,v])=>`  ${k}: ${v};`).join('\n');
  el.css.innerHTML = `/* Копіюйте цей блок у свій проект */
.container {
  display: flex;
  flex-wrap: ${wrap};
  flex-direction: ${dir};
  justify-content: ${jc};
  align-items: ${ai};
  align-content: ${ac};
  gap: ${G.gap}px;
  row-gap: ${G.row}px;
  column-gap: ${G.col}px;
${sizeCSS || '  /* додайте height/min-height, щоб побачити align-content */'}
}`;
}

['change','input'].forEach(ev=>{
  el.dir.addEventListener(ev, applyStyles);
  el.wrap.addEventListener(ev, applyStyles);
  el.justify.addEventListener(ev, applyStyles);
  el.aitems.addEventListener(ev, applyStyles);
  el.acontent.addEventListener(ev, applyStyles);
  el.size.addEventListener(ev, applyStyles);
  el.gaps.addEventListener(ev, applyStyles);
});

applyStyles();