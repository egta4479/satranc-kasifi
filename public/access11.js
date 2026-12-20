;(()=>{
 const root=document.documentElement,header=document.querySelector('header'),coach=!!document.querySelector('header #tabs')
 const defaults={palette:'iris',type:'normal',piece:'normal',contrast:'no'}
 let config={...defaults}
 try{Object.assign(config,JSON.parse((globalThis.skLocal14||localStorage).getItem('sk-appearance11')))}catch{}
 if(!coach){
 const score=header.querySelector('.score'),links=header.querySelector('.headlinks')||header.querySelector('.header-actions')||header.lastElementChild
 header.classList.add('oldhead11')
 const brand=document.createElement('a');brand.href='coach6.html';brand.className='brand';brand.innerHTML='<span class="logo" aria-hidden="true">♞</span><strong>Satranç Kaşifi</strong>'
 const nav=document.createElement('nav');nav.className='links11';nav.setAttribute('aria-label','Ana menü')
 for(const [t,url] of [['Bugün','coach6.html'],['Öğren','coach6.html#learn'],['Oyna','coach6.html#camp'],['Gelişim','coach6.html#skills'],['Veli','coach6.html#parent']]){
 const a=document.createElement('a');a.href=url;a.textContent=t;nav.append(a)}
 const extra=document.createElement('div');extra.className='extra11'
 for(const a of [...links.querySelectorAll('a')])if(a.textContent!=='Bugün')extra.append(a)
 header.replaceChildren(brand,nav);if(score)header.append(score)
 header.after(extra)
 }
 const open=document.createElement('button');open.className='open11';open.type='button';open.textContent='Aa';open.setAttribute('aria-label','Görünüm ve erişilebilirlik');open.title='Görünüm ve erişilebilirlik'
 const tray=document.createElement('div');tray.className='tray11';tray.append(open)
 const avatar=header.querySelector('.avatar10');if(avatar)tray.append(avatar)
 header.append(tray)
 const dialog=document.createElement('dialog');dialog.className='access11';dialog.setAttribute('aria-labelledby','accessTitle11')
 dialog.innerHTML='<h2 id="accessTitle11">Görünüm ve erişilebilirlik</h2><p>Değişiklikler hemen uygulanır ve bu tarayıcıda hatırlanır.</p><div class="example11"><span>♞</span><span>♜</span><strong>Şahını koru</strong></div>'
 const controls={}
 function apply(){
 for(const [key,control] of Object.entries(controls)){root.dataset[key]=control.value;config[key]=control.value}
 try{(globalThis.skLocal14||localStorage).setItem('sk-appearance11',JSON.stringify(config))}catch{dialog.querySelector('p').textContent='Bu tarayıcıda ayarlar kaydedilemedi.'}
 }
 for(const [key,name,options] of [
 ['type','Yazı boyutu',{normal:'Standart',big:'Büyük',xl:'Çok büyük'}],
 ['piece','Taş boyutu',{normal:'Standart',big:'Büyük',xl:'Çok büyük'}],
 ['palette','Renk teması',{iris:'Menekşe',forest:'Orman',sand:'Sıcak kum',night:'Gece'}],
 ['contrast','Yüksek kontrast',{no:'Kapalı',yes:'Açık'}]]){
 const label=document.createElement('label'),select=document.createElement('select')
 label.textContent=name;for(const [id,t] of Object.entries(options))select.add(new Option(t,id))
 select.value=Object.hasOwn(options,config[key])?config[key]:defaults[key]
 controls[key]=select;select.onchange=apply;label.append(select);dialog.append(label)
 }
 const reset=document.createElement('button'),close=document.createElement('button');reset.textContent='Sıfırla';close.textContent='Tamam'
 reset.onclick=()=>{for(const k in controls)controls[k].value=defaults[k];apply()}
 close.onclick=()=>dialog.close();open.onclick=()=>dialog.showModal()
 dialog.append(reset,close);document.body.append(dialog);apply()
})()
