const $=selector=>document.querySelector(selector);
$('#projectMenu').onclick=()=>$('#projectDialog').showModal();
$('#openExport').onclick=()=>{$('#exportStatus').textContent='Elige cuántas vueltas quieres descargar.';$('#exportDialog').showModal()};
for(const id of ['openProject','saveProject','demo','newProject'])$('#'+id).addEventListener('click',()=>$('#projectDialog').close(),{capture:true});
$('#fullscreen').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else if(document.documentElement.requestFullscreen)await document.documentElement.requestFullscreen();else $('#status').textContent='Usa el modo de pantalla completa de tu navegador.'}catch{$('#status').textContent='La pantalla completa no está disponible en este navegador.'}};
document.addEventListener('fullscreenchange',()=>$('#fullscreen').setAttribute('aria-label',document.fullscreenElement?'Salir de pantalla completa':'Pantalla completa'));
new MutationObserver(()=>{if($('#exportDialog').open)$('#exportStatus').textContent=$('#status').textContent}).observe($('#status'),{childList:true,subtree:true});
if($('#openDua'))$('#openDua').onclick=()=>$('#duaDialog').showModal();
