;(()=>{
 let deferred
 window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferred=e;window.dispatchEvent(new Event('caninstall12'))})
 window.canInstall12=()=>!!deferred
 window.install12=async()=>{if(!deferred)return;const p=deferred;deferred=null;await p.prompt();return (await p.userChoice).outcome}
 if('serviceWorker' in navigator&&window.isSecureContext)navigator.serviceWorker.register('./sw12.js',{updateViaCache:'none'}).catch(()=>{})
})()
