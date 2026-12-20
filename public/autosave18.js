;(()=>{
 let t
 function schedule(){
 try{if(localStorage.getItem('vault18-auto')!=='yes')return}catch{return}
 clearTimeout(t)
 t=setTimeout(async()=>{
 if(localStorage.getItem('vault18-auto')!=='yes')return
 try{await (await import('./family18.mjs')).saveFamily()}
 catch(e){localStorage.setItem('vault18-error',e.message)}
 },4500)
 }
 addEventListener('online',schedule)
 addEventListener('load',schedule)
 addEventListener('family-change18',schedule)
})()
