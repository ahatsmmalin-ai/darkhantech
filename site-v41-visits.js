(()=>{const dialog=document.querySelector('.dh41-lightbox');if(!dialog||typeof dialog.showModal!=='function')return;
const links=[...document.querySelectorAll('.dh41-photo-open')];const photo=dialog.querySelector('.dh41-lightbox-image');const label=dialog.querySelector('.dh41-lightbox-caption');let active=0;
function show(index){active=(index+links.length)%links.length;const link=links[active];photo.src=link.href;photo.alt=link.querySelector('img')?.alt||'Фото поездки DARKHANTECH';label.textContent=photo.alt;}
links.forEach((link,i)=>link.addEventListener('click',e=>{e.preventDefault();show(i);dialog.showModal();}));
dialog.querySelector('.dh41-lightbox-close').addEventListener('click',()=>dialog.close());
dialog.querySelector('.prev').addEventListener('click',()=>show(active-1));
dialog.querySelector('.next').addEventListener('click',()=>show(active+1));
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});
dialog.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'){e.preventDefault();show(active-1)}else if(e.key==='ArrowRight'){e.preventDefault();show(active+1)}});
dialog.addEventListener('close',()=>{photo.removeAttribute('src')});
})();
