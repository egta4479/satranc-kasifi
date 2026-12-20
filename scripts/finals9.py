import sys,chess,chess.syzygy,random,json
random.seed(901)
tb=chess.syzygy.open_tablebase(sys.argv[1])
rows=[]
seen=set()
def label(v):return {2:'win',-2:'loss',0:'draw'}[v]
def position(b):
 v=tb.probe_wdl(b)
 if v not in [0,2]:raise ValueError()
 moves=[]
 for m in list(b.legal_moves):
  san=b.san(m);b.push(m);r=tb.probe_wdl(b);b.pop()
  moves.append(dict(uci=m.uci(),san=san,category=label(r)))
 if not moves or max(-{'win':1,'loss':-1,'draw':0}[m['category']] for m in moves)!=v//2:raise ValueError()
 return dict(fen=b.fen(),category=label(v),moves=moves,pieces=len(b.piece_map()))
def line(b,x):
 wanted='loss' if x['category']=='win' else 'draw'
 best=[m for m in x['moves'] if m['category']==wanted]
 if len(best)==len(x['moves']) or len(best)>5:raise ValueError()
 for m in best:
  child=b.copy();child.push_uci(m['uci'])
  if child.is_game_over():continue
  choices=list(child.legal_moves);random.shuffle(choices)
  for reply in choices:
   board=child.copy();board.push(reply)
   if board.is_game_over() or tb.probe_wdl(board)!=tb.probe_wdl(b):continue
   try:y=position(board)
   except (ValueError,KeyError):continue
   m['reply']=reply.uci();m['next']=y
   if any(z['category']!=wanted for z in y['moves']):break
 if not any('next' in m for m in best):raise ValueError()
for k,title in [('KPk','Şah ve piyon'),('KPkp','Piyon yarışı'),('KPPk','İki piyon'),('KBPk','Fil ve piyon'),('KNPk','At ve piyon'),('KRkp','Kaleye karşı piyon'),('KQkp','Vezire karşı piyon'),('KRkr','Kale mücadelesi'),('KBkp','Fil ile savunma'),('KNkp','At ile savunma'),('KRk','Kale ve şah'),('KQkr','Vezir ve kale'),('KQk','Vezir ve şah'),('KBNk','Fil ve at')]:
 n=0
 for trial in range(14000):
  b=chess.Board(None);b.turn=random.choice([True,False])
  for sq,sym in zip(random.sample(range(64),len(k)),k):b.set_piece_at(sq,chess.Piece.from_symbol(sym))
  if not b.is_valid() or b.is_game_over() or b.board_fen() in seen:continue
  try:
   x=position(b);line(b,x)
  except (ValueError,KeyError):continue
  n+=1;seen.add(b.board_fen());rows.append(dict(**x,id='sy9-'+k+'-'+str(n),name=title+' · '+str(n),group=title,source='https://github.com/niklasf/python-chess/tree/master/data/syzygy/regular'))
  if n>=30:break
 print(title,n,flush=True)
open('public/finals9.mjs','w').write('export const extraFinals='+json.dumps(rows,ensure_ascii=False,separators=(',',':')))
