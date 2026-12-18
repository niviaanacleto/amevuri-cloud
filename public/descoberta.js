(() => {
  const photo = document.querySelector('#kd-imagem');
  const views = document.querySelectorAll('.kd-vistas button');
  const open = document.querySelector('.kd-ampliar');
  const dialog = document.querySelector('.kd-dialog');
  const zoom = dialog.querySelector('.kd-zoom');
  const changeMode = dialog.querySelector('.kd-textual');
  const copy = dialog.querySelector('.kd-transcricao');
  const full = dialog.querySelector('.kd-grande');
  const scroller = dialog.querySelector('.kd-scroll');
  let selected = views[0];
  function showImage(view) {
    selected = view;
    photo.src = view.dataset.photoKit;
    photo.alt = view.dataset.alt;
    open.setAttribute('aria-label', 'Ampliar imagem · '+view.textContent);
    for(const option of views) option.setAttribute('aria-pressed', String(option === view));
  }
  function resetZoom() {
    full.classList.remove('real');
    zoom.textContent = 'Ampliar';
    scroller.scrollTo(0,0);
  }
  function mode(text) {
    full.hidden = text;
    copy.hidden = !text;
    zoom.hidden = text;
    changeMode.textContent = text ? 'Ver imagem' : 'Ler em texto';
    resetZoom();
  }
  function showLarge(view) {
    full.classList.remove("img-failed");
    full.src = view.dataset.zoom;
    full.alt = view.dataset.alt;
    changeMode.hidden = view !== views[2];
    mode(false);
    dialog.showModal();
    scroller.scrollTo(0,0);
  }
  for(const view of views) view.addEventListener('click',()=>showImage(view));
  for(const btn of document.querySelectorAll('[data-ver-cartao]')) btn.addEventListener('click',()=>showLarge(views[2]));
  open.addEventListener('click',()=>showLarge(selected));
  zoom.addEventListener('click',()=>{
    if(full.classList.contains('real'))return resetZoom();
    full.classList.add('real');
    zoom.textContent='Ajustar';
  });
  changeMode.addEventListener('click',()=>mode(copy.hidden));
  dialog.querySelector('.kd-fechar').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
})();
