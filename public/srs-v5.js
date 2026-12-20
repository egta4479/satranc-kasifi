(function(root){
const key='sk-srs-v5',day=86400000,intervals=[1,3,7,14,30,60];
const read=(k,f)=>{try{return JSON.parse((globalThis.skLocal14||localStorage).getItem(k)||'null')??f}catch{return f}},write=(k,v)=>{try{(globalThis.skLocal14||localStorage).setItem(k,JSON.stringify(v));return true}catch{return false}};
function get(){const data=read(key,{});return data&&typeof data==='object'&&!Array.isArray(data)?data:{}}
function update(type,id,label,ok,now=Date.now()){const data=get(),k=type+':'+id,old=data[k]||{streak:0,lapses:0,attempts:0};if(ok&&old.ok&&old.due>now){old.attempts++;data[k]=old;write(key,data);return old}
const streak=ok?Math.min(6,(old.streak||0)+1):0;const r={type,id,label,streak,lapses:(old.lapses||0)+(ok?0:1),attempts:(old.attempts||0)+1,last:now,origin:ok?(old.ok?old.origin||old.last:now):null,due:ok?Math.max(now+day,(old.ok?old.origin||old.last:now)+intervals[streak-1]*day):now+600000,ok:!!ok};data[k]=r;write(key,data);return r}
function migrate(){if(read('sk-srs-v5-migrated',false))return;const data=get(),previous=read('sk-events-v4',[]),last=new Map;for(const x of previous){if(x&&typeof x.id==='string'&&Number.isFinite(x.ts))last.set(x.id,x)}for(const [id,x] of last){const k='puzzle:'+id;if(data[k])continue;data[k]={type:'puzzle',id,label:x.cat||id,streak:x.clean?1:0,lapses:x.clean?0:1,attempts:1,last:x.ts,due:x.ts+(x.clean?day:10*60000),ok:!!x.clean}}write(key,data);write('sk-srs-v5-migrated',true)}
function due(now=Date.now()){return Object.values(get()).filter(r=>r&&Number.isFinite(r.due)&&r.due<=now).sort((a,b)=>a.due-b.due||b.lapses-a.lapses)}
root.SKReview={read,write,get,update,migrate,due,day};
})(window);
