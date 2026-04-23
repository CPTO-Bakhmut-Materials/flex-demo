// Helper: selectors
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => Array.from(document.querySelectorAll(sel));

// Elements
const pg = $('#playground');
const cssDump = $('#cssDump');

// Container controls
const direction = $('#direction');
const wrap = $('#wrap');
const justify = $('#justify');
const alignItems = $('#alignItems');
const alignContent = $('#alignContent');
const gap = $('#gap');
const pad = $('#pad');
const widthInp = $('#width');
const gapOut = $('#gapOut');
const padOut = $('#padOut');

// Item controls
const itemPick = $('#itemPick');
const order = $('#order');
const alignSelf = $('#alignSelf');
const grow = $('#grow');
const shrink = $('#shrink');
const basis = $('#basis');

const resetPickedBtn = $('#resetPicked');
const resetAllBtn = $('#resetAll');
const copyBtn = $('#copyCss');

// Utilities
function getPicked() {
  const n = parseInt(itemPick.value, 10);
  return pg.querySelector(`[data-id="${n}"]`);
}

function updateContainer() {
  pg.style.display = 'flex';
  pg.style.flexDirection = direction.value;
  pg.style.flexWrap = wrap.value;
  pg.style.justifyContent = justify.value;
  pg.style.alignItems = alignItems.value;
  pg.style.alignContent = alignContent.value;
  pg.style.gap = `${gap.value}px`;
  pg.style.padding = `${pad.value}px`;
  pg.style.width = widthInp.value;
  gapOut.textContent = gap.value;
  padOut.textContent = pad.value;

  cssDump.textContent =
`/* Поточні стилі контейнера */
display: flex;
flex-direction: ${pg.style.flexDirection};
flex-wrap: ${pg.style.flexWrap};
justify-content: ${pg.style.justifyContent};
align-items: ${pg.style.alignItems};
align-content: ${pg.style.alignContent};
gap: ${pg.style.gap};
padding: ${pg.style.padding};
width: ${pg.style.width};`;
}

// Read styles of current picked element and populate the inputs
function hydrateItemControls() {
  const el = getPicked();
  const cs = getComputedStyle(el);
  order.value = (el.style.order || '0');
  alignSelf.value = (el.style.alignSelf || 'auto');
  grow.value = (el.style.flexGrow || cs.flexGrow || '0');
  shrink.value = (el.style.flexShrink || cs.flexShrink || '1');
  const basisVal = (el.style.flexBasis || cs.flexBasis || 'auto');
  basis.value = basisVal === '0px' ? '0' : basisVal;
}

function updatePickedItem() {
  const el = getPicked();
  el.style.order = order.value;
  el.style.alignSelf = alignSelf.value;
  el.style.flexGrow = grow.value;
  el.style.flexShrink = shrink.value;
  el.style.flexBasis = basis.value;
}

function resetPicked() {
  const el = getPicked();
  el.style.order = '0';
  el.style.alignSelf = 'auto';
  el.style.flexGrow = '0';
  el.style.flexShrink = '1';
  el.style.flexBasis = 'auto';
  hydrateItemControls();
}

function resetAll() {
  // container defaults
  direction.value = 'row';
  wrap.value = 'nowrap';
  justify.value = 'flex-start';
  alignItems.value = 'stretch';
  alignContent.value = 'stretch';
  gap.value = 12;
  pad.value = 10;
  widthInp.value = '100%';
  // apply
  pg.removeAttribute('style');
  updateContainer();

  // items defaults
  $$('#playground .box').forEach(el => {
    el.style.order = '0';
    el.style.alignSelf = 'auto';
    el.style.flexGrow = '0';
    el.style.flexShrink = '1';
    el.style.flexBasis = 'auto';
  });
  hydrateItemControls();
}

// Listeners
[direction, wrap, justify, alignItems, alignContent, gap, pad, widthInp].forEach(i => {
  i.addEventListener('input', updateContainer);
  i.addEventListener('change', updateContainer);
});

[itemPick].forEach(i => {
  i.addEventListener('change', hydrateItemControls);
});

[order, alignSelf, grow, shrink, basis].forEach(i => {
  i.addEventListener('input', updatePickedItem);
  i.addEventListener('change', updatePickedItem);
});

resetPickedBtn.addEventListener('click', resetPicked);
resetAllBtn.addEventListener('click', resetAll);
copyBtn.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(cssDump.textContent);
    copyBtn.textContent = '✔ Скопійовано';
    setTimeout(() => (copyBtn.textContent = 'Скопіювати CSS контейнера'), 1200);
  } catch(e) {
    alert('Не вдалось скопіювати. Спробуйте вручну.');
  }
});

// init
updateContainer();
hydrateItemControls();
