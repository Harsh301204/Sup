import React, { useEffect } from 'react'


// Very small confetti using simple DOM particles to keep it front-end only
export default function Confetti(){
useEffect(()=>{
const count = 30
const container = document.createElement('div')
container.style.position = 'fixed'
container.style.left = 0
container.style.top = 0
container.style.pointerEvents = 'none'
container.style.width = '100%'
container.style.height = '100%'
container.style.overflow = 'visible'
document.body.appendChild(container)


for(let i=0;i<count;i++){
const el = document.createElement('div')
el.innerText = '🎉'
el.style.position = 'absolute'
el.style.left = Math.random()*100 + '%'
el.style.top = Math.random()*-10 + '%'
el.style.fontSize = (12 + Math.random()*28)+'px'
el.style.transform = `rotate(${Math.random()*360}deg)`
el.style.opacity = '0.95'
el.style.transition = `transform 3s ease-in, top 3s linear, opacity 3s`
container.appendChild(el)
requestAnimationFrame(()=>{
el.style.top = 100 + Math.random()*20 + '%'
el.style.transform = `translateY(0) rotate(${Math.random()*360}deg)`
el.style.opacity = '0'
})
}
const t = setTimeout(()=>{ container.remove(); }, 3000)
return ()=>{ clearTimeout(t); if(container.parentNode) container.parentNode.removeChild(container) }
},[])


return null
}