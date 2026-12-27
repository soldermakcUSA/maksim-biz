const menu=document.querySelector('#nav'),toggle=document.querySelector('#toggle')
function setMenu(on){
  menu.classList.toggle('show',on)
  toggle.setAttribute('aria-expanded',String(on))
}
document.addEventListener('click',e=>setMenu(toggle.contains(e.target)&&!menu.classList.contains('show')))
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&menu.classList.contains('show')){setMenu(false);toggle.focus()}
})
document.querySelectorAll('.project').forEach(button=>{
  const dialog=document.getElementById(button.dataset.id)
  button.onclick=()=>{dialog.showModal();dialog.scrollTop=0}
  dialog.onclick=e=>{if(e.target===dialog&&!dialog.matches(':hover'))dialog.close()}
})
const copy=document.querySelector('#copy'),label=copy.textContent
let timer
copy.onclick=async()=>{
  const address=document.querySelector('footer .under')
  try{
    await navigator.clipboard.writeText(address.textContent.trim())
    copy.textContent=copy.dataset.done
  }catch{
    const range=document.createRange()
    range.selectNodeContents(address)
    window.getSelection().removeAllRanges()
    window.getSelection().addRange(range)
    copy.textContent=document.documentElement.lang==='ru'?'Скопируйте выделенное':'Copy selected text'
  }
  clearTimeout(timer)
  timer=setTimeout(()=>copy.textContent=label,3000)
}
