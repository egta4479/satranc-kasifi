const sea=[
 ['Zümrüt Denizi','Bir dalga haritamızı altı parçaya ayırdı. Her adada bir parça bulacağız.'],
 ['Mercan Denizi','Mercanların altındaki fenerler sönmüş. Birlikte gemilere yol gösterelim.'],
 ['Kehribar Denizi','Rüzgâr kum saatini devirdi. Adaların saatlerini yeniden çalıştıralım.'],
 ['Gök Denizi','Gökyüzüne uzanan köprünün basamakları kayıp. Her zafer bir basamak daha ekleyecek.'],
 ['Gece Denizi','Ayın ışığı bir sandığa hapsolmuş. Altı anahtarı bulup onu kurtaralım.'],
 ['Kutup Denizi','Kuzeydeki taç altı yıldızını bekliyor. Son yolculuğa hazır mısın?']
]
const objects=['harita parçası','fener','kum saati','basamak','anahtar','yıldız']
export function story15(c,i,state){
 const zone=Math.floor(i/6),done=state['boss'+i],count=Number(!!state[c[4]])+Number(!!state[c[5]])
 const el=document.createElement('section')
 el.className='story15'+(done?' earned':'')
 el.innerHTML=`<svg viewBox="0 0 128 135" aria-label="Rehber tilki Kıvılcım" role="img">
 <ellipse cx="64" cy="125" fill="#35245c" opacity=".16" rx="43" ry="6"/>
 <g class="tail15"><path d="M71 109 Q110 110 106 55 Q147 96 102 119 Q75 128 71 109" fill="#df562d"/><path d="M106 55 Q123 72 120 87 L112 81 105 88 101 80Z" fill="#fff2d2"/></g>
 <path d="M43 76 Q23 105 41 124 L80 124 Q95 106 76 74" fill="#ed702f"/>
 <ellipse cx="58" cy="104" rx="14" ry="18" fill="#fff6df"/>
 <g fill="#5a342e"><ellipse cx="40" cy="122" rx="13" ry="6"/><ellipse cx="76" cy="122" rx="13" ry="6"/></g>
 <g class="head15"><path d="M16 44 Q6 22 14 5 Q30 10 45 23 Q60 17 73 23 Q91 7 106 6 Q110 24 101 46 L113 63 Q56 113 4 63Z" fill="#ff8b36"/>
 <path d="M20 36 L18 15 38 28 M81 28 L100 15 97 36" fill="#993c37"/>
 <path d="M4 63 Q35 48 58 72 Q84 48 113 63 Q58 113 4 63" fill="#fff5d8"/>
 <g class="eyes15" fill="#321f38"><ellipse cx="36" cy="51" rx="5" ry="7"/><ellipse cx="81" cy="51" rx="5" ry="7"/></g>
 <path d="M51 65 Q58 62 65 65 Q58 79 51 65" fill="#3f2840"/><path d="M50 74 Q58 81 66 74" fill="none" stroke="#572c33" stroke-width="2.6" stroke-linecap="round"/></g>
 <path d="M35 81 Q58 92 83 81 L80 94 58 102 36 94Z" fill="#266ac3"/><path fill="#ffdd70" d="M58 88l3 5 6 1-4 4 1 6-6-3-6 3 1-6-4-4 6-1z"/></svg><div><strong></strong><p></p></div>`
 el.querySelector('strong').textContent='Kıvılcım · '+sea[zone][0]
 el.querySelector('p').textContent=done?(i===35?'Altı yıldız tacı aydınlattı! Yolculuğumuz tamamlandı.':(i%6+1)+'. ödülü aldın! '+(i%6===5?'Yeni bir denize yelken açıyoruz.':'Sırada yeni bir ada var.')):count===2?'İki ipucu da bizde! '+c[2]+' ile son karşılaşmaya hazırız.':count===1?'İlk ipucunu buldun! Bir görev daha çözersen '+c[2]+' karşımıza çıkacak.':(i%6===0?sea[zone][1]+' ':'')+c[0]+' yakınlarında bir '+objects[zone]+' var. '+c[2]+' bize iki ipucu bıraktı.'
 return el
}
