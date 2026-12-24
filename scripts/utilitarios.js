/* atalhos usados pelos demais scripts; carregar primeiro */
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const calmo=matchMedia('(prefers-reduced-motion:reduce)');
const semAcento=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'');
