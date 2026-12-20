import {realPuzzles} from '../public/real-puzzles.mjs'
import {extraFinals} from '../public/finals9.mjs'
import {refs} from '../public/courses13.mjs'
import {chapters} from '../public/insight11.mjs'
import {writeFileSync} from 'node:fs'
const used=new Set([...chapters.slice(0,12).flatMap(x=>x.slice(4,7)),...refs.map(x=>x[3])])
const islands='Kestane Burnu|Kum Saati|Çamlık Kıyı|Yağmur Adası|Saklı Şelale|Güneş Tapınağı|Mor Fener|Sazlık Geçidi|Kristal Göl|Rüzgâr Değirmeni|Beyaz Kayalıklar|Kartal Yuvası|Kayıp Anahtar|Gölge Ormanı|Sisli Kanyon|Gece Bahçesi|Kızıl Kule|Ay Taşı|Kuzey Işıkları|Yankı Mağarası|Buz Sarayı|Kutup Yıldızı|Gökkuşağı Köprüsü|Şahın Tacı'.split('|')
const chars='Palamut🐿️ Kumsal🦀 Çam🦌 Duru🐸 Damla🦦 Gün☀️ Mor💜 Saz🦩 Elmas🦢 Yelken🐬 Kırağı🐐 Kanat🦅 Toka🦝 Gölge🐈 Sis🦇 Gece🦉 Nar🦜 Ay🐇 Kuzey🐻‍❄️ Yankı🦭 Buz🐧 Kutup🐋 Renk🦄 Taç🦁'.split(' ')
const themes=['fork','pin','mateIn2','defensiveMove','advancedPawn','sacrifice','discoveredAttack','quietMove','deflection','capturingDefender','rookEndgame','mateIn3']
const titles=['Çifte saldırı','Açmaz','İki hamlede mat','Savunma','İleri piyon','Feda','Açılan saldırı','Sessiz hamle','Saptırma','Savunucuyu alma','Kale finali','Üç hamlede mat']
const types=['KPk','KPkp','KPPk','KBPk','KNPk','KRkp','KRkp','KRkr','KBPk','KNPk','KQkr','KBNk']
const hints=['Şahını piyonun önüne getirmenin yolunu ara.','Piyonların kaç adımda terfi edeceğini say.','Bir piyonu ilerletmeden önce ötekini kontrol et.','Filin terfi karesini tutup tutmadığına bak.','Atınla şahının görevlerini paylaş.','Kalenle piyonu durdurabileceğin karelere bak.','Kaleyle şah çekerken terfi karesini unutma.','Rakip kalenin çekebileceği şahları hesapla.','Filin uzun çaprazını kullan.','Atın sıçrayabileceği kareleri say.','Rakip kalenin korumasız kalacağı bir çatal ara.','Şahı filin rengindeki köşeye doğru sür.']
const list=islands.map((name,i)=>{
 let j=i%12,goal=1150+i*45
 const pool=realPuzzles.filter(p=>!p.exam&&!used.has(p.id)&&p.themes.includes(themes[j])).sort((a,b)=>Math.abs(a.rating-goal)-Math.abs(b.rating-goal)).slice(0,2).sort((a,b)=>a.rating-b.rating)
 if(pool.length!==2)throw Error(name)
 const boss=extraFinals.find(x=>!used.has(x.id)&&x.category==='win'&&x.id.split('-')[1]===types[j]&&x.fen.split(' ')[1]==='w')
 if(!boss)throw Error(types[j])
 const ids=[...pool.map(x=>x.id),boss.id];ids.forEach(x=>used.add(x))
 const [,who,icon]=chars[i].match(/^([\p{L}]+)(.+)$/u)
 return [name,titles[j],who,icon,...ids,hints[j]]
})
writeFileSync('public/islands13.mjs','export const islands='+JSON.stringify(list)+'\n')
