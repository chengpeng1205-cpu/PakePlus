window.addEventListener("DOMContentLoaded",()=>{const t=document.createElement("script");t.src="https://www.googletagmanager.com/gtag/js?id=G-W5GKHM0893",t.async=!0,document.head.appendChild(t);const n=document.createElement("script");n.textContent="window.dataLayer = window.dataLayer || [];function gtag(){dataLayer.push(arguments);}gtag('js', new Date());gtag('config', 'G-W5GKHM0893');",document.body.appendChild(n)});// very important, if you don't know what it is, don't touch it
// 非常重要，不懂代码不要动，这里可以解决80%的问题，也可以生产1000+的bug
const hookClick = (e) => {
    const origin = e.target.closest('a')
    const isBaseTargetBlank = document.querySelector(
        'head base[target="_blank"]'
    )
    console.log('origin', origin, isBaseTargetBlank)
    if (
        (origin && origin.href && origin.target === '_blank') ||
        (origin && origin.href && isBaseTargetBlank)
    ) {
        e.preventDefault()
        console.log('handle origin', origin)
        location.href = origin.href
    } else {
        console.log('not handle origin', origin)
    }
}
(function(){
  // 注入样式
  const style = document.createElement('style');
  style.textContent = `
    #vol-control-wrap {
      position: fixed;
      bottom: 16px;
      right: 16px;
      z-index: 99999;
      background: rgba(0,0,0,0.7);
      padding:10px 14px;
      border-radius:12px;
      color:#fff;
      display:flex;
      gap:8px;
      align-items:center;
    }
    #vol-slider {
      width:100px;
    }
  `;
  document.head.appendChild(style);

  if(document.getElementById('vol-control-wrap')) return;
  const wrap = document.createElement('div');
  wrap.id = 'vol-control-wrap';
  wrap.innerHTML = `
    <span>🔊</span>
    <input type="range" id="vol-slider" min="0" max="1" step="0.05" value="1">
  `;
  document.body.appendChild(wrap);
  const slider = document.getElementById('vol-slider');
  function setVol(v){
    document.querySelectorAll('audio,video').forEach(el=>{
      try{ el.volume = v; }catch(e){}
    })
  }
  slider.oninput = ()=> setVol(slider.value);
})();

