const choices=[...document.querySelectorAll('.choices button')];
const clips=[...document.querySelectorAll('.clips figure')];
choices.forEach((button,index)=>button.addEventListener('click',()=>{
  choices.forEach((choice,i)=>choice.setAttribute('aria-pressed',String(i===index)));
  clips.forEach((clip,i)=>{
    clip.hidden=i!==index;
    const movie=clip.querySelector('video');
    if(clip.hidden) movie.pause();
    else if(!matchMedia('(prefers-reduced-motion: reduce)').matches) movie.play().catch(()=>{});
  });
}));
const dialog=document.querySelector('#cinema');
const video=dialog.querySelector('video');
document.querySelector('#watch').addEventListener('click',()=>{dialog.showModal();video.play().catch(()=>{})});
document.querySelector('#close').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close()});
dialog.addEventListener('close',()=>video.pause());
