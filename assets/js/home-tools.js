(function(){
  const STORE_KEY='maternal_home_tools_enabled_v1';
  const $=(s,r=document)=>r.querySelector(s);
  const cfg=window.APP_CONFIG||{tools:[],modules:{}};
  function saved(){try{return JSON.parse(localStorage.getItem(STORE_KEY)||'{}')}catch(e){return {}}}
  function persist(map){localStorage.setItem(STORE_KEY,JSON.stringify(map));}
  function isEnabled(tool,map=saved()){return Object.prototype.hasOwnProperty.call(map,tool.id)?!!map[tool.id]:tool.enabled!==false}

  function iconHTML(tool){
    const icon=tool.icon||'';
    if(/\.(svg|png|jpg|jpeg|webp|gif)(\?.*)?$/i.test(icon)){
      return `<img class="pastel3d-icon-img" src="${icon}" alt="${tool.label||''}" loading="lazy">`;
    }
    return icon;
  }
  function renderTools(){
    const grid=$('#homeToolsGrid')||$('.tools-section .tools-grid'); if(!grid||!cfg.tools)return;
    const map=saved();
    grid.innerHTML=cfg.tools.filter(t=>isEnabled(t,map)).map(t=>`<div class="tool-item" data-tool="${t.id}" data-home-action="${t.action||'tool'}" id="${t.id==='panorama'?'shandongGuideEntry':''}"><div class="tool-icon">${iconHTML(t)}</div><span class="tool-label">${t.label}</span></div>`).join('');
  }
  function openEditor(){
    let mask=$('.tool-editor-mask'), panel=$('.tool-editor');
    if(!mask){
      document.body.insertAdjacentHTML('beforeend',`<div class="tool-editor-mask"></div><div class="tool-editor"><div class="tool-editor-head"><div><div class="tool-editor-title">编辑全能工具</div><div class="tool-editor-subtitle">打开/关闭模块后，首页工具栏会自动更新</div></div><button class="tool-editor-close" type="button">×</button></div><div class="tool-editor-list"></div></div>`);
      mask=$('.tool-editor-mask'); panel=$('.tool-editor');
      mask.onclick=closeEditor; $('.tool-editor-close').onclick=closeEditor;
    }
    const map=saved(); const list=$('.tool-editor-list',panel);
    list.innerHTML=cfg.tools.map(t=>`<div class="tool-editor-item"><div class="tool-editor-icon">${iconHTML(t)}</div><div class="tool-editor-name">${t.label}</div><button class="tool-switch ${isEnabled(t,map)?'active':''}" data-id="${t.id}" type="button" aria-label="切换${t.label}"></button></div>`).join('');
    list.querySelectorAll('.tool-switch').forEach(btn=>btn.onclick=function(){const m=saved(); m[this.dataset.id]=!this.classList.contains('active'); persist(m); this.classList.toggle('active',m[this.dataset.id]); renderTools();});
    mask.classList.add('active'); panel.classList.add('active');
  }
  function closeEditor(){ $('.tool-editor-mask')?.classList.remove('active'); $('.tool-editor')?.classList.remove('active'); }
  function openModule(id){
    const mod=cfg.modules&&cfg.modules[id]; if(!mod) return false;
    let mask=$('.module-sheet-mask'), panel=$('.module-sheet');
    if(!mask){
      document.body.insertAdjacentHTML('beforeend',`<div class="module-sheet-mask"></div><div class="module-sheet"><div class="module-sheet-head"><div><div class="module-sheet-title"></div><div class="module-sheet-subtitle"></div></div><button class="module-sheet-close" type="button">×</button></div><div class="module-sheet-body"></div></div>`);
      mask=$('.module-sheet-mask'); panel=$('.module-sheet');
      mask.onclick=closeModule; $('.module-sheet-close').onclick=closeModule;
    }
    $('.module-sheet-title',panel).textContent=mod.title||''; $('.module-sheet-subtitle',panel).textContent=mod.subtitle||'';
    const cover=mod.cover?`<div class="module-cover"><img src="${mod.cover}" onerror="this.remove();this.parentElement.textContent='${id==='expert-course'?'👩‍⚕️':id==='encyclopedia'?'📚':'💡'}'"></div>`:`<div class="module-cover">${id==='expert-course'?'👩‍⚕️':id==='encyclopedia'?'📚':'💡'}</div>`;
    const video=mod.video?`<div class="module-video-placeholder">视频预留位：${mod.video}<br>后期把课程视频放到 assets/media/，并在 app-config.js 中修改 video 路径。</div>`:'';
    const items=(mod.items||[]).map(it=>`<div class="module-item"><div class="module-item-top"><div class="module-item-title">${it.title}</div><div class="module-item-tag">${it.tag||'内容'}</div></div><div class="module-item-desc">${it.desc||''}</div></div>`).join('');
    $('.module-sheet-body',panel).innerHTML=cover+video+items+`<div class="module-edit-note">维护提示：本模块内容来自 <b>assets/js/app-config.js</b>。图片、视频建议统一放在 <b>assets/media/</b> 文件夹。</div>`;
    mask.classList.add('active'); panel.classList.add('active'); return true;
  }
  function closeModule(){ $('.module-sheet-mask')?.classList.remove('active'); $('.module-sheet')?.classList.remove('active'); }
  function routeTool(el){
    const id=el.dataset.tool;
    if(el.dataset.homeAction==='module'){ openModule(id); return; }
    if(id==='panorama'){ if(typeof window.openShandongGuide==='function') window.openShandongGuide(); else document.dispatchEvent(new CustomEvent('open-panorama-guide')); return; }
    if(id==='bag'){
      if(typeof window.openBagPage==='function') { window.openBagPage(); return; }
      document.dispatchEvent(new CustomEvent('open-maternity-bag'));
      return;
    }
    const old=document.querySelector(`.tools-grid:not(#homeToolsGrid) [data-tool="${id}"]`);
    if(old&&old!==el){ old.click(); return; }
    const tabMap={weight:'weight',kick:'kick',music:'music',checkup:'checkup'};
    if(tabMap[id]) document.querySelector(`.tab-btn[data-tab="${tabMap[id]}"]`)?.click();
  }
  function bind(){
    renderTools();
    $('#toolEditBtn')?.addEventListener('click',openEditor);
    document.addEventListener('click',function(e){const item=e.target.closest&&e.target.closest('#homeToolsGrid .tool-item'); if(!item)return; e.preventDefault(); e.stopPropagation(); routeTool(item);},true);
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',bind); else bind();
})();
