import {recording,clipId} from './studio14.mjs'
import {clips,sayings} from './lessons12.mjs'
import {spoken} from './speech17.mjs'
export {spoken}
const audio=new Audio(),synth=window.speechSynthesis
let serial=0,url14
export function quiet(){serial++;audio.pause();if(url14){URL.revokeObjectURL(url14);url14=null}audio.onended=audio.onerror=null;synth?.cancel()}
const voices=()=>synth?.getVoices().filter(v=>/^tr([-_]|$)/i.test(v.lang)).sort((a,b)=>Number(b.localService)-Number(a.localService))||[]
export async function narrate(text,end,fallback=null){
 quiet()
 const n=serial,msg=document.querySelector('#voiceStatus'),say=t=>{if(msg&&serial===n)msg.textContent=t}
 say('')
 const speed=Number((globalThis.skLocal14||localStorage).getItem('sk-rate12'))||1,choice=(globalThis.skLocal14||localStorage).getItem('sk-voice12')||''
 const substitute={'Tahta üzerinden hamleni seç.':6,'Harika! Yardımsız ve hatasız çözdün.':10,'Şimdi yeniden dene. Önce rakibin en güçlü cevabını düşün.':7,'Sıra sende.':8,'Rakip düşünüyor…':7,'İşaretlenen taşın en güçlü hamlesini ara.':15}
 const t=Object.hasOwn(substitute,text)?sayings[substitute[text]]:text
 const finish=()=>{if(n===serial)end?.()}
 function device(){
 if(n!==serial)return
 const tr=voices(),v=tr.find(x=>x.voiceURI===choice)||tr[0]
 if(!v||!window.SpeechSynthesisUtterance){if(fallback)return narrate(fallback,end);say('Bu metin için cihazda Türkçe ses bulunamadı. Sesli derslerin kayıtlarını dinleyebilirsin.');return}
 const lines=spoken(t).match(/[^.!?]+[.!?]*/g)||[t]
 function next(){
 if(n!==serial)return
 if(!lines.length)return finish()
 const u=new SpeechSynthesisUtterance(lines.shift().trim());u.lang='tr-TR';u.voice=v;u.rate=speed*.92;u.pitch=1.02
 u.onend=()=>setTimeout(next,/[?！!]/.test(u.text)?320:200);u.onerror=()=>n===serial&&fallback?narrate(fallback,end):say('Ses başlatılamadı. Türkçe ses seçip tekrar dene.');synth.speak(u)
 }
 next()
 }
 const id=clipId(t)
 if(id>=0&&window.skLocal14?.getItem('family-audio')==='yes'){
 try{const file=await recording(id);if(n!==serial)return
 if(file){url14=URL.createObjectURL(file);audio.src=url14;audio.playbackRate=speed;audio.onended=finish;audio.onerror=()=>{if(n===serial)device()};await audio.play();return}
 }catch{if(n!==serial)return}
 }
 if(id<0||id>=clips.length||choice&&voices().some(x=>x.voiceURI===choice))return device()
 audio.onerror=()=>{if(n===serial)device()};audio.src='tr12/'+id+'.mp3';audio.playbackRate=speed
 audio.onended=finish
 audio.play().catch(()=>{if(n===serial&&audio.error===null)device()})
}
export function voiceOptions(){
 const el=document.createElement('details')
 el.innerHTML='<summary>Ses ayarları</summary><label>Anlatıcı<select></select></label><label>Okuma hızı<select><option value="0.8">Yavaş</option><option value="0.9">Biraz yavaş</option><option value="1">Normal</option><option value="1.15">Biraz hızlı</option></select></label><button class="btn">Sesi dene</button><p class="small">Aile kayıtları varsa önce onlar çalar. Diğer derslerde çevrimdışı Türkçe kayıtlar kullanılır. Değişken metinleri cihazın Türkçe sesi okur. Bazı cihaz sesleri internet gerektirebilir.</p>'
 const [voice,rate]=el.querySelectorAll('select')
 function refresh(){
 voice.replaceChildren(new Option('Türkçe ders kayıtları',''))
 for(const v of voices())voice.add(new Option(v.name+(v.localService?' · cihazda':''),v.voiceURI))
 voice.value=(globalThis.skLocal14||localStorage).getItem('sk-voice12')||''
 if(voice.selectedIndex===-1)voice.selectedIndex=0
 }
 refresh();synth?.addEventListener?.('voiceschanged',refresh)
 rate.value=(globalThis.skLocal14||localStorage).getItem('sk-rate12')||'1'
 voice.onchange=()=>{(globalThis.skLocal14||localStorage).setItem('sk-voice12',voice.value);quiet()}
 rate.onchange=()=>{(globalThis.skLocal14||localStorage).setItem('sk-rate12',rate.value);audio.playbackRate=Number(rate.value)}
 el.querySelector('button').onclick=()=>narrate(sayings[9])
 return el
}
