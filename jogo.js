(()=>{
const root=document.getElementById('game');
const color={Fogo:'#bd4d30',Água:'#316bba',Elétrica:'#a28c21',Psíquica:'#92549e',Sombrio:'#39455f',Incolor:'#77737d',Planta:'#487843',Luta:'#95563d',Metal:'#767f94',Dragão:'#8a7a2e',Fada:'#b5608f',Treinador:'#526373'};
const sym=Object.fromEntries(Object.entries({
  Fogo:'M12 2c1 4 6 6 6 12a6 6 0 0 1-12 0c0-3 2-4 2-7 2 1 3 2 3 4 1-2 2-5 1-9z',Água:'M12 2c4 6 7 9 7 13a7 7 0 0 1-14 0c0-4 3-7 7-13z',Elétrica:'M14 2 5 14h6l-2 8 10-13h-6z',
  Psíquica:'M12 5c5 0 9 4 10 7-1 3-5 7-10 7S3 15 2 12c1-3 5-7 10-7zm0 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8z',Sombrio:'M15 2a10 10 0 1 0 7 14A9 9 0 0 1 15 2z',Incolor:'M12 2l2.6 6.6L22 12l-7.4 3.4L12 22l-2.6-6.6L2 12l7.4-3.4z',
  Planta:'M4 21C2 9 9 3 21 3c0 12-7 18-14 16l6-9z',Luta:'M12 1l2.5 5L20 4l-1 6 4 3-5 2 1 6-5-2-3 4-2-5-6 1 2-5-4-4 5-1-1-6 5 3z',Metal:'M12 2l9 5v10l-9 5-9-5V7zm0 6a4 4 0 1 0 0 8 4 4 0 0 0 0-8z',
  Dragão:'M12 1l8 11-8 11L4 12zm0 7-3 4 3 4 3-4z',Fada:'M12 11C9 2 2 4 4 9c1 2 4 3 8 3-4 0-6 2-6 5 0 4 5 4 6-5 1 9 6 9 6 5 0-3-2-5-6-5 4 0 7-1 8-3 2-5-5-7-8 2z',Treinador:'M5 2h14v20H5zm3 3v7h8V5z'
}).map(([type,path])=>[type,'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="evenodd" d="'+path+'"/></svg>']));
const db={};let uid=0;
function p(n,h,t,stage,prev,prize,att,ability='',weak='',ret=1){db[n]={n,k:'P',h,t,stage,prev,prize,att,ability,weak,ret}}
const a=(n,c,d,fx='')=>({n,c,d,fx});
p('Charmander',80,'Fogo',0,'',1,[a('Live Coal',{Fogo:1},20)],'Agile','Água',2);
p('Charmeleon',110,'Fogo',1,'Charmander',1,[a('Steady Firebreathing',{Fogo:1},40)],'','Água',2);
p('Mega Charizard X ex',360,'Fogo',2,'Charmeleon',3,[a('Inferno X',{Fogo:2},0,'inferno')],'','Água',2);
p('Charizard ex SIR',330,'Sombrio',2,'Charmeleon',2,[a('Burning Darkness',{Fogo:2},180,'darkness')],'Infernal Reign','Planta',2);
p('Charizard ex dourado',330,'Sombrio',2,'Charmeleon',2,[a('Burning Darkness',{Fogo:2},180,'darkness')],'Infernal Reign','Planta',2);
p('Oricorio ex',190,'Fogo',0,'',2,[a('Fire Wing',{Fogo:2,C:1},110)],'Excited Turbo','Água');
p('Reshiram ex',230,'Fogo',0,'',2,[a('Slash',{C:2},50),a('Blazing Burst',{Fogo:2,C:1},130,'blazing')],'','Água',2);
p('Reshiram',130,'Fogo',0,'',1,[a('Combustion',{Fogo:1},30),a('Burning Flare',{Fogo:4},240,'flareRecoil')],'','Água',2);
p('Moltres',120,'Fogo',0,'',1,[a('Fighting Wings',{Fogo:1},20,'moltres')],'','Água');
p('Eevee',50,'Incolor',0,'',1,[a('Reckless Charge',{C:2},30,'recoil')],'Boosted Evolution','Luta');
p('Eevee ex promocional',200,'Incolor',0,'',2,[a('Coruscating Quartz',{Fogo:1,Água:1,Elétrica:1},200)],'Rainbow DNA','Luta');
p('Flareon ex SIR',270,'Fogo',1,'Eevee',2,[a('Burning Charge',{Fogo:1,C:1},130,'charge'),a('Carnelian',{Fogo:1,Água:1,Elétrica:1},280,'lock')],'','Água',2);
p('Flareon ex comum',270,'Fogo',1,'Eevee',2,db['Flareon ex SIR'].att,'','Água',2);
p('Flareon',130,'Fogo',1,'Eevee',1,[a('Destructive Flame',{Fogo:1},30,'destructive'),a('Fighting Blaze',{Fogo:1,C:2},90,'whirlpool')],'','Água',2);
p('Vaporeon',130,'Água',1,'Eevee',1,[a('Spiral Drain',{Água:1},30,'drain'),a('Fighting Whirlpool',{Água:1,C:2},90,'whirlpool')],'','Elétrica',2);
p('Jolteon',110,'Elétrica',1,'Eevee',1,[a('Linear Attack',{Elétrica:1},30,'linear'),a('Fighting Lightning',{Elétrica:1,C:2},90,'whirlpool')],'','Luta',0);
p('Sylveon',120,'Psíquica',1,'Eevee',1,[a('Magical Shot',{Psíquica:1,C:2},100)],'Safeguard','Metal');
p('Fan Rotom',70,'Incolor',0,'',1,[a('Assault Landing',{C:1},70,'stadium')],'Fan Call','Elétrica');
p('Hoothoot',80,'Incolor',0,'',1,[a('Tackle',{C:2},20)],'Insomnia','Elétrica',2);
p('Noctowl',100,'Incolor',1,'Hoothoot',1,[a('Speed Wing',{C:2},60)],'Jewel Seeker','Elétrica');
p('Budew',30,'Planta',0,'',1,[a('Itchy Pollen',{},10,'items')],'','Fogo',0);
p('Darkrai ex',210,'Sombrio',0,'',2,[a('Wind of Darkness',{Sombrio:1,C:1},40),a('Night Impact',{Sombrio:2,C:1},110)],'','Planta',2);
p('Carvanha',70,'Sombrio',0,'',1,[a('Reckless Charge',{Sombrio:1},30,'recoil')],'','Planta');
p('Mega Sharpedo ex',330,'Sombrio',1,'Carvanha',3,[a('Greedy Fang',{Sombrio:1},70,'draw2'),a('Hungry Jaws',{Sombrio:2},120,'jaws')],'','Planta',0);
p('Toxel',70,'Sombrio',0,'',1,[a('Call for Family',{Sombrio:1},0,'family'),a('Playful Kick',{Sombrio:1,C:1},20)],'','Luta');
p('Toxtricity',140,'Sombrio',1,'Toxel',1,[a('Gentle Slap',{Sombrio:2,C:1},100)],'Sinister Surge','Luta',2);
p('Seviper (PFL)',120,'Sombrio',0,'',1,[a('Pitch-Black Fangs',{Sombrio:3},120,'fangs')],'Excited Power','Luta');
p("N's Zorua",70,'Sombrio',0,'',1,[a('Scratch',{Sombrio:1},20)],'','Planta');
p("N's Zoroark ex",280,'Sombrio',1,"N's Zorua",2,[a('Night Joker',{Sombrio:2},0,'joker')],'Trade','Planta',2);
for(const n of ['Fan Rotom','Hoothoot','Noctowl'])db[n].resist='Luta';
for(const n of ['Charizard ex SIR','Charizard ex dourado','Flareon ex SIR','Flareon ex comum','Eevee ex promocional'])db[n].tera=true;
const supporters=['Firebreather','Dawn',"Lillie's Determination","Boss's Orders","Professor's Research",'Crispin','Kieran','Lacey','Friends in Paldea',"Professor Turo's Scenario","Grimsley's Move",'Nemona'];
const toolsInGame=['Sparkling Crystal','Punk Helmet','Rescue Board'];
const desc={'Rare Candy':'Básico → estágio 2','Firebreather':'Até 7 energias de Fogo','Dawn':'Busca básico, estágio 1 e 2',"Lillie's Determination":'Embaralhe a mão; compre 6 ou 8','Ultra Ball':'Descarte 2; busque Pokémon','Nest Ball':'Básico direto ao banco','Switch':'Troque o Pokémon ativo','Earthen Vessel':'Descarte 1; busque 2 energias',"Boss's Orders":'Puxe um Pokémon do banco adversário','Mega Signal':'Busque um Mega ex','Energy Retrieval':'Recupere até 2 energias','Superior Energy Retrieval':'Descarte 2; recupere até 4 energias','Energy Recycler':'Até 5 energias de volta ao deck','Super Rod':'Até 3 Pokémon/energias ao deck','Max Rod':'Até 5 Pokémon/energias à mão'};
const energyTypes=['Fogo','Água','Elétrica','Psíquica','Sombrio','Planta','Luta','Metal','Fada'];
const stadiums=[];
const basicEnergy=c=>c.k==='E'&&!c.special;
const megaEx=c=>c.k==='P'&&c.prize===3&&c.n.startsWith('Mega ');
const evoName=c=>c?.base||c?.n;
const lineName=name=>(name||'').replace(/ δ$/,'').replace(/ (?=[♀♂]$)/,''),comesFrom=(name,b)=>lineName(name)===lineName(evoName(b));
const skins={};
const baseOf=key=>skins[key]?.base??key;
const printBase=n=>customCards[n]?.name?{base:customCards[n].name}:{};
const mk=n=>skins[n]?{...mk(skins[n].base),art:n}:db[n]?{...db[n],id:++uid}:energyTypes.includes(n)?{n,id:++uid,k:'E',t:n}:{n,id:++uid,k:'T',t:'Treinador',sup:supporters.includes(n),...printBase(n)};
const shuffle=x=>{for(let i=x.length-1;i>0;i--){let j=Math.floor(rnd()*(i+1));[x[i],x[j]]=[x[j],x[i]]}return x};
let S,sel=null,target=0,pending=null,locked=false,fx=null;
const traits=['Agressividade','Preservação de recursos','Exploração de fraquezas','Planejamento','Tolerância ao risco','Proteção do banco'];
const [AGGRO,SAVE,EXPLOIT,PLAN,RISK,GUARD]=traits.keys();
let campaign={
  levels:new Map([['Iniciante',[40,50,30,30,40,35]],['Agressivo',[95,55,75,65,85,60]],['Estrategista',[80,70,90,75,65,80]],['Experiente',[65,95,95,95,25,90]]]),
  decks:new Map(),
  characters:new Map(),
  player:''
};
// Só é lida para trazer os baralhos salvos pela versão anterior.
const storageKey='lost-legacy-pokemon-tcg-decks-v1';
let storageMessage='';
let rival='';
const names=['',''];
const deckName=i=>cfg.decks[i];
const deckList=i=>cfg.lists[i];
const later=(action,delay)=>{const match=S;setTimeout(()=>{if(match===S)action()},calm()?0:delay)};
function audit(i){
  const p=S.ps[i],cards=[...p.d,...p.h,...p.pr,...p.discard,...(p.lost||[])];
  for(const b of p.b)if(b)cards.push(...b.stack,...b.en,...(b.tool?[b.tool]:[]));
  return cards.length===60&&new Set(cards.map(c=>c.id)).size===60;
}
const cardImages={
  "Planta": {
    "small": "img/base/bba0c1cafaba657a.webp",
    "big": "img/base/f572a29bab6894a7.webp",
    "edition": "Energia básica"
  },
  "Luta": {
    "small": "img/base/3c2a219a9f8206e7.webp",
    "big": "img/base/548e5b01592a2401.webp",
    "edition": "Energia básica"
  },
  "Metal": {
    "small": "img/base/63c88619693ffdc8.webp",
    "big": "img/base/6b771f717fe97c04.webp",
    "edition": "Energia básica"
  },
  "Fada": {
    "small": "img/base/9ae72b3ba67e142c.webp",
    "big": "img/base/6cad1fdcd174066b.webp",
    "edition": "Energia básica"
  },
  "Charmander": {
    "small": "img/base/1402080a82f5777f.webp",
    "big": "img/base/331aed940e08905c.webp",
    "edition": "Phantasmal Flames · 011"
  },
  "Charmeleon": {
    "small": "img/base/8e52b4f4dfce501b.webp",
    "big": "img/base/82c6ba69c25e5331.webp",
    "edition": "Phantasmal Flames · 012"
  },
  "Mega Charizard X ex": {
    "small": "img/base/64e45d70eb493fb3.webp",
    "big": "img/base/04713b0a404632a4.webp",
    "edition": "Phantasmal Flames · 013"
  },
  "Charizard ex SIR": {
    "small": "img/base/725e3a20e77e6130.webp",
    "big": "img/base/f5de6b3e99b7b5ef.webp",
    "edition": "Obsidian Flames · 223"
  },
  "Charizard ex dourado": {
    "small": "img/base/8edea589555d130f.webp",
    "big": "img/base/be474217d7fb2480.webp",
    "edition": "Obsidian Flames · 228"
  },
  "Oricorio ex": {
    "small": "img/base/3c27de684ad8541b.webp",
    "big": "img/base/a52b63dc5b06c6e6.webp",
    "edition": "Phantasmal Flames · 018"
  },
  "Reshiram ex": {
    "small": "img/base/dcd4ae719220d35b.webp",
    "big": "img/base/e938a1331993dfaa.webp",
    "edition": "White Flare · 020"
  },
  "Reshiram": {
    "small": "img/base/2b2ed4c8138c6f8e.webp",
    "big": "img/base/874e28095983905b.webp",
    "edition": "Phantasmal Flames · 017"
  },
  "Moltres": {
    "small": "img/base/a8f17cd7e583c958.webp",
    "big": "img/base/113b5530cf00fe93.webp",
    "edition": "Phantasmal Flames · 014"
  },
  "Eevee": {
    "small": "img/base/e9d6386922c1edaf.webp",
    "big": "img/base/f3c555171185ccc7.webp",
    "edition": "Prismatic Evolutions · 074"
  },
  "Eevee ex promocional": {
    "small": "img/base/f6a2872fbb66c6bb.webp",
    "big": "img/base/248f1c12699fcd9a.webp",
    "edition": "SVP Black Star Promos · 174"
  },
  "Flareon ex SIR": {
    "small": "img/base/f3a2ccb501fb0565.webp",
    "big": "img/base/5abf89b6dac09663.webp",
    "edition": "Prismatic Evolutions · 146"
  },
  "Flareon ex comum": {
    "small": "img/base/2e56195705649bee.webp",
    "big": "img/base/a718ff490c294739.webp",
    "edition": "Prismatic Evolutions · 014"
  },
  "Flareon": {
    "small": "img/base/f4e33652094f7313.webp",
    "big": "img/base/1dfa5331ec906ef1.webp",
    "edition": "Prismatic Evolutions · 013"
  },
  "Vaporeon": {
    "small": "img/base/3d60e7ddd72f667f.webp",
    "big": "img/base/407799188a6a81a0.webp",
    "edition": "Prismatic Evolutions · 022"
  },
  "Jolteon": {
    "small": "img/base/46ae4d186d670feb.webp",
    "big": "img/base/f8737ec7d969da39.webp",
    "edition": "Prismatic Evolutions · 029"
  },
  "Sylveon": {
    "small": "img/base/5e26b6afbd75995e.webp",
    "big": "img/base/4fbff406e3745e76.webp",
    "edition": "Prismatic Evolutions · 040"
  },
  "Fan Rotom": {
    "small": "img/base/f51b197197cf29d0.webp",
    "big": "img/base/0c6625366209191c.webp",
    "edition": "Prismatic Evolutions · 085"
  },
  "Hoothoot": {
    "small": "img/base/fde5f93df293eac8.webp",
    "big": "img/base/271ac5de896f5e4b.webp",
    "edition": "Prismatic Evolutions · 077"
  },
  "Noctowl": {
    "small": "img/base/72083bbe6035e158.webp",
    "big": "img/base/3112465d0d6f1d8b.webp",
    "edition": "Prismatic Evolutions · 078"
  },
  "Budew": {
    "small": "img/base/56b72e1379940889.webp",
    "big": "img/base/67cabdcc69ed0c0d.webp",
    "edition": "Prismatic Evolutions · 004"
  },
  "Darkrai ex": {
    "small": "img/base/3cdccc25bcb72a0f.webp",
    "big": "img/base/570bbd4e723bdb3d.webp",
    "edition": "SVP Black Star Promos · 110"
  },
  "Carvanha": {
    "small": "img/base/2a4ddb761473aa37.webp",
    "big": "img/base/58a455124b2ae3b0.webp",
    "edition": "Phantasmal Flames · 060"
  },
  "Mega Sharpedo ex": {
    "small": "img/base/79f1a4d84b675f86.webp",
    "big": "img/base/481c3a3f602651c7.webp",
    "edition": "Phantasmal Flames · 061"
  },
  "Toxel": {
    "small": "img/base/2473fb02200c954c.webp",
    "big": "img/base/c14900fed2908134.webp",
    "edition": "Phantasmal Flames · 067"
  },
  "Toxtricity": {
    "small": "img/base/8b91db41d72429a4.webp",
    "big": "img/base/4ff171b6d54c35a1.webp",
    "edition": "Phantasmal Flames · 068"
  },
  "Seviper (PFL)": {
    "small": "img/base/bf0c9b994ef5bc44.webp",
    "big": "img/base/9da2473ab4152af8.webp",
    "edition": "Phantasmal Flames · 062"
  },
  "N's Zorua": {
    "small": "img/base/ba64e2e2a07866a8.webp",
    "big": "img/base/69c3a2fc3b4f42d6.webp",
    "edition": "Journey Together · 097"
  },
  "N's Zoroark ex": {
    "small": "img/base/ed8f2840a211db35.webp",
    "big": "img/base/b7f3c5a7bead03b0.webp",
    "edition": "Journey Together · 098"
  },
  "Rare Candy": {
    "small": "img/base/cabf528cd310d5d8.webp",
    "big": "img/base/02bde0630e989d78.webp",
    "edition": "Mega Evolution · 125"
  },
  "Firebreather": {
    "small": "img/base/9ee1004a9215a0a4.webp",
    "big": "img/base/a1e840ae4ef15ec9.webp",
    "edition": "Phantasmal Flames · 089"
  },
  "Dawn": {
    "small": "img/base/d729503973ed0534.webp",
    "big": "img/base/30c183596e60bde0.webp",
    "edition": "Phantasmal Flames · 087"
  },
  "Lillie's Determination": {
    "small": "img/base/ca3a800d81af381c.webp",
    "big": "img/base/b0f96560a6a5e3f8.webp",
    "edition": "Mega Evolution · 119"
  },
  "Ultra Ball": {
    "small": "img/base/bd3c46d33c153b6d.webp",
    "big": "img/base/fa2961fe96114721.webp",
    "edition": "Mega Evolution · 131"
  },
  "Nest Ball": {
    "small": "img/base/d69c3b58ff7aa6bb.webp",
    "big": "img/base/c45e86a07ae4fc51.webp",
    "edition": "Scarlet & Violet · 181"
  },
  "Switch": {
    "small": "img/base/ec77a52d6044c40b.webp",
    "big": "img/base/8c1da3ea306a960f.webp",
    "edition": "Mega Evolution · 130"
  },
  "Earthen Vessel": {
    "small": "img/base/da0b3d1897265581.webp",
    "big": "img/base/7c76d6edb08dbf61.webp",
    "edition": "Prismatic Evolutions · 106"
  },
  "Boss's Orders": {
    "small": "img/base/1f2630d4f45a8129.webp",
    "big": "img/base/7f4db4a996ebee74.webp",
    "edition": "Mega Evolution · 114"
  },
  "Mega Signal": {
    "small": "img/base/2f5400d130b5e065.webp",
    "big": "img/base/0f77a56218582416.webp",
    "edition": "Mega Evolution · 121"
  },
  "Energy Retrieval": {
    "small": "img/base/98db6eac11763f0c.webp",
    "big": "img/base/98aecc0e78338187.webp",
    "edition": "White Flare · 082"
  },
  "Superior Energy Retrieval": {
    "small": "img/base/771388f7c25fe357.webp",
    "big": "img/base/ee0e4c2b091d2982.webp",
    "edition": "Paldea Evolved · 189"
  },
  "Energy Recycler": {
    "small": "img/base/f15c43283bcda212.webp",
    "big": "img/base/74839b81b844f461.webp",
    "edition": "Battle Styles · 124"
  },
  "Super Rod": {
    "small": "img/base/ef6497a7a06a866d.webp",
    "big": "img/base/f6ecd379b9ab630b.webp",
    "edition": "Paldea Evolved · 188"
  },
  "Max Rod": {
    "small": "img/base/a1f077c66a8c34af.webp",
    "big": "img/base/423b093d91d184aa.webp",
    "edition": "Prismatic Evolutions · 116"
  },
  "Buddy-Buddy Poffin": {
    "small": "img/base/cbb31c306d13b0d0.webp",
    "big": "img/base/4c3e00da92336da7.webp",
    "edition": "Prismatic Evolutions · 101"
  },
  "Professor's Research": {
    "small": "img/base/e155807df4de106f.webp",
    "big": "img/base/bae9705bdce2f140.webp",
    "edition": "Prismatic Evolutions · 122"
  },
  "Crispin": {
    "small": "img/base/1b2b2efe77d1e27e.webp",
    "big": "img/base/e9bc4dd12dc90cfa.webp",
    "edition": "Prismatic Evolutions · 105"
  },
  "Glass Trumpet": {
    "small": "img/base/0a8db3b37806e81e.webp",
    "big": "img/base/254222e08a67922b.webp",
    "edition": "Prismatic Evolutions · 110"
  },
  "Rescue Board": {
    "small": "img/base/29de8f0e4f0aed55.webp",
    "big": "img/base/d07e0f8e4ba15ba9.webp",
    "edition": "Prismatic Evolutions · 126"
  },
  "Kieran": {
    "small": "img/base/eabfa8c9a1abfdee.webp",
    "big": "img/base/a1e822d5b37a201d.webp",
    "edition": "Prismatic Evolutions · 113"
  },
  "Lacey": {
    "small": "img/base/bd1086aa3336a2f4.webp",
    "big": "img/base/3741de400bb28897.webp",
    "edition": "Prismatic Evolutions · 114"
  },
  "Friends in Paldea": {
    "small": "img/base/5a535de105944f22.webp",
    "big": "img/base/e2d4a8a0e10d9103.webp",
    "edition": "Prismatic Evolutions · 109"
  },
  "Professor Turo's Scenario": {
    "small": "img/base/ab90c894466a9d58.webp",
    "big": "img/base/372695f36fa3dd1a.webp",
    "edition": "Prismatic Evolutions · 121"
  },
  "Sparkling Crystal": {
    "small": "img/base/72c41e9dc1b3cfb3.webp",
    "big": "img/base/45257f3c489f3ce1.webp",
    "edition": "Prismatic Evolutions · 129"
  },
  "Great Ball": {
    "small": "img/base/6b4b54ce12a4971e.webp",
    "big": "img/base/4b2e55b4e6a11a6f.webp",
    "edition": "Paldea Evolved · 183"
  },
  "Grimsley's Move": {
    "small": "img/base/e02964d4ee73c451.webp",
    "big": "img/base/bc17b07203774847.webp",
    "edition": "Phantasmal Flames · 090"
  },
  "Punk Helmet": {
    "small": "img/base/bd2ac181ba3223e9.webp",
    "big": "img/base/9e6f6221350d2b73.webp",
    "edition": "Phantasmal Flames · 092"
  },
  "Nemona": {
    "small": "img/base/0fab618c4430f7d8.webp",
    "big": "img/base/9cf37c07aac58be7.webp",
    "edition": "Scarlet & Violet · 180"
  },
  "Fogo": {
    "small": "img/base/87cd3dd983a3a376.png",
    "big": "img/base/50fd841a320ea318.png",
    "edition": "Energia básica"
  },
  "Água": {
    "small": "img/base/c6a87ea8541f315c.png",
    "big": "img/base/d654504d9a80b679.png",
    "edition": "Energia básica"
  },
  "Elétrica": {
    "small": "img/base/ddf2fff56ccab9fb.png",
    "big": "img/base/249bb65832f38444.png",
    "edition": "Energia básica"
  },
  "Psíquica": {
    "small": "img/base/9cbac3807d70b60b.png",
    "big": "img/base/feb8cbcad5273ddf.png",
    "edition": "Energia básica"
  },
  "Sombrio": {
    "small": "img/base/803781b85b4e409a.png",
    "big": "img/base/d4ed5000e561f5cb.png",
    "edition": "Energia básica"
  }
};
const abilityText={"Agile":"Fica com recuo gratuito enquanto estiver sem Energia ligada.","Excited Turbo":"Com um Mega Pokémon ex de Fogo em campo, liga Energia de Fogo da mão a um Pokémon de Fogo do banco. Pode repetir durante o turno sem gastar a ligação manual.","Infernal Reign":"Quando este Pokémon evolui da mão, busca até 3 Energias básicas de Fogo no baralho e permite distribuí-las entre os seus Pokémon.","Boosted Evolution":"Na posição ativa, permite evoluir já no primeiro turno ou no turno em que entrou em jogo.","Rainbow DNA":"Pode evoluir para um Pokémon ex que evolui de Eevee, respeitando as restrições normais do turno.","Safeguard":"Bloqueia o dano de ataques de Pokémon ex adversários.","Fan Call":"No primeiro turno, busca até 3 Pokémon Incolores com 100 PV ou menos. Só pode ser usada uma vez naquele turno.","Insomnia":"Este Pokémon não pode ficar Adormecido.","Jewel Seeker":"Ao evoluir da mão, permite buscar até 2 Treinadores se houver um Pokémon Tera no seu campo.","Sinister Surge":"Uma vez por turno por Toxtricity, busca uma Energia Sombria para um Pokémon Sombrio no banco e coloca 2 marcadores de dano no alvo.","Excited Power":"Com um Mega Pokémon ex Sombrio em campo, este Pokémon causa 120 de dano adicional ao Pokémon ativo adversário.","Trade":"Uma vez por turno, descarta uma carta da mão para comprar 2."};
const attackText={"inferno":["90×","Descarte Energias de Fogo ligadas aos seus Pokémon. Cada uma soma 90 de dano."],"darkness":["180+","Soma 30 de dano por prêmio que o adversário já pegou."],"blazing":["130+","Soma 50 de dano por prêmio que o adversário já pegou. Depois, descarte uma Energia deste Pokémon."],"moltres":["20+","Soma 90 de dano contra um Pokémon ex ativo."],"whirlpool":["90+","Soma 90 de dano contra um Pokémon ex ou V ativo."],"drain":[null,"Cura 30 de dano deste Pokémon."],"flareRecoil":[null,"Este Pokémon causa 60 de dano a si mesmo."],"recoil":[null,"Este Pokémon causa 10 de dano a si mesmo."],"charge":[null,"Busca até 2 Energias básicas no baralho e liga as duas a um dos seus Pokémon."],"lock":[null,"Este Pokémon fica impedido de atacar no próximo turno."],"destructive":[null,"Em cara, descarte uma Energia do Pokémon ativo adversário."],"linear":[null,"Atinge um Pokémon adversário. Fraqueza e resistência valem apenas se o alvo estiver na posição ativa."],"stadium":[null,"Só causa dano quando há um Estádio em jogo."],"items":[null,"O adversário fica impedido de jogar Itens da mão no turno seguinte."],"draw2":[null,"Compre 2 cartas."],"jaws":["120+","Soma 150 de dano se este Pokémon já tiver marcadores de dano."],"family":[null,"Busca até 2 Pokémon Básicos para colocar diretamente no banco."],"fangs":["120+","Poderio Animado dá 120 de dano adicional se houver um Mega Pokémon ex Sombrio no seu campo."],"joker":["—","Usa um ataque de um Pokémon do N que esteja no seu banco."]};
const trainerText={"Rare Candy":"Coloca diretamente um Pokémon de Estágio 2 sobre um Básico da mesma linha evolutiva, respeitando as restrições do primeiro turno e do turno em que entrou.","Firebreather":"Busca até 7 Energias básicas de Fogo no baralho e coloca na mão.","Dawn":"Busca até um Pokémon Básico, um de Estágio 1 e um de Estágio 2 no baralho.","Lillie's Determination":"Embaralha sua mão no baralho e compra 6 cartas. Compra 8 se ainda tiver todos os 6 prêmios.","Ultra Ball":"Descarte 2 outras cartas da mão para buscar um Pokémon no baralho.","Nest Ball":"Busca um Pokémon Básico no baralho e o coloca diretamente no banco.","Switch":"Troca seu Pokémon ativo por um do banco sem pagar recuo.","Earthen Vessel":"Descarte uma carta da mão para buscar até 2 Energias básicas.","Boss's Orders":"Escolhe um Pokémon do banco adversário e o traz para a posição ativa.","Mega Signal":"Busca um Mega Pokémon ex no baralho.","Energy Retrieval":"Recupera até 2 Energias básicas do descarte para a mão.","Superior Energy Retrieval":"Descarte 2 outras cartas da mão para recuperar até 4 Energias básicas que já estavam no descarte.","Energy Recycler":"Devolve até 5 Energias básicas do descarte ao baralho e embaralha.","Super Rod":"Devolve até 3 Pokémon ou Energias básicas do descarte ao baralho, em qualquer combinação.","Max Rod":"Recupera até 5 Pokémon ou Energias básicas do descarte para a mão, em qualquer combinação. É uma carta ACE SPEC.","Buddy-Buddy Poffin":"Busca até 2 Pokémon Básicos com 70 PV ou menos e os coloca diretamente no banco.","Professor's Research":"Descarta sua mão e compra 7 cartas.","Crispin":"Busca até 2 Energias básicas de tipos diferentes. Liga uma a um Pokémon e põe a outra na mão.","Glass Trumpet":"Se houver um Pokémon Tera em jogo, liga uma Energia básica do descarte a cada um de até 2 Pokémon Incolores no banco.","Rescue Board":"Reduz o recuo em uma Energia. O recuo é gratuito se restarem 30 PV ou menos.","Kieran":"Escolha entre trocar seu Pokémon ativo por um do banco ou somar 30 de dano contra um Pokémon ex ou V ativo adversário neste turno.","Lacey":"Embaralha sua mão no baralho e compra 4 cartas. Compra 8 se o adversário tiver até 3 prêmios restantes.","Friends in Paldea":"Compre 3 cartas.","Professor Turo's Scenario":"Recolhe um de seus Pokémon em jogo para a mão. As demais cartas ligadas a ele vão para o descarte.","Sparkling Crystal":"Reduz em uma Energia o custo do ataque do Pokémon Tera equipado. É uma carta ACE SPEC.","Great Ball":"Olha as 7 cartas do topo e permite pegar um Pokémon entre elas. Embaralha as demais no baralho.","Grimsley's Move":"A partir do segundo turno, olha as 7 primeiras cartas e coloca um Pokémon Sombrio delas no banco. Embaralha as outras e coloca no fundo do baralho.","Punk Helmet":"Se o seu Pokémon Sombrio ativo receber dano de um ataque adversário, coloca 4 marcadores no atacante, mesmo se o portador for nocauteado.","Nemona":"Compre 3 cartas."};
const cardDialog=document.getElementById('card-detail');
const cardDialogTitle=document.getElementById('card-detail-title');
const cardDialogBody=document.getElementById('card-detail-body');
const escapeCardText=value=>String(value).replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[ch]);
// Nome para a tela: ataques e habilidades em português, cartas em inglês (pt não acha o nome delas).
const show=n=>{
  if(typeof n!=='string')return n;
  const [,name,tail='']=/^(.*?)( (?:SIR|dourado|comum|promocional|\([\w.-]+\)))?$/s.exec(customCards[n]?.name??skins[n]?.name??n);
  return pt(name)+tail;
};
const typeEnglish={'Fogo':'Fire','Água':'Water','Elétrica':'Lightning','Psíquica':'Psychic','Sombrio':'Darkness','Planta':'Grass','Luta':'Fighting','Metal':'Metal','Fada':'Fairy'};
const cardName=c=>basicEnergy(c)?typeEnglish[c.t]+' Energy':show(c.n);
// Tradução do nome da carta, só para a busca e para abrir baralhos salvos quando a tela era em português.
const oldName=n=>pt(n,'n');
// Endereço curto para cada imagem embutida: o navegador decodifica uma vez e reaproveita.
const imageLinks=new Map();
function imageLink(uri){
  if(!uri)return '';
  if(!uri.startsWith('data:'))return uri;
  if(!imageLinks.has(uri)){
    const comma=uri.indexOf(','),bytes=Uint8Array.from(atob(uri.slice(comma+1)),character=>character.charCodeAt(0));
    imageLinks.set(uri,URL.createObjectURL(new Blob([bytes],{type:uri.slice(5,uri.indexOf(';'))})));
  }
  return imageLinks.get(uri);
}
function cardArt(c,zoom=false){
  const art=cardImages[c.art||c.n],small=art?.small;
  const description=escapeCardText(zoom?'Ilustração de '+cardName(c):'');
  const img=small?`<img class="card-art" src="${imageLink(zoom&&art.big||small)}"${zoom?` data-low="${imageLink(small)}"`:' loading="lazy"'} alt="${description}" decoding="async" referrerpolicy="no-referrer">`:'';
  return `<span class="card-art-frame"><span class="symbol" aria-hidden="true">${sym[c.t]}${small?'':'<b>'+escapeCardText(cardName(c))+'</b>'}</span>${img}</span>`;
}
function cardInfoButton(c){
  return `<button type="button" class="card-info" data-inspect="${c.id}" aria-label="Ficha de ${escapeCardText(cardName(c))}">Ficha</button>`;
}
function catalogButton(key){
  return `<button type="button" class="card-info" data-catalog="${escapeCardText(key)}" aria-label="Ficha de ${escapeCardText(cardName(catalogCard(key)))}">Ficha</button>`;
}
function catalogCard(key){
  if(Object.hasOwn(skins,key))return {...catalogCard(skins[key].base),art:key};
  if(Object.hasOwn(db,key))return db[key];
  if(energyTypes.includes(key))return {n:key,k:'E',t:key};
  if(Object.hasOwn(trainerText,key))return {n:key,k:'T',t:'Treinador',sup:supporters.includes(key)};
  return null;
}
function visibleCard(id){
  const field=S.ps.flatMap(p=>p.b.flatMap(unit=>unit?[unit.c,...(unit.tool?[unit.tool]:[])]:[]));
  return [...mine().h,...field].find(c=>c.id===id);
}
let ptTexts;
const pt=(text,kind='')=>{
  const key=String(text??'').replace(/\s+/g,' ').trim();let h=0x811c9dc5;
  for(let i=0;i<key.length;i++){const u=key.charCodeAt(i);h=Math.imul(h^(u&255),0x01000193);h=Math.imul(h^(u>>8),0x01000193);}
  // Na internet os textos em português chegam logo depois da abertura; até lá, só os nomes.
  ptTexts??=JSON.parse(document.getElementById('card-pt').textContent);
  if(window.textosProntos){ptTexts={...ptTexts,...window.textosProntos};window.textosProntos=null;}
  return ptTexts[kind+(h>>>0).toString(16)+'-'+key.length]||text;
};
const notSimulated=c=>unsimulated(c.n).length?'<p class="muted">O jogo não aplica sozinho: '+escapeCardText(c.k==='P'?unsimulated(c.n).map(x=>x.split(': ')[0]).join(' · '):'o efeito desta carta')+'</p>':'';
function cardDescription(c){
  if(c.special)return `<p><strong>Energia especial</strong></p><p>No jogo, fornece 1 Energia Incolor.</p><p>${escapeCardText(pt(c.text))}</p>`;
  if(c.k==='E')return `<p><strong>Energia básica</strong></p><p>Fornece 1 Energia de ${escapeCardText(c.t)} ao Pokémon a que estiver ligada.</p>`;
  if(c.k==='T'){
    const category=stadiums.includes(c.n)?'Estádio':toolsInGame.includes(c.n)?'Ferramenta':c.sup?'Apoiador':'Item';
    return `<p><strong>Treinador · ${category}</strong></p><p>${escapeCardText(pt(trainerText[c.n])||'Resumo indisponível.')}</p>${notSimulated(c)}`;
  }
  const attacksList=c.att.map(a=>{
    const [damage=a.dmg,effect=a.eff]=attackText[a.fx]||[];
    const cost=Object.entries(a.c).map(([t,n])=>`${n} ${t==='C'?'Incolor':t}`).join(' + ')||'Sem custo de Energia';
    return `<li><strong>${escapeCardText(show(a.n))} · ${damage??a.d}</strong><br><span class="muted">${escapeCardText(cost)}</span>${effect?'<br>'+escapeCardText(pt(effect)):''}</li>`;
  }).join('');
  const tera=c.tera?'<p><strong>Tera</strong> · Não recebe dano de ataques enquanto estiver no banco.</p>':'';
  const ability=c.ability?`<p><strong>${escapeCardText(show(c.ability))}</strong> · ${escapeCardText(pt(c.abilityText)||abilityText[c.ability]||'')}</p>`:'';
  return `<p><strong>${c.h} PV · ${escapeCardText(c.t)} · ${c.stage?'Estágio '+c.stage:'Básico'}</strong></p>${c.prev?'<p>Evolui de '+escapeCardText(show(c.prev))+'.</p>':''}<p>${c.prize} prêmio(s) · Recuo ${c.ret}${c.weak?' · Fraqueza '+escapeCardText(c.weak)+' ×2':''}${c.resist?' · Resistência '+escapeCardText(c.resist)+' −30':''}</p>${tera}${ability}<ul>${attacksList}</ul>${notSimulated(c)}`;
}
const cardPick=document.getElementById('card-pick');
function openCardDetails(c){
  if(!c)return;
  cardPick.replaceChildren();cardPick.onclick=null;
  cardDialogTitle.textContent=cardName(c);
  const art=cardImages[c.art||c.n];
  cardDialogBody.innerHTML=`<div class="card-detail-grid">${cardArt(c,true)}<div>${conditionsHTML(c)}${cardDescription(c)}${art?`<p class="muted">Imagem de referência · ${escapeCardText(art.edition)}</p>${art.big?`<p><a href="${imageLink(art.big)}" target="_blank" rel="noopener noreferrer">Abrir imagem em tamanho maior</a></p>`:''}`:''}</div></div>`;
  if(!cardDialog.open)cardDialog.showModal();
}
function onCardImage(event){
  const el=event.target;
  if(!el.classList?.contains('card-art'))return;
  if(el.dataset.low&&el.src!==el.dataset.low){el.src=el.dataset.low;return;}
  el.remove();
}
for(const host of [root,cardDialog])host.addEventListener('error',onCardImage,true);
root.addEventListener('click',event=>{
  const button=event.target.closest('[data-inspect],[data-catalog]');
  if(!button)return;
  const shown=button.dataset.catalog?catalogCard(button.dataset.catalog):visibleCard(Number(button.dataset.inspect)),sim=shown&&shown.n===S.stadium&&S.phase==='play'&&trainerSim[shown.n];
  if(!sim?.stadium||!sim.run||cfg.watch)return openCardDetails(shown);
  const ready=S.t===me&&!!root.querySelector('[data-act=stadium]');
  zoomCard(shown,ready?[{act:'stadium',label:'Usar '+show(shown.n)}]:[],ready?'':S.t!==me?'Você pode usar na sua vez.':S.ps[me].stadiumUse===S.ps[me].turn?'Você já usou nesta vez.':'Agora não dá para usar: falta carta para o efeito.');
});

function deckDetails(){
  return `<details class="decklists"><summary>Ver listas dos baralhos</summary><div class="deckgrid">${[...campaign.decks].map(([name,list])=>`<section><strong>${escapeCardText(name)}</strong><ul>${Object.entries(list).map(([n,q])=>`<li>${q} × ${escapeCardText(cardName(catalogCard(n)))} ${catalogButton(n)}</li>`).join('')}</ul></section>`).join('')}</div></details>`;
}
function titleHTML(){
  return `<div class="head"><div><h2>${escapeCardText(deckName(me).toUpperCase())} <span class="rival">× ${escapeCardText(deckName(1-me).toUpperCase())}</span></h2><div class="muted">${escapeCardText(names[me])} × ${escapeCardText(names[1-me])} · ${escapeCardText(cfg.level)}</div></div><div class="actions">${soundHTML()}${cfg.online?'':btn('Jogar de novo','reset')} ${(cfg.watch?btn('Sair','menu'):cfg.online&&S.phase!=='end'?btn('Link para assistir','watchCopy')+' '+btn(link.armed?'Confirmar desistência':'Desistir','quit'):btn(cfg.tutor?'Sair do tutorial':cfg.bot?'Trocar adversário':cfg.online?'Voltar para a sala':'Sair','menu'))} ${btn('Animações: '+(animated?'ligadas':'desligadas'),'animations')}${['coin','chooseFirst'].includes(S.phase)?'':`<button type="button" id="log-button" aria-controls="match-log" aria-expanded="${logOpen}">Histórico</button>`}</div></div>${cfg.online?`<p class="link-status" id="link-status" role="status">${escapeCardText(link.trouble)}</p>`:''}`;
}
function showMenu(){
  closeShelf();
  init('menu');
}

const normalizeCardName=value=>value.normalize('NFD').replace(/\p{M}/gu,'')
  .replace(/[’‘]/g,"'").replace(/\s+/g,' ').trim().toLowerCase();
const catalogNames=[...Object.keys(db),...Object.keys(trainerText),...energyTypes].sort((a,b)=>a.localeCompare(b,'pt-BR'));
const cardAliases=new Map(catalogNames.map(key=>[normalizeCardName(key),key]));
for(const type of energyTypes){
  const name=normalizeCardName(type);
  for(const prefix of ['energia ','energia de ','energia basica de '])cardAliases.set(prefix+name,type);
}
for(const [english,symbol,type] of [['fire','r','Fogo'],['water','w','Água'],['lightning','l','Elétrica'],['psychic','p','Psíquica'],['darkness','d','Sombrio'],['grass','g','Planta'],['fighting','f','Luta'],['metal','m','Metal'],['fairy','y','Fada']])
  for(const name of [english,'{'+symbol+'}'])for(const prefix of ['','basic '])cardAliases.set(prefix+name+' energy',type);
const deckLine=raw=>raw.trim().match(/^(\d{1,2})(?:\s*[x×]\s+|[x×]|\s+)(.+)$/i);
// Títulos de seção das listas exportadas do Pokémon TCG Live, como "Pokémon: 20".
const deckHeading=line=>/^[#*\s]*(pok[eé]mon|trainers?|treinador(es)?|energ(y|ias?)|total( cards| de cartas)?)[^a-z]*$/i.test(line);
// ---- Qualquer carta: catálogo completo embutido nos blocos card-data, card-sets e img-* deste arquivo ----
const customCards={};
const builtinNames=new Set(catalogNames);
const builtinAbilities=new Set(Object.keys(abilityText));
const typeFromEnglish={Fire:'Fogo',Water:'Água',Lightning:'Elétrica',Psychic:'Psíquica',Darkness:'Sombrio',Colorless:'Incolor',Grass:'Planta',Fighting:'Luta',Metal:'Metal',Dragon:'Dragão',Fairy:'Fada'};
const setCodes=Object.fromEntries('30C:30th,30th-c AOR:xy7 AQ:ecard2 AR:pl4 ASC:me02.5 ASR:swsh10,swsh10tg B2:base4 BCR:bw7 BKP:xy9 BKT:xy8 BLK:sv10.5b BLW:bw1 BRS:swsh9,swsh9tg BS:base1 BST:swsh5 BUS:sm3 BWP:bwp CEC:sm12 CEL:cel25,cel25cc CES:sm7 CG:ex14 CIN:sm4 CL:col1 COL:col1 CPA:swsh3.5 CRE:swsh6 CRI:me04 CRZ:swsh12.5gg,swsh12.5 DAA:swsh3 DCR:dc1 DET:det1 DEX:bw5 DF:ex15 DLR:me06 DP:dp1 DR:ex3 DRI:sv10 DRM:sm7.5 DRV:dv1 DRX:bw6 DS:ex11 DX:ex8 EM:ex9 EP:bw2 EPO:bw2 EVO:xy12 EVS:swsh7 EX:ecard1 FCO:xy10 FFI:xy3 FLF:xy2 FLI:sm6 FO:base3 FST:swsh8 FUT20:fut2020 G1:gym1 G2:gym2 GE:dp4 GEN:g1 GRI:sm2 HIF:sm115 HL:ex5 HP:ex13 HS:hgss1 JTG:sv09 JU:base2 KSS:xy0 LA:dp6 LC:lc LM:ex12 LOR:swsh11,swsh11tg LOT:sm8 LTR:bw11 MA:ex4 MCD11:2011bw MCD12:2012bw MCD14:2014xy MCD15:2015xy MCD16:2016xy MCD17:2017sm MCD18:2018sm MCD19:2019sm MCD21:2021swsh MCD22:2022swsh MCD23:2023sv MCD24:2024sv MD:dp5 MEE:mee MEG:me01 MEP:mep MEW:sv03.5 MFB:mfb MT:dp2 N1:neo1 N2:neo2 N3:neo3 N4:neo4 NVI:bw3 NXD:bw4 OBF:sv03 P1:pop1 P2:pop2 P3:pop3 P4:pop4 P5:pop5 P6:pop6 P7:pop7 P8:pop8 P9:pop9 PAF:sv04.5 PAL:sv02 PAR:sv04 PBL:me05 PFL:me02 PGO:swsh10.5 PHF:xy4 PK:ex16 PL:pl1 PLB:bw10 PLF:bw9 PLS:bw8 POR:me03 PR-BLW:bwp PR-DPP:dpp PR-HS:hgssp PR-NP:np PR-SM:smp PR-XY:xyp PR:basep PRC:xy5 PRE:sv08.5 RCL:swsh2 RG:ex6 RM:ru1 RO:base5 ROS:xy6 RR:ex7,pl2 RS:ex1 SCR:sv07 SF:dp7 SFA:sv06.5 SHF:swsh4.5sv,swsh4.5 SI:si1 SIT:swsh12tg,swsh12 SK:ecard3 SLG:sm3.5 SMP:smp SS:ex2 SSH:swsh1 SSP:sv08 STS:xy11 SUM:sm1 SV:pl3 SVE:sve SVI:sv01 SVP:svp SW:dp3 TEF:sv05 TEU:sm9 TK10A:tk-sm-r TK10L:tk-sm-l TK1A:tk-ex-latia TK1O:tk-ex-latio TK2M:tk-ex-m TK2P:tk-ex-p TK3L:tk-dp-l TK3M:tk-dp-m TK4G:tk-hs-g TK4R:tk-hs-r TK5E:tk-bw-e TK5Z:tk-bw-z TK6N:tk-xy-n TK6S:tk-xy-sy TK7A:tk-xy-b TK7B:tk-xy-w TK8A:tk-xy-latia TK8O:tk-xy-latio TK9P:tk-xy-p TK9S:tk-xy-su TM:hgss4 TR:base5,ex7 TRI:hgss4 TWM:sv06 UD:hgss3 UF:ex10 UL:hgss2 UNB:sm10 UND:hgss3 UNM:sm11 UPR:sm5 VIV:swsh4 WHT:sv10.5w XY:xy1 XYP:xyp'.split(' ').map(x=>{const [code,ids]=x.split(':');return [code,ids.split(',')]}));
// Nomes entram em HTML em vários pontos do jogo: sem estes caracteres não formam marcação.
const cleanCardText=value=>String(value??'').replace(/[<>"]/g,'').trim();
// ---- Efeitos escritos nas cartas ----
// O texto em inglês é cortado em frases; cada frase vira uma operação. Só vale quando todas são reconhecidas; senão a carta fica marcada como não simulada.
// Operação com escolha é um gerador: devolve a pergunta, o jogador responde na tela e o adversário responde na hora.
const LETTER={G:'Planta',R:'Fogo',W:'Água',L:'Elétrica',P:'Psíquica',F:'Luta',D:'Sombrio',M:'Metal',Y:'Fada',N:'Dragão',C:'Incolor'};
const TYPE_CODE={Grass:'G',Fire:'R',Water:'W',Lightning:'L',Psychic:'P',Fighting:'F',Darkness:'D',Metal:'M',Fairy:'Y',Dragon:'N',Colorless:'C'};
const typeNames=Object.keys(TYPE_CODE).join('|');
const STATUS={asleep:'Adormecido',paralyzed:'Paralisado',confused:'Confuso',poisoned:'Envenenado',burned:'Queimado'};
const statusWord='Asleep|Paralyzed|Confused|Poisoned|Burned';
// Redações antigas (e algumas novas) reescritas na forma que os leitores conhecem.
const heal_=(_,n,w)=>'Heal '+n*10+' damage from '+w+', and it recovers from all Special Conditions.';
// Redação das cartas antigas -> a de hoje. Só entra quando a leitura normal falhou.
const minus=(a,b)=>Math.abs(+b-+a);
const VINT=[
  [/\bDefending Pokémon(?= is now|'s|\b(?! ))/g,"your opponent's Active Pokémon"],[/(?:any of )?your opponent's current Active Pokémon/g,"your opponent's Active Pokémon"],[/\byour current Active Pokémon\b/g,'your Active Pokémon'],[/\bthe new your opponent's Active Pokémon/gi,'the new Defending Pokémon'],
  [/([Cc])hoose (1|\d+) cards you find there/g,'$1hoose $2 of them'],[/\bthey (chooses|switches|has|draws|flips|discards|puts|shuffles|returns|reveals|attaches)\b/g,(_,v)=>'they '+(v==='has'?'have':v==='switches'||v==='attaches'||v==='discards'&&0?v.slice(0,-2):v.slice(0,-1))],[/\bcan't (chooses|switches|flips|draws|does)\b/g,(_,v)=>"can't "+(v==='does'?'do':v==='switches'?'switch':v.slice(0,-1))],
  [/\bused by this Pokémon Body\b/g,''],
  // o próprio Pokémon procurado no baralho
  [/(?:for (?:another|any) )([^.]+?) and switch it with [^.]+?\. If you do, put [^.]+? on top of your deck\. Shuffle your deck\./g,'for a $1 and switch it with this Pokémon.'],
  [/You can't use more than 1 ([^.]+?) Poké-(?:Power|Body) each turn\./g,"You can't use more than 1 $1 Ability each turn."],
  // Defensor novo
  [/[Tt]he new Defending Pokémon is now/g,'The new Active Pokémon is now'],
  [/[Bb]efore doing damage, you may (?:choose 1 of your opponent's Benched Pokémon and switch it|switch 1 of your opponent's Benched Pokémon) with (?:their|your opponent's) Active Pokémon\. If you do, this attack does (\d+) damage to the new Defending Pokémon\./g,"You may switch 1 of your opponent's Benched Pokémon with their Active Pokémon."],
  [/If you do, this attack does \d+ damage to the new Defending Pokémon\./g,''],[/damage to the new Defending Pokémon/g,'damage to the new Active Pokémon'],
  // dano "X mais Y"
  [/this attack does \d+ damage plus (\d+) more damage/g,'this attack does $1 more damage'],[/[Tt]his attack does \d+ damage plus (\d+) damage for each heads/g,'This attack does $1 more damage for each heads'],[/this attack does (\d+) more damage and (your opponent's Active Pokémon is now [^.]+)\./g,'this attack does $1 more damage, and $2.'],
  [/this attack does (\d+) more damage and does (\d+) damage to ([^.]+)\./g,'this attack does $1 more damage, and this attack does $2 damage to $3.'],
  [/[Tt]his attack does (\d+) damage times the (?:total )?(?:number|amount) of (.+?)\./g,(_,n,w)=>'This attack does '+n+' damage for each '+w.replace(/^heads$/,'heads').replace(/Pokémon in play that has/,'Pokémon in play that has')+'.'],
  [/Energy attached to (?:both )?(?:all of the Active Pokémon «both»|(?:this Pokémon|your Active Pokémon) and (?:your opponent's Active Pokémon|the Active Pokémon))/g,'Energy attached to both Active Pokémon'],
  [/this attack's base damage is (\d+) instead of (\d+)/g,(_,a,b)=>+a>+b?'this attack does '+(a-b)+' more damage':_],[/[Aa]s long as (your opponent's Active Pokémon's remaining HP is \d+ or less|[^,]+?), this attack does/g,'If $1, this attack does'],
  [/[Dd]uring your next turn, (?:this Pokémon's )?([A-Z][\w' -]+?)(?: attack)? does (\d+) damage plus (\d+) more damage/g,"During your next turn, this Pokémon's $1 attack does $3 more damage"],
  [/[Dd]uring your next turn, this Pokémon's ([A-Z][\w' -]+?) attack's base damage is (\d+) instead of (\d+)/g,(_,n,a,b)=>"During your next turn, this Pokémon's "+n+' attack does '+(a-b)+' more damage'],[/[Dd]uring your next turn, this Pokémon's ([A-Z][\w' -]+?) attack's base damage is doubled/g,"During your next turn, this Pokémon's $1 attack does double damage"],
  [/any damage done to this Pokémon by attacks is increased by (\d+)/g,'this Pokémon takes $1 more damage from attacks'],
  [/[Aa]pply Weakness and Resistance\./g,''],[/[Tt]his attack does damage(?: to your opponent's Active Pokémon)? equal to half your opponent's Active Pokémon's remaining HP/g,"This attack does damage equal to half your opponent's Active Pokémon's remaining HP"],
  [/You can't (?:add|do) more than (\d+) damage (?:in )?this way\./g,"You can't add more than $1 damage in this way."],[/but not used to pay for this attack(?='s Energy [Cc]ost|\.)(?:'s Energy [Cc]ost)?/g,"but not used to pay for this attack's Energy cost"],[/each ([WRGLPFMD]) Energy attached/g,'each {$1} Energy attached'],
  // moedas
  [/If you get (\d+) or more heads,/g,'If at least $1 of them are heads,'],[/If you get (\d+) heads,/g,'If $1 of them are heads,'],[/If (?:either|1|one) (?:of them|or both) (?:is|are) heads,/g,'If at least 1 of them is heads,'],[/If tails (?=this|you|your)/g,'If tails, '],[/ flip a number of coins equal to the number of ([^.,]+?) you discarded/g,' flip a coin for each $1 you discarded'],
  [/([Yy])ou can't flip more than (\d+) coins in this way/g,"$1ou can't flip more than $2 coins in this way"],
  [/([Yy])our opponent flips a number of coins equal to the number of Pokémon on their Bench/g,"$1our opponent flips a coin for each of your opponent's Benched Pokémon"],[/[Tt]his attack does (\d+) damage times the number of tails/g,'This attack does $1 damage for each tails'],
  [/If your opponent has any Benched Pokémon, choose 1 of them and flip a coin\. If heads, this attack does (\d+) damage to that Pokémon/g,"Flip a coin. If heads, this attack does $1 damage to 1 of your opponent's Benched Pokémon"],[/If your opponent has any Benched Pokémon, choose (?:up to )?(\d+) of them\. This attack does (\d+) damage to (?:each of them|that Pokémon|it)/g,"This attack does $2 damage to $1 of your opponent's Benched Pokémon"],
  [/[Ff]lip a coin for each of your opponent's Pokémon\. If that coin flip is heads, this attack does (\d+) damage to that Pokémon/g,"Flip a coin for each of your opponent's Pokémon, damaging it $1 on heads"],
  // condições
  [/is now (\w+(?: and \w+)?) and can't retreat during your opponent's next turn/g,"is now $1, and during your opponent's next turn, that Pokémon can't retreat"],[/Choose either (\w+) or (\w+)\./g,'Choose $1 or $2.'],[/can't become (Asleep|Confused|Paralyzed|Poisoned|Burned)/g,"can't be $1"],[/ is already (Asleep|Confused|Paralyzed)/g,' is $1'],
  [/Both your opponent's Active Pokémon and (?:this Pokémon|[A-Z]\w+) are now/g,'Both Active Pokémon are now'],[/remove all Special Conditions (?:affecting|from) this Pokémon/g,'it recovers from all Special Conditions'],[/That Pokémon is no longer Asleep[^.]*\./g,''],
  [/you may choose your opponent's Active Pokémon\. That Pokémon is now (\w+)\./g,"you may make your opponent's Active Pokémon $1."],[/If heads, choose your opponent's Active Pokémon\. That Pokémon is now (\w+)\./g,"If heads, your opponent's Active Pokémon is now $1."],
  [/At the end of your opponent's next turn, that Pokémon is/g,"At the end of your opponent's next turn, your opponent's Active Pokémon is"],[/([Yy])our opponent's Active Pokémon is Knocked Out at the end of your opponent's next turn/g,"At the end of your opponent's next turn, your opponent's Active Pokémon will be Knocked Out"],
  // proteção
  [/[Pp]revent all (damage from and effects of|effects of|damage from|damage done by) attacks( from your opponent's [^.]*?)? during your opponent's next turn done to this Pokémon/g,"During your opponent's next turn, prevent all $1 attacks$2 done to this Pokémon"],[/prevent all damage done by attacks to this Pokémon during your opponent's next turn/g,"during your opponent's next turn, prevent all damage done to this Pokémon by attacks"],
  [/[Pp]revent all effects of attacks done to this Pokémon by the Attacking Pokémon/g,"Prevent all effects of attacks from your opponent's Pokémon done to this Pokémon"],[/any damage done by an attack from your opponent's Pokémon is reduced by (\d+)/g,"attacks used by your opponent's Pokémon do $1 less damage"],
  [/^Whenever an attack does anything to this Pokémon, flip a coin\. If heads, prevent all effects of that attack, including damage, done to this Pokémon\./,'If any damage is done to this Pokémon by attacks, flip a coin. If heads, prevent that damage.'],
  // energia
  [/[Rr]eturn ((?:\d+|an?|all) (?:\{\w\} )?Energy) attached to (this Pokémon) to your hand/g,'put $1 attached to $2 into your hand'],[/choose an Energy attached to your opponent's Active Pokémon and return it to your opponent's hand/g,"put an Energy attached to your opponent's Active Pokémon into your opponent's hand"],
  [/[Dd]iscard as many ((?:\{\w\} )?)Energy(?: cards)? attached to (this Pokémon|your Pokémon) as you like/g,'discard any number of $1Energy from $2'],[/[Yy]ou may discard any number of (\{\w\} )?Energy attached to this Pokémon when you use this attack/g,'You may discard any number of $1Energy from this Pokémon'],
  [/If you do, flip a coin for each (?:\{\w\} )?Energy(?: cards?)? you discarded/g,'Flip a coin for each Energy card you discarded in this way'],[/times the number of ((?:\{\w\} )?Energy(?: cards?)?) you discarded\b(?! in)/g,'times the number of $1 you discarded in this way'],[/for each ((?:\{\w\} )?Energy(?: card)?)s? you discarded(?=\.)/g,'for each Energy card you discarded in this way'],
  [/[Dd]iscard a number of Energy attached to this Pokémon equal to the number of heads/g,'For each heads, discard an Energy from this Pokémon'],[/[Dd]iscard (\d+|an?) ((?:\{\w\} )?)Energy attached to this Pokémon or this attack does nothing/g,"Discard $1 $2Energy from this Pokémon. If you can't, this attack does nothing"],
  [/If your opponent's Active Pokémon has any Energy attached to it, flip a coin\. If heads, choose 1 of those Energy cards and discard it/g,"Flip a coin. If heads, discard an Energy attached to your opponent's Active Pokémon"],[/(?:[Tt]hen, )?[Ii]f there are any Energy attached to your opponent's Active Pokémon, choose 1 of them and discard it/g,"Discard an Energy attached to your opponent's Active Pokémon"],
  [/If you have any Benched Pokémon and if there are any basic Energy attached to this Pokémon, take 1 of those Energy cards and attach it to 1 of those Pokémon/g,'Move a basic Energy from this Pokémon to 1 of your Benched Pokémon'],[/[Tt]ake (?:1|an?) ((?:basic )?(?:\{\w\} )?)Energy(?: cards?)? attached to (1 of your (?:Benched )?Pokémon) and attach it to (another of your Pokémon|a different one|your Active Pokémon|this Pokémon)/g,(_,a,b,c)=>'move a '+a+'Energy from '+b+' to '+c.replace('a different one','another of your Pokémon')],
  [/[Tt]ake (up to \d+|\d+|an?) ([^.]*?Energy cards?) from your discard pile and attach (?:them|it) to/g,'attach $1 $2 from your discard pile to'],[/[Cc]hoose (up to \d+|\d+|an?) ([^.]*?Energy cards?) from your discard pile and attach (?:them|it) to/g,'attach $1 $2 from your discard pile to'],[/If there are any ([^.]*?)Energy(?: cards)? in your discard pile, choose 1 of them and attach it to/g,'Attach a $1Energy card from your discard pile to'],
  [/a Holon Energy card/g,'a card that has "Holon Energy" in its name'],[/As often as you like during your turn, you may (\w+) an? /g,'As often as you like during your turn, you may $1 a '],[/ from this Pokémon to 1 of those Pokémon/g,' from this Pokémon to 1 of your Benched Pokémon'],
  [/you may turn all basic Energy attached to all of your Pokémon into (\{\w\}) Energy for the rest of the turn/g,'you may have all basic Energy attached to your Pokémon be $1 Energy until the end of your turn'],
  [/[Ww]hen you attach an? ([^,]*?Energy)(?: card)? from your hand to this Pokémon,/g,'Whenever you attach a $1 card from your hand to this Pokémon,'],
  [/\b(?:While in play, )?([A-Z][\w ]*? Energy) provides every type of Energy but provides (?:only )?(\d) Energy at a time/g,'This card provides every type of Energy but provides only $2 Energy at a time'],[/^Attach [A-Z][\w ]*? Energy to 1 of your Pokémon\. /,''],[/[A-Z][\w ]*? Energy provides \{C\} Energy when attached to a Pokémon that already has Special Energy attached to it\./g,'If the Pokémon this card is attached to has any other Special Energy attached, this card provides {C} Energy instead.'],
  [/^[A-Z][\w ]*? Energy can be attached only to an Evolved Pokémon excluding Pokémon-ex\./,"This card can only be attached to an Evolved Pokémon that isn't a Pokémon-ex."],[/When the Pokémon [\w ]*?Energy is attached to is no longer an Evolved Pokémon, discard [\w ]*?Energy\./,'If this card is attached to anything other than an Evolved Pokémon, discard this card.'],[/Your opponent's Pokémon by the Pokémon [\w ]*?Energy is attached to takes (\d+) less damage from attacks\./,'Attacks used by the Pokémon this card is attached to do $1 less damage.'],
  // trocas
  [/([Ss])witch (?!1 |your|this|it|them|their|that)[A-Z][\w'. -]*? with 1 of your Benched Pokémon/g,'$1witch this Pokémon with 1 of your Benched Pokémon'],[/[Cc]hoose 1 of your opponent's Benched Pokémon and switch it with (?:your opponent's|their) Active Pokémon/g,"switch 1 of your opponent's Benched Pokémon with their Active Pokémon"],[/[Yy]ou may have your opponent switch 1 of your opponent's Benched Pokémon with their Active Pokémon/g,'You may have your opponent switch their Active Pokémon with 1 of their Benched Pokémon'],
  [/If your opponent has any Benched Pokémon, they choose 1 of them and switch it with their Active Pokémon[,;] then, if you have any Benched Pokémon, you switch 1 of them with your Active Pokémon/g,'Your opponent switches their Active Pokémon with 1 of their Benched Pokémon. Switch this Pokémon with 1 of your Benched Pokémon'],
  [/^(.+?) This attack can't be used if (your opponent has no Benched Pokémon)\./,'If $2, this attack does nothing. $1'],
  // mão e baralho
  [/If your opponent has (\d+) or more cards in their hand, your opponent discards a number of cards until your opponent has (\d+) cards left in their hand/g,'Your opponent discards cards from their hand until they have $2 cards in their hand'],[/If your opponent has (\d+) or more cards in their hand, discard a number of cards without looking until your opponent has (\d+) cards left in their hand/g,"Discard random cards from your opponent's hand until they have $2 cards in their hand"],
  [/If you have (?:less|fewer) cards in your hand than your opponent, draw cards until you have the same number of cards(?: in your hand)? as your opponent/g,'Draw cards until you have the same number of cards in your hand as your opponent'],[/from the top of (?:either player's) deck and rearrange them as you like/g,"of either player's deck and put them back in any order"],[/Look at up to (\d+) cards of either/g,'Look at the top $1 cards of either'],
  [/[Dd]iscard the top (card|\d+ cards) from (your|your opponent's) deck/g,'discard the top $1 of $2 deck'],[/[Yy]our opponent discards the top (card|\d+ cards) of their deck/g,"discard the top $1 of your opponent's deck"],[/([Ss])huffle this Pokémon and all cards attached to it back into your deck/g,'$1huffle this Pokémon and all attached cards into your deck'],
  [/you may discard (?:1|an?) (Energy card|card) from your hand\. Then,? draw up to (\d+) cards(?: from your deck)?/g,'you may discard a $1 from your hand. If you do, draw up to $2 cards'],[/you may put a card from your hand back on your deck\./g,'you may put a card from your hand on top of your deck.'],
  [/[Cc]hoose as many ([^.]*?Energy) cards from your hand as you like and show them to your opponent\. This attack does (\d+) damage for each Energy cards? you chose\. Put those Energy cards on top of your deck\. Shuffle your deck/g,'Shuffle any number of $1 cards from your hand into your deck. This attack does $2 damage for each card you shuffled in this way'],
  [/[Ss]earch (your|your opponent's) discard pile for a Supporter card and use the effect of that card as the effect of this attack/g,'Choose a Supporter card from $1 discard pile and use its effect as the effect of this attack'],[/choose a Supporter card you find there and use the effect of that card as the effect of this power/g,'choose a Supporter card you find there and use its effect as the effect of this attack'],
  [/[Cc]hoose (up to \d+|\d+|an?) ([^.]+?) from your discard pile and put (?:them|it) into your hand/g,'put $1 $2 from your discard pile into your hand'],
  // evolução
  [/[Yy]ou may do (\d+) more damage for each ([^.]+)\. If you do, discard ([^.]+)\./g,'You may discard $3. If you do, this attack does $1 more damage for each $2.'],
  [/[Rr]emove the highest Stage Evolution card from (your opponent's Active Pokémon) and shuffle that card into your opponent's deck/g,"devolve $1 by shuffling the highest Stage Evolution card on it into your opponent's deck"],[/If your opponent has any Evolved Pokémon in play, remove the highest Stage Evolution card from each of them and put those cards back into their hand/g,"Devolve each of your opponent's evolved Pokémon by putting the highest Stage Evolution card on it into your opponent's hand"],[/[Dd]evolve (each of your opponent's|1 of your opponent's) evolved Pokémon and put the highest Stage Evolution card on it into/g,'devolve $1 evolved Pokémon by putting the highest Stage Evolution card on it into'],
  [/[Rr]emove the highest Stage Evolution card from (your opponent's Active Pokémon) and put (?:it|that card) (?:back )?into (?:their|your opponent's) hand/g,"devolve $1 by putting the highest Stage Evolution card on it into your opponent's hand"],
  [/[Ww]hen you play (?!this|a |an |any)[A-Z][^,.]*? from your hand to evolve your Active Pokémon, you may /g,'When you play this Pokémon from your hand to evolve your Active Pokémon, you may '],[/[Ww]hen you play (?!this|a |an |any)[A-Z][^,.]*? from your hand to evolve your Active Pokémon, (?!you may)/g,'When you play this Pokémon from your hand to evolve your Active Pokémon, '],
  [/[Ww]hen you play (?!a |an |any)[A-Z\w][^,.]*? from your hand(?: to evolve (?:1 of your Pokémon|a Pokémon))?, (?!before)(?:you may )?/g,'When you play this Pokémon from your hand to evolve 1 of your Pokémon during your turn, you may '],
  [/\{\w\} Basic Pokémon/g,w=>'Basic '+w.slice(0,3)+' Pokémon'],[/\b(Grass|Fire|Water|Lightning|Psychic|Fighting|Darkness|Metal|Fairy|Dragon|Colorless) (Basic|Evolution) Pokémon/g,(_,t,k)=>k+' {'+TYPE_CODE[t]+'} Pokémon'],
  // marcadores
  [/[Cc]ount the number of (?:Prize cards your opponent has taken)\. Attach up to that many ([^.]+?Energy) cards from your discard pile to this Pokémon/g,'Attach up to 1 $1 card from your discard pile to this Pokémon for each Prize card your opponent has taken'],
  [/[Cc]ount the number of (damage counters on this Pokémon|cards in your hand|cards in your opponent's hand|your Pokémon that have any damage counters on them|your Benched Pokémon|Energy attached to this Pokémon|[^.]+?)\. (?:Then )?[Pp]ut that many damage counters on ([^.]+)\./g,(_,w,t)=>'Put 1 damage counter on '+t+' for each '+w.replace(/^damage counters/,'damage counter').replace(/^cards/,'card').replace(/^your Pokémon that have any damage counters on them/,'of your Pokémon that has any damage counters on it').replace(/^your Benched/,'of your Benched')+'.'],
  [/on each of your opponent's Pokémon that already has damage counters on it/g,"on each of your opponent's Pokémon that has any damage counters on it"],[/until (?:it|that Pokémon) is (\d+) HP away from being Knocked Out/g,'until its remaining HP is $1'],[/you may move 1 damage counter from 1 of your opponent's Pokémon to another(?=[ .])(?! of)/g,"you may move 1 damage counter from 1 of your opponent's Pokémon to another of their Pokémon"],
  [/If this attack does any damage to your opponent's Active Pokémon,|If this attack damages your opponent's Active Pokémon,/g,'If you did any damage with this attack,'],[/heal (\d+) damage from this Pokémon, if it has any/g,'heal $1 damage from this Pokémon'],
  [/([Hh])eal a number of damage|[Rr]emove a number of damage counters from (?:this Pokémon|[A-Z]\w+) equal to half the damage done to your opponent's Active Pokémon/g,(all,h)=>h?all:"heal damage from this Pokémon equal to half the damage you did to your opponent's Active Pokémon"],[/ ?If (?:this Pokémon|it|the Pokémon|that Pokémon) has fewer damage counters than that, remove all of them\./g,''],
  [/If this Pokémon was attacked last turn, do the final result of that attack on this Pokémon to your opponent's Active Pokémon|If this Pokémon was damaged by an attack during your opponent's last turn, this attack does the same amount of damage(?: done to this Pokémon)? to your opponent's Active Pokémon/g,"If this Pokémon was damaged by an attack during your opponent's last turn, this attack does that much more damage"],
  // contínuos
  [/^As long as (this Pokémon's remaining HP is \d+ or less), this Pokémon does (\d+) more damage to your opponent's Active Pokémon/,"If $1, attacks used by this Pokémon do $2 more damage to your opponent's Active Pokémon"],[/^As long as (this Pokémon is the only Pokémon you have in play),/,'If $1,'],[/[Ee]ach of attacks used by/g,'attacks used by'],
  [/your opponent's Pokémon can't use any Poké-Powers/g,"your opponent's Pokémon in play have no Abilities"],[/your opponent can't use any Poké-Powers on their Pokémon/g,"your opponent's Pokémon have no Abilities"],[/ has any Poké-(?:Powers|Bodies)/g,' has an Ability'],[/ (?:any )?Poké-(?:Powers|Bodies) or Poké-(?:Powers|Bodies)/g,' Abilities'],
  [/[Yy]ou pay \{C\} less to retreat this Pokémon for each Energy attached to it/g,"This Pokémon's Retreat Cost is {C} less for each Energy attached to it"],[/[Yy]ou pay (\{C\}+) less to retreat this Pokémon/g,"this Pokémon's Retreat Cost is $1 less"],
  // Treinadores
  [/^Attach this card to 1 of your (.*?)Pokémon(.*?) in play\. That Pokémon may use this card's attack instead of its own\. At the end of your turn, discard this card\./,(_,a,b)=>(a||b?'This card can only be attached to '+(/^[AEIOU]/.test(a)?'an ':'a ')+a+'Pokémon'+b+'. ':'')+'The Pokémon this card is attached to can use the attack on this card. If this card is attached to 1 of your Pokémon, discard it at the end of your turn.'],
  [/At the end of your opponent's turn after you played this card, discard this card\./g,"If this card is attached to 1 of your Pokémon, discard it at the end of your opponent's turn."],[/The Pokémon this card is attached to's type is (\{\w\}|\w+)/g,(_,t)=>'The Pokémon this card is attached to is '+(t[0]==='{'?t:'{'+(TYPE_CODE[t]||t)+'}')+' type'],
  [/Trade 1 of the Basic Pokémon or Evolution cards in your hand for 1 of the Basic Pokémon or Evolution cards from your deck\. Shuffle your deck\./,'Put a Pokémon from your hand into your deck. If you do, search your deck for a Pokémon, put it into your hand.'],[/Put an? ([^.]+?) from those (?:cards you find there|cards) into your hand/g,'Put a $1 you find there into your hand'],
  [/Search your discard pile for basic Energy cards\. You may either show 1 basic Energy card to your opponent and put it into your hand, or show (\d+) basic Energy cards to your opponent and shuffle them into your deck\./,'Choose 1: • Put a basic Energy card from your discard pile into your hand. • Shuffle $1 basic Energy cards from your discard pile into your deck.'],
  [/^Choose 1 of your Pokémon in play and return its Basic Pokémon card to your hand\.$/,'Return only the Basic card of 1 of your Pokémon to your hand.']
];
function vintage(s,name){
  if(name)for(const n of [name,name.replace(/ (?:ex|EX|GX|LV\.X|δ|V|VMAX|VSTAR|BREAK|☆|Star|E4|FB|GL|G|C|4)$/,'')]){
    const own=n.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
    s=s.replace(new RegExp("(\\b(?:another|any|an?|named|play|for|M|Dark|Light|more than \\d+|put|\\d+) (?:other )?)?(?<![\"\\w])"+own+"(?![\\w\"]| (?:ex|EX|GX|LV|Poké|card|that|you|in play|and/or|from your hand)\\b|s\\b)",'g'),(all,pre)=>pre?all:'this Pokémon');
  }
  s=s.replace(/^this/,'This').replace(/\. this/g,'. This');
  for(let k=0;k<2;k++)for(const [p,to] of VINT)s=s.replace(p,to);
  return s.replace(/\s+/g,' ').replace(/([.!] )([a-z])/g,(_,a,b)=>a+b.toUpperCase()).replace(/^[a-z]/,w=>w.toUpperCase()).trim();
}
VINT.push(
  // teto do dano extra
  [/[Tt]his attack does (?:\d+ damage plus )?(\d+) (?:more )?(?:damage )?for each (?:attached )?([^.]*?but not used to pay for this attack's Energy cost)\. (?:You can't add more th[ae]n (\d+) damage (?:in )?this way|Extra (?:\{?\w+\}? )?Energy after the (?:(\d)\w\w|end) (?:doesn't|don't) count)\./g,(_,n,w,cap_,k)=>'This attack does '+n+' more damage for each '+w.replace(/^basic Energy/,'Energy')+', up to '+(cap_?cap_/n:k||2)+'.'],
  [/([Pp])ut 1 damage counter on ([^.]+?) for each ([^.]+)\. You can't put more than (\d+) damage counters (?:on [^.]+ )?in this way\./g,'$1ut 1 damage counter on $2 for each $3, up to $4.'],
  [/takes (\d+) less damage from attacks((?: from your opponent's Pokémon)?) for each ([^.]+)\. You can't reduce more than (\d+) damage in this way\./g,(_,n,by,w,c)=>'takes '+n+' less damage from attacks'+by+' for each '+w+', up to '+c/n+'.'],[/[Ff]lip a number of coins equal to the number of ([^.]+?)\.((?: [^.]+\.)*?) You can't flip more than (\d+) coins in this way\./g,'Flip a number of coins equal to the number of $1, up to $3.$2'],
  // redação solta
  [/\b(you have|has) only (\d+) Prize cards? left/g,'$1 exactly $2 Prize card remaining'],[/[Tt]his attack does (\d+) damage plus (\d+) (?:more )?damage (?=for each|times)/g,'This attack does $2 more damage '],[/ times (?:the )?number of (heads|tails)/g,(_,w)=>' for each '+w],[/ times (?:the )?number of damage counters/g,' for each damage counter'],[/for each (\w+ )?Energy [Cc]ards? attached/g,'for each $1Energy attached'],[/more for each/g,'more damage for each'],[/more damage damage/g,'more damage'],
  [/[Ii]f heads this/g,'If heads, this'],[/[Ff]lip a coin, If/g,'Flip a coin. If'],[/both coins are/g,'both of them are'],[/If 1 is heads and 1 is tails, this attack just does \d+ damage\./g,''],[/If not, this attack does \d+ damage\./g,''],[/([Dd])iscard a fire Energy/g,'$1iscard a {R} Energy'],[/\bR Energy\b/g,'{R} Energy'],[/\bL Energy\b/g,'{L} Energy'],[/\bL Pokémon\b/g,'{L} Pokémon'],[/ in play with ([A-Z]\w+) in its name/g,' that has "$1" in its name'],[/ with ([A-Z]\w+) in its name/g,' that has "$1" in its name'],[/ that (has|have) ([A-Z][\w' ]*?) in (its|their) names?/g,' that $1 "$2" in $3 name'],
  [/[Bb]oth (?:this Pokémon and your opponent's Active Pokémon|Activate Pokémon) are now (\w+)/g,'Both Active Pokémon are now $1'],[/N\/a/g,''],[/Active Pokémon «both»(?=\.|,)/g,'Active Pokémon'],[/[Tt]his [Pp]ower can't be used/g,"This power can't be used"],[/Paralysed/g,'Paralyzed'],[/an opponent's/g,"your opponent's"],[/an? ([^.,]*?) named ([A-Z][\w ]+?) and put/g,'a $2 and put'],
  [/([Tt])his Pokémon does (\d+) damage to itself,? and don't apply Weakness(?: and Resistance)? to this damage/g,'$1his Pokémon also does $2 damage to itself'],[/[Tt]his Pokémon does damage to itself equal to (\d+) times the number of ([^.]+)/g,'This Pokémon also does $1 damage to itself for each $2'],[/[Tt]his Pokémon does (\d+) damage times the number of tails to itself/g,'This Pokémon also does $1 damage to itself for each tails'],
  [/[Dd]on't apply Weakness (?:or|and) Resistance\./g,"This attack's damage isn't affected by Weakness or Resistance."],[/([Tt])his attack does (\d+) damage to that Pokémon and (\d+) damage to each of your opponent's other Pokémon/g,"$1his attack does $2 damage to that Pokémon. This attack also does $3 damage to each of your opponent's other Pokémon"],
  // depois do ataque
  [/[Aa]fter your attack, you may switch/g,'You may switch'],[/([Aa]fter your attack, )?([Rr])emove from this Pokémon (?:the|a) number of damage counters equal to the damage you did to your opponent's Active Pokémon/g,(_,a)=>"Heal from this Pokémon the same amount of damage you did to your opponent's Active Pokémon"],[/[Rr]emove a number of damage counters from this Pokémon equal to the damage (?:done to your opponent's Active Pokémon|dealt)/g,"Heal from this Pokémon the same amount of damage you did to your opponent's Active Pokémon"],
  [/[Rr]emove from this Pokémon a number of damage counters equal to the (?:amount|number) of ([^.]+)/g,'Heal 10 damage from this Pokémon for each $1'],[/[Hh]eal from this Pokémon (\d+) damage for each ([^.]+)/g,'Heal $1 damage from this Pokémon for each $2'],[/[Ff]or each heads, heal (\d+) damage from each of your Pokémon\. If a Pokémon has fewer damage counters than the number of heads, remove all of them/g,'Heal $1 damage from each of your Pokémon for each heads'],[/ from each of your Pokémon that has any\./g,' from each of your Pokémon.'],[/, including this Pokémon\./g,'.'],[/If there are any damage counters on this Pokémon, remove 1 (?:of them|cards you find there)/g,'Heal 10 damage from this Pokémon'],[/[Rr]emove a damage counter from/g,'heal 10 damage from'],
  // proteção no próximo turno
  [/[Dd]uring (?:your )?opponent's next turn, (?:if this Pokémon would be damaged by an attack, prevent that attack's damage done to this Pokémon|prevent all damage done to this Pokémon by attacks) if that damage is (\d+) or less/g,"During your opponent's next turn, prevent all damage done to this Pokémon by attacks if that damage is $1 or less"],
  [/If your opponent's Active Pokémon attacks this Pokémon during your opponent's next turn, (?:any damage done by the attack is reduced? by (\d+)|this Pokémon takes (\d+) less damage from attacks)/g,(_,a,b)=>"During your opponent's next turn, this Pokémon takes "+(a||b)+' less damage from attacks'],[/[Tt]his Pokémon during your opponent's next turn takes (\d+) less/g,"During your opponent's next turn, this Pokémon takes $1 less"],
  [/your opponent's Active Pokémon can't attack this Pokémon during your opponent's next turn/g,"during your opponent's next turn, your opponent's Active Pokémon can't attack"],[/can't become affected by a Special Condition/g,"can't be affected by any Special Conditions"],[/[Pp]revent all effects, including damage, done to this Pokémon by attacks from (your opponent's [^.]+)/g,'prevent all damage from and effects of attacks from $1 done to this Pokémon'],[/[Pp]revent all effects, excluding damage, done to this Pokémon by attacks from (your opponent's [^.]+)/g,'prevent all effects of attacks from $1 done to this Pokémon'],[/[Pp]revent all effects of your opponent's attacks done to this Pokémon/g,"Prevent all effects of attacks from your opponent's Pokémon done to this Pokémon"],
  [/[Ww]henever an attack does damage to this Pokémon during your opponent's next turn, that attack only does half the damage to this Pokémon|[Dd]uring your opponent's next turn, whenever this Pokémon takes damage, divide that damage in half/g,"during your opponent's next turn, this Pokémon takes half damage from attacks"],[/[Dd]uring your opponent's turn, if this Pokémon would be damaged by an attack from your opponent's Pokémon, flip a coin\. If heads, reduce that damage by (\d+)/g,"If any damage is done to this Pokémon by attacks, flip a coin. If heads, this Pokémon takes $1 less damage from that attack"],
  [/attacks from (?:each of )?your opponent's Pokémon that has Special Energy attached to it/g,"attacks from your opponent's Pokémon that have any Special Energy attached"],[/your opponent's Pokémon with Abilities/g,"your opponent's Pokémon that have an Ability"],[/[Pp]revent all damage done to this Pokémon by attacks from/g,'Prevent all damage done to this Pokémon by attacks from'],
  // travas
  [/[Yy]ou can't use this attack during your next turn|[Tt]his Pokémon can't use this attack during your next turn|[Tt]his attack can't be used during your next turn/g,()=>"during your next turn, this Pokémon can't use this attack"],[/[Ee]ither way, you can't use this attack again as long as this Pokémon stays in play\.?/g,"This Pokémon can't use this attack again until it leaves the Active Spot."],[/[Yy]ou can't use this attack again until this Pokémon leaves[^.]*\./g,"This Pokémon can't use this attack again until it leaves the Active Spot."],
  [/your opponent can't play (Trainer|Supporter|Item) cards during (?:their|your opponent's) next turn/gi,(_,k)=>"during your opponent's next turn, they can't play any "+k+' cards from their hand'],[/your opponent can't attach (?:any )?Energy(?: cards)? from their hand to (?:their|your opponent's|the) Active Pokémon during (?:their|your opponent's) next turn/gi,"during your opponent's next turn, Energy cards can't be attached from your opponent's hand to their Active Pokémon"],[/until the end of your opponent's next turn your/g,"until the end of your opponent's next turn, your"],
  [/[Tt]his attack can't be used unless (this Pokémon and your opponent's Active Pokémon) have the same number of Energy attached to them/g,"If $1 have a different amount of Energy attached to them, this attack does nothing"],[/[Yy]ou can't (?:use )?this attack unless your opponent's Active Pokémon is Asleep/g,"If your opponent's Active Pokémon isn't Asleep, this attack does nothing"],
  [/[Tt]hat Pokémon can use only that attack during your opponent's next turn/g,"During your opponent's next turn, that Pokémon can use only that attack"],[/[Cc]hoose 1 of defenders attacks\. Defender cannot use that attack next turn/g,"Choose 1 of your opponent's Active Pokémon's attacks. During your opponent's next turn, that Pokémon can't use that attack"],
  [/[Yy]our opponent's Active Pokémon can't use any Poké-Powers until the end of your opponent's next turn/g,"Until the end of your opponent's next turn, your opponent's Active Pokémon has no Abilities"],[/[Aa]ll Pokémon Powers stop working until the end of your opponent's next turn/g,"Until the end of your opponent's next turn, each Pokémon «both» has no Abilities"],[/If that Pokémon has a Pokémon Power, that power stops working until the end of your opponent's next turn/g,"Until the end of your opponent's next turn, that Pokémon has no Abilities"],
  [/[Yy]our opponent's Active Pokémon can't retreat or use any Poké-Powers during your opponent's next turn/g,"During your opponent's next turn, your opponent's Active Pokémon can't retreat. During your opponent's next turn, your opponent's Active Pokémon has no Abilities"],[/ (?:Abilities|an Ability) or Poké-(?:Bodies|Powers)/g,' an Ability'],[/ with (?:a )?Poké-(?:Body|Bodies|Powers?)(?: or (?:a )?Poké-(?:Powers?|Body|Bodies))?/g,' that has an Ability'],[/has any an Ability/g,'has an Ability'],
  // energia
  [/attack to do/g,'attack do'],[/([Dd])iscard (all|\d+|an?|any) ((?:[Bb]asic )?(?:\{\w\} )?)Energy (?:attached to|from) this Pokémon or this attack does nothing/g,"$1iscard $2 $3Energy from this Pokémon. If you can't, this attack does nothing"],[/Discard (\d+) [Bb]asic Energy from this Pokémon/g,'Discard $1 Basic Energy from this Pokémon'],[/Discard 1 Energy card to this Pokémon/g,'Discard an Energy from this Pokémon'],[/Discard 1 Energy attached to this Pokémon in order use this attack/g,'Discard an Energy from this Pokémon'],
  [/If there are any ((?:\{\w\} )?Energy) cards in your discard pile, attach 1 of them to/g,'attach a $1 card from your discard pile to'],[/a card that has "Holon Energy" in its name/g,'an Energy card that has "Holon Energy" in its name'],[/[Aa]s often as you like during your turn, choose an Energy attached to 1 of your Pokémon and return it to your hand/g,'As often as you like during your turn, you may put an Energy attached to 1 of your Pokémon into your hand'],
  [/If you do, move as many Energy attached to this Pokémon as you like to the new Active Pokémon/g,'If you do, move any amount of Energy from this Pokémon to the new Active Pokémon'],[/choose a basic Energy attached to 1 of your opponent's Pokémon and attach it to another of your opponent's Pokémon of your choice/g,"move a basic Energy from 1 of your opponent's Pokémon to another of their Pokémon"],
  [/[Ss]earch your deck for a number of (\{\w\} Energy) cards up to the number of (\w+) in play «both» and attach them/g,'Search your deck for a $1 card for each $2 in play «both» and attach them'],[/[Dd]iscard any number of Energy attached to any of your Pokémon/g,'Discard any amount of Energy from your Pokémon'],[/[Ff]lip a number of coins equal to the number of Energy cards? discarded (?:in )?this way/g,'Flip a coin for each Energy card you discarded in this way'],[/cards? discarded (?:in )?this way/g,'card you discarded in this way'],
  [/If your opponent's Active Pokémon has any Energy attached to it, choose 1 and discard it/g,"Discard an Energy attached to your opponent's Active Pokémon"],[/Then,? discard an Energy/g,'Discard an Energy'],[/[Yy]ou may attach 2 Energy cards\./g,'you may attach another Energy card from your hand to this Pokémon.'],[/^Whenever you attach a Energy/,'Whenever you attach an Energy'],
  [/[Cc]hoose up to (\d+) basic (\{\w\} )?Energy cards from your hand and attach them to 1 of your Pokémon/g,'Attach up to $1 Basic $2Energy cards from your hand to 1 of your Pokémon'],[/[Aa]ll (?:basic )?Energy attached to this Pokémon (?:is|provide) (\{\w\}) Energy instead of (?:its|their) usual types?/g,'All Energy attached to this Pokémon are $1 Energy instead of their usual type'],[/ if you attach an Energy card to your Active Pokémon as part of your turn, you may attach an additional Energy card to that Pokémon at the same time/g,' you may attach an Energy card from your hand to your Active Pokémon'],
  [/[Ff]or each Plasma Energy attached to this Pokémon, discard the top card of your opponent's deck/g,"Discard the top card of your opponent's deck for each Plasma Energy attached to this Pokémon"],[/[Cc]hoose (\d+) Energy attached to this Pokémon and put them in the Lost Zone/g,'Put $1 Energy attached to this Pokémon in the Lost Zone'],[/[Dd]uring your turn, discard a basic Energy attached to 1 of your Pokémon\. Then, attach a basic Energy card from your discard pile to that Pokémon/g,'during your turn, you may discard a basic Energy from 1 of your Pokémon. If you do, attach a basic Energy card from your discard pile to that Pokémon'],
  // trocas
  [/[Cc]hoose 1 of your opponent's Benched Pokémon((?: with[^.]*?| that[^.]*?)?) and switch your opponent's Active Pokémon with it/g,"switch 1 of your opponent's Benched Pokémon$1 with their Active Pokémon"],[/[Ii]f your opponent has any Benched Pokémon, (?:they|your opponent) choose 1 of them and switch(?:es)? (?:it with your opponent's Active Pokémon|your opponent's Active Pokémon with it|it with their Active Pokémon)/g,'your opponent switches their Active Pokémon with 1 of their Benched Pokémon'],[/[Ii]f heads and if your opponent has any Benched Pokémon, they choose 1 of them and switch(?:es)? it with (?:your opponent's|their) Active Pokémon/g,'If heads, your opponent switches their Active Pokémon with 1 of their Benched Pokémon'],[/your opponent chooses 1 of their Benched Pokémon and switches it with your opponent's Active Pokémon/g,'your opponent switches their Active Pokémon with 1 of their Benched Pokémon'],
  [/, then, if you have any Benched Pokémon, you switch 1 of them with your Active Pokémon|; then, if you have any Benched Pokémon, you switch 1 of them with your Active Pokémon/g,'. Switch this Pokémon with 1 of your Benched Pokémon'],[/[Ii]f your opponent has any Benched Pokémon, switch 1 of/g,'switch 1 of'],[/If your opponent has no Benched Pokémon, ignore this effect\.|If you have no Benched Pokémon, ignore this effect\./g,''],[/[Yy]ou may choose 1 of (your opponent's Benched Pokémon(?: that[^.]*?)?) and switch it with your opponent's Active Pokémon/g,'you may switch 1 of $1 with their Active Pokémon'],[/Before (?:applying|using) this effect, you may/g,'You may'],
  [/, (?:your opponent switches)/g,', your opponent switches'],[/Either way, if you have any Benched Pokémon, switch this Pokémon with 1 (?:of them|cards you find there)/g,'Switch this Pokémon with 1 of your Benched Pokémon'],[/if this Pokémon is your Active Pokémon and if your opponent has any Benched Pokémon, your opponent switches/g,'if this Pokémon is in the Active Spot, your opponent switches'],
  // mão, baralho, descarte
  [/ and rearrange them as you like/g,' and put them back in any order'],[/Look at up to (\d+) cards from the top of your deck/g,'Look at the top $1 cards of your deck'],[/[Ee]ach player discards? the top (card|\d+ cards) (?:of|from) their deck/g,"Discard the top $1 of each player's deck"],[/[Pp]ut any number of|\bnothing here\b/g,w=>w],[/If you have (?:less|fewer) than (\d+) cards in your hand, draw cards until you have (\d+) cards in your hand/g,'Draw cards until you have $2 cards in your hand'],[/[Yy]ou may draw up to (\d+) cards, then your opponent may draw up to (\d+) cards/g,'Draw $1 cards. Your opponent draws $2 cards'],[/[Yy]our opponent may draw (\d+) cards\. Either way, you may draw (\d+) cards/g,'Draw $2 cards. Your opponent draws $1 cards'],
  [/If (?:they|your opponent) (?:have|has) any (Trainer|Supporter|Item) cards(?: there)?, shuffle (?:1|an?) (?:cards you find there|of them) into their deck/g,"Shuffle a $1 card you find there into your opponent's deck"],[/If your opponent has any [^.]*?Pokémon, or Evolution cards there, shuffle 1 cards you find there into their deck/g,"Shuffle a Pokémon you find there into your opponent's deck"],[/If you do\. Shuffle your deck\./g,'Shuffle your deck.'],[/If you search(?:ed)? your deck\. Shuffle your deck\./g,'Shuffle your deck.'],[/[Ss]earch your deck or (?:your )?discard pile for/g,'Search your deck for'],
  [/[Ss]earch your discard pile for (up to )?(\d+) in any combination of ([^.]+?)\. Shuffle them into your deck/g,'Shuffle $1$2 in any combination of $3 from your discard pile into your deck'],[/[Ss]earch your discard pile for (up to \d+|an?|\d+) ([^.]+?), put them into your hand/g,'put $1 $2 from your discard pile into your hand'],[/Then search for (up to \d+ [^.]+?) from your discard pile, put them into your hand\. You can't return [^.]+\./g,'If you do, put $1 from your discard pile into your hand.'],[/shuffle (up to )?(\d+) in any combination of ([^.]+?) from your discard pile back into your deck/gi,'Shuffle $1$2 in any combination of $3 from your discard pile into your deck'],
  [/[Cc]hoose (up to )?(\d+) cards from your hand and put them on the bottom of your deck in any order/g,'put $1$2 cards from your hand on the bottom of your deck in any order'],[/[Yy]our opponent reveals their hand and shuffles all (\w+) cards found there into their deck\. Then, draw a number of cards equal to the number of \w+ cards your opponent shuffled into their deck/g,"Your opponent reveals their hand. Shuffle all $1 cards you find there into your opponent's deck. Draw a card for each card you shuffled in this way"],
  [/[Dd]raw a card from the top and the bottom of your deck/g,'Draw a card. Draw a card'],[/[Cc]hoose a (Trainer|Supporter|Item) card from your discard pile, then shuffle it into your deck/g,'shuffle a $1 card from your discard pile into your deck'],[/[Ff]or each heads, (?:you may )?search your deck for (an? [^.]+?), put it into your hand/g,'Search your deck for $1 for each heads, put them into your hand'],
  [/^You and your opponent show each other your hands, then shuffle all the Trainer cards from your hands into your decks\./,'Lass.'],[/^Choose 1 card in your hand and shuffle the rest of your cards into your deck\. Then, draw (\d+) cards\./,'Shuffle all but 1 card from your hand into your deck. Draw $1 cards.'],[/Then, each player counts their Prize cards left and draws up to that many cards/g,'Each player draws a card for each of their remaining Prize cards'],[/^Each player shuffles all cards in their discard pile into their deck excluding ([^.]+)\./,'Each player shuffles their discard pile into their deck.'],
  [/([Ss]earch your deck for (?:up to \d+ |an? )[^.]*?, put (?:them|it) into your hand\. Shuffle your deck)\. Or, put ([^.]+)\./g,(_,a,b)=>'Choose 1: • '+a[0].toUpperCase()+a.slice(1)+'. • Put '+b+'.'],[/[Rr]eveal the top (\d+) cards of your deck\. Your opponent chooses (\d+) cards you find there\. Put those cards into your hand and put other \d+ cards on top of your deck\. Shuffle your deck/g,'Rival $1/$2'],[/[Rr]eveal cards from your deck until you reveal an? ([^.]+?),? and put it into your hand\. Shuffle the other revealed cards into your deck/g,'Reveal cards until you find a $1'],
  [/Look at the top (\d+) cards of your deck and attach as many (\{\w\} Energy) cards you find there as you like to this Pokémon\. Shuffle the other cards back into your deck/g,'Look at the top $1 cards of your deck and attach any number of $2 cards you find there to this Pokémon. Shuffle the other cards into your deck'],[/look at the top (\d+) cards of your deck, choose as many ((?:\{\w\} )?Energy) cards as you like, and attach them to ([^.]+)\. Discard the other cards/g,'look at the top $1 cards of your deck and attach any number of $2 cards you find there to $3. Discard the other cards'],
  [/look at the top (\d+) cards of your deck, choose 1 of them, and put it into your hand\. Discard the other (?:\d+ )?cards/g,'look at the top $1 cards of your deck and put 1 of them into your hand. Discard the other cards'],[/ in any way you like\b(?!, like)/g,' in any way you like'],[/([Ss])hoose|\bzzz\b/g,w=>w],[/[Ii]f heads, look at your opponent's hand and choose 1 card\. Your opponent discards the card you chose/g,"If heads, look at your opponent's hand and discard a card you find there"],
  // dano
  [/[Tt]his attack does (\d+) damage minus (\d+) (?:damage )?for each/g,'This attack does $2 less damage for each'],[/attacks used by each of your opponent's Active Pokémon cost (\{\w\}(?:\{\w\})*) more/g,"attacks used by your opponent's Active Pokémon cost $1 more"],[/if any of your Active Pokémon does damage to (?:any )?your opponent's Active Pokémon, (?:the|this) attack does (\d+) more damage/g,"attacks used by your Pokémon do $1 more damage to your opponent's Active Pokémon"],[/[Bb]efore doing damage, count the remaining HP of your opponent's Active Pokémon and this Pokémon\. If your opponent's Active Pokémon has fewer remaining HP than this Pokémon's/g,"If your opponent's Active Pokémon has less remaining HP than this Pokémon"],[/[Ii]f this Pokémon has (fewer|less|more) remaining HP than your opponent's Active Pokémon/g,(_,w)=>"If your opponent's Active Pokémon has "+(w==='more'?'less':'more')+' remaining HP than this Pokémon'],
  [/[Tt]his attack does (\d+) damage instead\.(?=$)/g,'this attack does $1 damage instead.'],[/for each Pokémon in play «both», excluding this Pokémon/g,'for each other Pokémon «both»'],[/ to each Benched Pokémon with at least 1 Energy attached to it «both»/g,' to each Benched Pokémon that has any Energy attached «both»'],[/[Cc]hoose (\d+) of your opponent's Benched Pokémon and this attack does (\d+) damage to each of them\. If your opponent has fewer than \d+ Benched Pokémon, do the damage to each of them/g,"This attack does $2 damage to $1 of your opponent's Benched Pokémon"],
  [/[Cc]hoose a number of your opponent's Pokémon up to the (?:amount|number) of Energy attached to this Pokémon\. This attack does (\d+) damage to each of them/g,"This attack does $1 damage to 1 of your opponent's Pokémon for each Energy attached to this Pokémon, all different"],[/[Ff]or each of your opponent's Benched Pokémon, flip a coin\. If heads, this attack does (\d+) damage to that Pokémon/g,"Flip a coin for each of your opponent's Benched Pokémon, damaging it $1 on heads"],[/([^.]+?)\. Then, this Pokémon/g,'$1. This Pokémon'],
  [/[Cc]ount the (?:number|amount) of Energy attached to that Pokémon\. Put that many damage counters on (?:the|that) Pokémon/g,'Put 1 damage counter on that Pokémon for each Energy attached to that Pokémon'],[/Put 1 damage counter on the Pokémon for each/g,'Put 1 damage counter on that Pokémon for each'],[/[Cc]ount the number of Pokémon you have in play with damage counters on them\. Flip a coin\. If heads, this attack does (\d+) more damage for each of those Pokémon/g,'Flip a coin. If heads, this attack does $1 more damage for each of your Pokémon that has any damage counters on it'],
  [/[Pp]ut a damage counter on/g,'put 1 damage counter on'],[/has any Resistance/g,'has Resistance'],[/that doesn't have a Retreat Cost/g,'that has no Retreat Cost'],[/are the same type as your opponent's Active Pokémon/g,"is the same type as your opponent's Active Pokémon"],[/[Rr]emove the Special Condition (\w+) from your opponent's Active Pokémon/g,"Your opponent's Active Pokémon recovers from being $1"],
  [/[Dd]iscard as many of your Benched Pokémon as you like/g,'Discard any number of your Benched Pokémon and all attached cards'],[/([Ii])f heads, this attack does (\d+) more damage; if tails, (?:this|the) attack does \d+ damage(?: and (this Pokémon does \d+ damage to itself))?/g,(_,a,n,w)=>a+'f heads, this attack does '+n+' more damage.'+(w?' If tails, '+w.replace(' does ',' also does ')+'.':'')],
  // habilidades
  [/[Oo]nce during your turn, [Ww]hen you (play this Pokémon from your hand to evolve (?:your Active Pokémon|1 of your Pokémon)(?: during your turn)?), you may use this power\. /g,'When you $1, you may '],[/^(When you play this Pokémon[^.]*?, you may )Your/,'$1make your'],[/you may make your opponent's Active Pokémon is now ([^.]+)/g,"you may make your opponent's Active Pokémon $1"],
  [/[Oo]nce during your turn, when you put (?:[A-Z][^,.]*?) from your hand onto your Active (?:this Pokémon|[A-Z][^,.]*?), you may/g,'When you play this Pokémon from your hand to evolve your Active Pokémon, you may'],[/When this Pokémon is (put into play)/g,'When this Pokémon is $1'],[/^You may use this power once during each of your turns\. /,'Once during your turn, you may use this Ability. '],[/^Once during your turn, you may use this power\. /,'Once during your turn, you may use this Ability. '],
  [/[Aa]fter your opponent plays a Supporter card from their hand,/g,'Whenever your opponent plays a Supporter card from their hand,'],[/[Aa]s long as this Pokémon is (?:on your Bench|Benched), pay 1 \{C\} less to retreat your Active Pokémon/g,"As long as this Pokémon is on your Bench, your Active Pokémon's Retreat Cost is {C} less"],[/(from|to) 1 of your opponent's Pokémon to another of your opponent's Pokémon/g,"$1 1 of your opponent's Pokémon to another of their Pokémon"],[/from (?:either player's Pokémon|1 Pokémon «either») to another(?: Pokémon)?(?: «either»)?/g,'from any Pokémon to any other Pokémon'],[/if your opponent has 3 or fewer Prizes/g,'if your opponent has 3 or fewer Prize cards remaining'],
  [/[Nn]o Trainer cards can be played/g,"Each player can't play any Trainer cards from their hand"],[/attacks by each player's Active Pokémon do (\d+) more damage to any Active Pokémon/g,'attacks used by each Pokémon «both» do $1 more damage to the Active Pokémon'],[/, neither player can play Basic Pokémon or Evolution cards from their hand to evolve Benched Pokémon/g,", Benched Pokémon «both» can't evolve"],[/each player must pay an additional Colorless to retreat their Active Pokémon/g,"each Active Pokémon's Retreat Cost «both» is {C} more"],[/As long as this Pokémon is in play, (each Active Pokémon's)/g,'$1'],[/[A-Z][\w ]+ can't make a player pay more than an additional Colorless to retreat a Pokémon, even if there is more than 1 \w+ in play\./g,''],
  [/[Tt]his Pokémon can use the attacks of all Pokémon in play as its own/g,'This Pokémon can use the attacks of any Pokémon «both»'],[/ has fewer damage counters than that, remove all of them/g,' has fewer damage counters than that, remove all of them'],[/ ?Either way, if this Pokémon has fewer damage counters than that, remove all of them\./g,''],
  // Treinadores
  [/^Attach this card to 1 of your (.*?)Pokémon(.*?) in play\. That Pokémon may use this card's attack instead of its own\.$/,(_,a,b)=>(a||b?'This card can only be attached to '+(/^[AEIOU]/.test(a)?'an ':'a ')+a+'Pokémon'+b+'. ':'')+'The Pokémon this card is attached to can use the attack on this card.'],
  [/^Your Active Pokémon is no longer Asleep, Confused, Paralyzed, or Poisoned\./,'Your Active Pokémon recovers from all Special Conditions.'],[/^Discard 1 Energy attached to 1 of your Pokémon in order to choose 1 of your opponent's Pokémon and up to 2 Energy attached to it\. Discard those Energy cards\./,"Discard an Energy from 1 of your Pokémon. If you do, discard up to 2 Energy from 1 of your opponent's Pokémon."],[/^Attach this card to your Active Pokémon\. At the end of your turn, discard this card\. If this Pokémon's attack does damage to your opponent's Active Pokémon, the attack does (\d+) more damage to your opponent's Active Pokémon\./,"During this turn, attacks used by your Active Pokémon do $1 more damage to your opponent's Active Pokémon."],
  [/^Attach this card to 1 of your Pokémon\. At the end of your opponent's next turn, discard this card\. That Pokémon takes (\d+) less damage from attacks\./,"Choose 1 of your Pokémon. Until the end of your opponent's next turn, that Pokémon takes $1 less damage from attacks."],[/^Put a Stage 2 Evolution card from your hand on the matching Basic Pokémon\. You can only play this card when you would be allowed to evolve that Pokémon anyway\./,'Choose only Pokémon that were already in play. Evolve 1 of your Basic Pokémon into a Stage 2 card from your hand.'],[/Remove (\d+) damage counters times the number of heads from that Pokémon/g,(_,n)=>'Heal '+n*10+' damage from that Pokémon for each heads'],
  [/^(Discard 2 cards from your hand\. )If this turn's attack does damage to your opponent's Active Pokémon, and if the attacking Pokémon has (?:"?)(\w+)(?:"?) in its name, the attack does (\d+) more damage to your opponent's Active Pokémon\./,'$1During this turn, attacks used by your Pokémon that have "$2" in their name do $3 more damage to your opponent\'s Active Pokémon.'],[/^Take all Energy attached to 1 of your Pokémon that has "Sabrina" in its name and attach them to another 1 of your Pokémon that has "Sabrina" in its name\./,'Move all Energy from 1 of your Pokémon that has "Sabrina" in its name to another of your Pokémon that has "Sabrina" in its name.'],
  [/^Search your deck for 1 Basic Pokémon-EX or (\d+) Basic Pokémon excluding Pokémon-EX and put them onto your Bench\. Shuffle your deck\./,'Choose 1: • Search your deck for a Basic Pokémon-EX and put it onto your Bench. Shuffle your deck. • Search your deck for up to $1 Basic Pokémon excluding Pokémon-EX and put them onto your Bench. Shuffle your deck.'],[/that player may discard a (\{\w\}) or (\{\w\}) Energy card from their hand\. If that player does so, they draw 2 cards/g,'that player may discard a $1 or $2 Energy card from their hand. If they do, that player draws 2 cards'],
  [/When the Pokémon this card is attached to retreats, discard this card instead of discarding Energy cards/g,'The Pokémon this card is attached to has no Retreat Cost'],[/Discard this card at the end of the turn in which this Pokémon attacks\./g,'If the Pokémon this card is attached to attacks, discard this card at the end of the turn.'],[/[Ii]f that Pokémon attacks, discard this card at the end of the turn/g,'If the Pokémon this card is attached to attacks, discard this card at the end of the turn'],[/If the Pokémon this card is attached to is Pokémon-ex or has Dark or an owner in its name, discard this card\./g,''],[/^Attach this card to 1 of your Pokémon excluding Pokémon-ex and Owned or Dark Pokémon that doesn't already have a Pokémon Tool attached to it\. /,"This card can only be attached to a Pokémon excluding Pokémon-ex and Owned or Dark Pokémon. "],[/this Pokémon\."$/g,'this Pokémon.'],[/ is both (\{\w\} and \{\w\}) type\."/g,' is both $1 type.']
);
VINT.push(
  [/ ((?:\{\w\} )?)Energy attached to this Pokémon but not used to pay for this attack's Energy cost/g,' extra $1Energy attached to this Pokémon'],[/^To attach a (\{\w\}) Energy card from your hand to this Pokémon, you must discard an Energy attached to this Pokémon/,'Pure Body $1'],
  [/This card can only be attached to an? (.+? Pokémon)((?: excluding [^.]+)?)\. The Pokémon this card is attached to can use/g,(_,a,b)=>'The '+a+b+' this card is attached to can use'],
  [/Unless this attack Knocks Out your opponent's Active Pokémon, /g,"If your opponent's Active Pokémon isn't Knocked Out by this attack, "],[/isn't Knocked Out by damage from this attack/g,"isn't Knocked Out by this attack"],
  [/(Choose 1 of your opponent's Active Pokémon's attacks)\. [\w' -]+ copies that attack\. This attack does nothing if this Pokémon doesn't have the Energy necessary to use that attack\.(?: This Pokémon performs that attack\.)?/g,'$1 that this Pokémon can pay for and use it as this attack.'],[/(choose 1 of your opponent's Active Pokémon's attacks)\. [\w' -]+ copies that attack except for its Energy cost\.(?: This Pokémon performs that attack\.)?/gi,'$1 and use it as this attack.'],
  [/If this Pokémon has (\d+) or more Basic Energy cards of different types attached to it/g,'If this Pokémon has $1 or more different types of basic Energy attached to it'],[/When this Pokémon is Knocked Out by damage from an attack, flip a coin\. If heads, this power does (\d+)0 damage for each ([^.]+?) to the Pokémon that Knocked Out this Pokémon/g,"If this Pokémon is Knocked Out by damage from an attack from your opponent's Pokémon, flip a coin. If heads, put $1 damage counters on the Attacking Pokémon for each $2"],
  [/If you do, discard that many cards from the top of your opponent's deck/g,"Discard the top card of your opponent's deck for each Energy card you discarded in this way"],[/Ignore all Pokémon Powers other than Toxic Gases\./g,'Each Pokémon «both» has no Abilities, except for Toxic Gas.'],
  [/[Ww]henever an? (\{\w\}) Pokémon damages 1 of your Pokémon, reduce that damage by (\d+)/g,"Your Pokémon take $2 less damage from attacks from your opponent's $1 Pokémon"],[/(switch it with this Pokémon\.) Shuffle this Pokémon back into your deck\./g,'$1 Shuffle your deck.'],[/(Sunny|Rain|Snow-cloud) this Pokémon/g,'$1 Castform'],
  [/for each Pokémon you have in play that has δ on its card/g,'for each of your Pokémon that has δ on its card'],[/, choose 1 of your Benched Pokémon and flip a coin\. If heads, count the number of Energy attached to this Pokémon and then remove that many damage counters from the chosen Benched Pokémon/g,', you may flip a coin. If heads, heal 10 damage from 1 of your Benched Pokémon for each Energy attached to this Pokémon'],
  [/you may choose 1 of your opponent's Pokémon\. (?:If you do, this Pokémon|This power) does (\d+) damage (?:to|do) that Pokémon/g,"you may do $1 damage to 1 of your opponent's Pokémon"],[/ ?Damage is calculated using your opponent's Active Pokémon's Retreat Cost after applying effects to the Retreat Cost\./g,''],
  [/Choose (?:an Evolved Pokémon|1 of either player's Evolved Pokémon)[.,] (?:Return|remove) the highest Stage Evolution card (?:on|from) that Pokémon(?: to its player's hand|, and put it into that player's hand)/gi,"devolve any Pokémon into its player's hand"],[/If your opponent's Active Pokémon has any basic Energy attached to it, choose 1 of them\. If your opponent has any Benched Pokémon, choose 1 of them and attach that Energy card to it/g,"Move a basic Energy from your opponent's Active Pokémon to 1 of their Benched Pokémon"],
  [/, when your opponent puts a Basic Pokémon from their hand onto their Bench/g,', whenever your opponent plays a Basic Pokémon from their hand onto their Bench'],[/If heads, this attack does (\d+) more damage to your opponent's Active Pokémon and discard all (\{\w\} )Energy attached to this Pokémon\. If tails, this attack does \d+ damage/g,'If heads, this attack does $1 more damage. If heads, discard all $2Energy from this Pokémon'],
  [/If you can't discard \d+ Energy cards from your hand, this attack/g,"If you can't, this attack"],[/[Ii]f here are no damage counters on your opponent's Active Pokémon/g,"If your opponent's Active Pokémon has no damage counters on it"],[/this attack's base damage is (\d+) instead of (\d+)/g,(_,a,b)=>'this attack does '+(b-a)+' less damage'],
  [/^(Once during your turn, if this Pokémon is in the Active Spot, )your opponent switches their Active Pokémon/,'$1you may have your opponent switch their Active Pokémon'],[/more damage times the number of ([^.]+?) minus the number of ([^.]+)/g,'more damage for each $1 minus $2'],[/up to (\d+) different types of Basic Pokémon/g,'up to $1 Basic Pokémon of different types'],
  [/ as long as you don't Knock Out this Pokémon/g,' without Knocking it Out'],[/This Pokémon does (\d+) damage for each tails to itself/g,'This Pokémon also does $1 damage to itself for each tails'],[/If an attack damages this Pokémon during your opponent's next turn, flip a coin\. If heads, this Pokémon attacks your opponent's Active Pokémon for an equal amount of damage/g,"During your opponent's next turn, if this Pokémon is damaged by an attack, flip a coin. If heads, put damage counters on the Attacking Pokémon equal to the damage done to this Pokémon"],
  [/, your opponent can't attach any Special Energy cards excluding (\{\w\}) and (\{\w\}) Energy cards from their hand to their Active Pokémon/g,', Cursed Glare $1$2'],[/^During this turn, instead of attaching your free Energy card, you may instead attach (\d+) (\{\w\}) Energy cards to 1 of your Pokémon that has "(\w+)" in its name\./,'Blaine $1 $2 $3.'],[/^You can play this card only if you have at least 1 Basic Pokémon card in your hand\. Put a Basic Pokémon card from your hand into play as your Active Pokémon\. Put your old Active Pokémon onto your Bench\./,'Lt. Surge.'],
  [/^Look at your opponent's hand and choose a number of Pokémon you find there up to the number of (\{\w\}) Energy attached to this Pokémon\. Put the Pokémon you chose in the Lost Zone\./,'Hurl $1.'],[/^You may discard a Fire or Fighting basic Energy attached to this Pokémon\. If you discard .+$/,'Crushing Lava.'],[/^You may discard all (\{\w\}) Energy attached to this Pokémon when you use this attack\. If you do, put damage counters equal to .+$/,'Electric Blast $1.'],
  [/, the player controlling the Active Pokémon with the fewest number of Energy attached to it switches .+$/,', Bounce Off.'],[/ ?You can't use more than 1 [\w' -]+ Poké-Body between turns\./g,''],[/If your opponent has any Benched Pokémon, choose up to (\d+) (?:of them|cards you find there)\. This attack does (\d+) damage to each of them/g,"This attack does $2 damage to up to $1 of your opponent's Benched Pokémon"],
  [/you may search your deck for a card that evolves from your Active Pokémon and attach it to your Active Pokémon\. Shuffle your deck/g,'you may evolve your Active Pokémon from your deck'],[/If heads, choose 2 of your opponent's Pokémon that have Energy attached to them\. Choose 1 of the Energy attached to each of those Pokémon and switch them between the Pokémon/g,"If heads, trade an Energy between 2 of your opponent's Pokémon"],
  [/As long as there is an? (\{\w\}) Energy attached to this Pokémon, you must pay an additional (?:Colorless|\{C\}){2} to retreat it/g,"As long as this Pokémon has any $1 Energy attached to it, this Pokémon's Retreat Cost is {C}{C} more"],[/^If it's not your birthday, .+$/,''],[/Search your discard pile for up to (\d+) in any combination of ([^.]+)\. Shuffle them into your deck/g,'Shuffle up to $1 in any combination of $2 from your discard pile into your deck'],
  [/If heads, take all Energy attached to your Active Pokémon, and attach them to this Pokémon\. Then switch/g,'If heads, move all Energy from your Active Pokémon to this Pokémon. Switch'],[/Move (\d+) (\{\w\}) Energy attached to this Pokémon to 1 or 2 of your Benched Pokémon/g,'Move $1 $2 Energy from this Pokémon to your Benched Pokémon in any way you like'],
  [/^You may do (\d+) more damage and leave your opponent's Active Pokémon Paralyzed\. If you do, this Pokémon does (\d+) damage to itself\./,"You may do $1 more damage. If you do, your opponent's Active Pokémon is now Paralyzed, and this Pokémon also does $2 damage to itself."],[/^You may do (\d+) damage instead of (\d+) to your opponent's Active Pokémon\. If you do, during your opponent's next turn, this Pokémon takes (\d+) less damage from attacks\./,(_,a,b,c)=>'Megaton '+(b-a)+' '+c+'.'],
  [/you may count the total number of Energy attached to all of your Pokémon and all of your opponent's Pokémon\. If your opponent has more total Energy cards attached, you may search/g,'if your opponent has more Energy in play than you, you may search'],[/^(Once during your turn), you may (if [^,]+?), you may/,'$1, $2, you may'],[/for each Trainer card your opponent has in play/g,"for each Trainer card in play on your opponent's side"],
  [/If heads and your opponent switches/g,'If heads, your opponent switches'],[/Benched Pokémon «both» can't use Poké-Powers/g,'Benched Pokémon «both» have no Abilities'],[/1 of your opponent's Benched Pokémon with no damage counters on it with their/g,"1 of your opponent's Benched Pokémon that has no damage counters on it with their"],[/Choose a number of your opponent's Stage 1 or Stage 2 Evolved Pokémon up to the amount of Energy attached to this Pokémon\. Remove the highest Stage Evolution card from each of those Pokémon and put those cards back into your opponent's hand/g,'Time Hollow'],
  [/Choose (\d+) of your Pokémon\. For each of those Pokémon, search your deck for a different type of basic Energy card and attach it to that Pokémon\./g,'Colorful Spores $1.'],[/^You may choose as many of your face-down Prize cards as you like and put them face up\. If you do, this attack does (\d+) more damage for each Prize card you chose\./,'Psychic Cut $1.'],[/^If your opponent's Active Pokémon attacked last turn, and this Pokémon was in play during that attack, this Pokémon copies that attack .+$/,'Sketch.'],
  [/if there are more than 3 Poliwags, Poliwhirls, Poliwraths, and\/or Politoeds in play, that attack does (\d+) more damage/g,'Frog Song $1'],[/^This attack does (\d+) damage for each Koffings, .+$/,'Mass Explosion $1.'],[/[Ww]henever you attach an? ([\w, ]+?) basic Energy card from your hand to this Pokémon, this Pokémon's type becomes the same as that (?:type of Energy|Energy card type) until the end of the turn/g,'Crystal Type $1'],
  [/As long as this Pokémon is in the Active Spot, whenever your opponent's Active Pokémon retreats, discard all Energy attached to your opponent's Active Pokémon when it goes to the Bench/g,'Suction Cups'],[/^(?:This attack does \d+ damage for each heads\. )?If 2 of them are heads, /,'If both of them are heads, ']
);
// Quarta leva: Energias especiais, Ferramentas e Estádios antigos, reescritos nas frases que o leitor já conhece.
VINT.push(
  // Energias
  [/\b(?:Doesn't count as a basic Energy card\.)/g,''],[/\bColorless energy\./g,'{C} Energy.'],[/\bColorless Colorless Energy$/,'{C}{C} Energy.'],[/^Provides (\{C\}\{C\}) energy\. ?$/i,'This card provides $1 Energy.'],[/(provides \{C\}\{C\} Energy)$/,'$1.'],
  [/The Pokémon (?:that )?(?:this card|\{\w\} Energy) attached to takes/g,'The Pokémon this card is attached to takes'],[/\b(?:that )?\{([MD])\} Energy is attached to\b/g,'this card is attached to'],[/(^|\. )\{([MD])\} Energy provides/g,'$1This card provides'],
  [/Evolved Pokémon that isn't a Pokémon-ex\./g,'Evolved Pokémon excluding Pokémon-ex.'],[/Your opponent's Pokémon by the Pokémon th(?:is card|is Pokémon) is attached to takes (\d+) less damage from attacks\./g,'Attacks used by the Pokémon this card is attached to do $1 less damage.'],[/ When the Pokémon this (?:card|Pokémon) is attached to is no longer an Evolved Pokémon, discard [^.]+\./g,''],
  [/(When you attach this card from your hand to 1 of your Pokémon)(, heal 10 damage from that Pokémon, and it recovers from all Special Conditions\.) If this (?:card|Pokémon) is attached to Pokémon-ex, this (?:card|Pokémon) has no effect other than providing Energy\./gi,(_,a,b)=>a+' excluding Pokémon-ex'+b.replace('Heal','heal')],
  [/If (?:the Pokémon this card is attached to|this Pokémon) isn't Metal, whenever it damages a Pokémon(?: by an attack)?, reduce that damage by 10\./g,"If this Pokémon isn't a {M} Pokémon, attacks used by this Pokémon do 10 less damage."],
  [/If the Pokémon this card is attached to attack, the attack does (\d+) more damage to the Active Pokémon\./g,"Attacks used by the Pokémon this card is attached to do $1 more damage to your opponent's Active Pokémon."],
  [/If the Pokémon this card is attached to (?:damages your opponent's Active Pokémon|does damage with an attack), the attack does (\d+) more damage(?: to your opponent's Active Pokémon)?\./g,"Attacks used by the Pokémon this card is attached to do $1 more damage to your opponent's Active Pokémon."],
  [/At the end of every turn, put 1 damage counter on the Pokémon this card is attached to, unless it's Darkness or has Dark in its name\./g,'At the end of each turn, if this Pokémon is neither {D} nor Dark, put 1 damage counter on this Pokémon.'],
  [/^((?:If you play this card|When you attach this card|The Pokémon this card is attached to|Attacks used by the Pokémon).+?) (This card provides (?:\{\w\})+ Energy\.)$/,'$2 $1'],
  [/put (\d+) damage counters on the Attacking Pokémon-EX/g,'put $1 damage counters on the Attacking Pokémon'],
  [/damage done by that Pokémon's attack isn't affected by Resistance/g,"damage from this Pokémon's attacks isn't affected by Resistance"],[/damage done by your opponent's Pokémon-ex is reduced by (\d+)/g,"this Pokémon takes $1 less damage from attacks from your opponent's Pokémon-ex"],[/prevent all effects, excluding damage, done to that Pokémon by your opponent's Pokémon/g,"prevent all effects of attacks from your opponent's Pokémon done to this Pokémon"],[/If this Pokémon is attached to Pokémon-ex|if this Pokémon is attached to Pokémon-ex/g,w=>w.replace('this Pokémon','this card')],
  [/If the Pokémon this card is attached to has any other Special Energy attached, this card provides \{C\} Energy instead\./g,'This card provides {C} Energy when attached to a Pokémon that already has Special Energy attached to it.'],[/Multi energy provides \{C\}/gi,'This card provides {C}'],
  [/put that Pokémon(?: back)? into your hand(?=\.)/g,'put it into your hand instead of the discard pile'],
  [/discarded by an attack of the/g,'discarded by an effect of an attack used by the'],
  [/ You can attach this card to your Pokémon that has basic Energy attached to it\./g,''],[/When you play this card from your hand and attach it to 1 of your Pokémon, return a basic Energy attached to that Pokémon to your hand\./g,'When you attach this card from your hand to 1 of your Pokémon, put a basic Energy attached to that Pokémon into your hand.'],
  [/When you play this card from your hand and attach it to your Active Pokémon, /g,'When you attach this card from your hand to your Active Pokémon, '],[/When you play this card from your hand and attach it to 1 of your Evolved Pokémon, you may Heal 20 damage from that Pokémon and discard the top card from it\./gi,'When you attach this card from your hand to 1 of your Evolved Pokémon, retro devolve.'],
  [/^(?:Crystal Energy|This card) provides 1 Energy of all types of basic Energy attached to .+$/,'This card provides the types of the basic Energy.'],
  [/Whenever the (\{\w\} Pokémon) this card is attached to is in the Active Spot and is damaged/g,'If the $1 this card is attached to is in the Active Spot and is damaged'],
  // Ferramentas: a frase "Ligue a 1 dos seus X" vira o dono da carta.
  [/^Attach a Pokémon Tool to 1 of your Pokémon that doesn't already have a Pokémon Tool attached to it\. (?=Your turn does not end)/,''],
  [/^Attach .+? to 1 of your (.+?) that (?:doesn't|does not) (?:already )?have a Pokémon Tool (?:card )?attached to it\. (.+)$/,(_,w,s)=>{
    s=s.replace(/If that Pokémon is Knocked Out, discard this card\. /g,'').replace(/(?:If|When) the Pokémon this (?:Pokémon|card) is attached to is (?:no longer )?(?:a |an )?(?:Pokémon|Basic)[^.]*?, discard [^.]+\. /g,'').replace(/\b(?:As|as) long as (?:this (?:Pokémon|card)|[A-Z]\w+ Berry) is attached to a Pokémon, (that Pokémon|the attack cost of that Pokémon's attacks)/g,(a,b)=>/cost/.test(b)?"the cost of the Pokémon this card is attached to's attacks":'The Pokémon this card is attached to')
      .replace(/\b([Tt])he Pokémon (?:that )?(?:this Pokémon|this card|[A-Z][\w ]*?) is attached to\b/g,'$1he Pokémon this card is attached to').replace(/\bThen,? discard (?!this card)[^.]+\./g,'Then discard this card.').replace(/\bdiscard (?:Focus Band|Balloon Berry|Strength Charm|Star Piece|Solid Rage|Counterattack Claws|Gold Berry|Miracle Berry|Berry|EXP\. ?ALL)(?=[.,]|$)/g,'discard this card').replace(/^t/,'T');
    return w==='Pokémon'?s:s.replace(/\b([Tt])he Pokémon this card is attached to\b/g,(_,t)=>t+'he '+w+' this card is attached to');}],
  [/^When the Pokémon this card is attached to is no longer a Pokémon SP, discard this card\. As long as this card is attached to a Pokémon, the attack cost of that Pokémon's attacks is \{C\} less\./,'Attacks used by the Pokémon SP this card is attached to cost {C} less.'],[/Between turns, if the Pokémon this card is attached to has at least (\d) damage counters on it, heal (\d+) damage from it\. Then,? discard this card\./,'During Pokémon Checkup, if the Pokémon this card is attached to has $1 or more damage counters on it, heal $2 damage from that Pokémon and discard this card.'],
  [/^Attach this card to 1 of your (.+?)(?: in play)?\. That Pokémon may use this card's attack instead of its own\. (?:At the end of your turn, discard [^.]+\.|When the Pokémon this card is attached to is no longer Pokémon SP, discard this card\.)$/,(all,w)=>'The '+w.replace(/^Pokémon that has "(.+?)" in its name$/,'$1 Pokémon')+' this card is attached to can use the attack on this card.'+(/end of your turn/.test(all)?' If this card is attached to 1 of your Pokémon, discard it at the end of your turn.':'')],
  [/this card is attached to can also use the attack on this card/g,'this card is attached to can use the attack on this card'],
  [/^As long as this (?:Pokémon|card) is attached to an Active Pokémon, each player's Pokémon «both» can't use Abilities\./,'As long as this Pokémon is in the Active Spot, each Pokémon «both» has no Abilities.'],
  [/Whenever an attack from the Pokémon this card is attached to does damage(?: to the Active Pokémon)?, the attack does (\d+) more damage\. At the end of (?:the|your) turn in which this happens, discard this card\./g,"The attacks of the Pokémon this card is attached to do $1 more damage to your opponent's Active Pokémon. If the Pokémon this card is attached to attacks, discard this card at the end of the turn."],
  [/Between turns, if the (.*?Pokémon.*?) this card is attached to is affected by any Special Conditions, remove all of them\. Then,? discard this card\./g,'During Pokémon Checkup, if the $1 this card is attached to is affected by a Special Condition, it recovers from all Special Conditions, and discard this card.'],
  [/^Between turns, if the Pokémon this card is attached to is Asleep, Confused, Paralyzed, or Poisoned, .+$/,'During Pokémon Checkup, if the Pokémon this card is attached to is affected by a Special Condition, it recovers from all Special Conditions, and discard this card.'],
  [/^Between turns, if there are at least (\d) damage counters on the Pokémon this card is attached to, .+$/,(_,n)=>'During Pokémon Checkup, if the Pokémon this card is attached to has '+n+' or more damage counters on it, heal '+n+'0 damage from that Pokémon and discard this card.'],
  [/^Between turns, if the (.+?) this card is attached to has at least (\d) damage counters on it, heal (\d+) damage from it\. Then,? discard this card\.$/,'During Pokémon Checkup, if the $1 this card is attached to has $2 or more damage counters on it, heal $3 damage from that Pokémon and discard this card.'],
  [/^(Prevent all damage from and effects of attacks from your opponent's Pokémon-ex done to the .+? this card is attached to\.) Discard this card at the end of your opponent's next turn\./,"$1 If this card is attached to 1 of your Pokémon, discard it at the end of your opponent's turn."],
  [/(The .+? this card is attached to) gets \+(\d+) HP and can't use Abilities\./,'$1 gets +$2 HP. $1 has no Abilities.'],
  [/When (?:this Pokémon|the Pokémon this card is attached to) retreats, discard this card\./,'When this Pokémon retreats, the card stays behind.'],
  [/If the (.+? this card is attached to) would be Knocked Out by your opponent's attack, flip a coin\. If heads, that Pokémon is not Knocked Out and its remaining HP becomes? 10 instead\. If heads, discard this card\./,'The $1 is saved by a coin and the band.'],
  [/^If you have more Prize cards left than your opponent, the (.+?) this card is attached to does (\d+) more damage to (?:the|your opponent's) Active Pokémon\./,"If you have more Prize cards remaining than your opponent, attacks used by the $1 this card is attached to do $2 more damage to your opponent's Active Pokémon."],
  [/^During your opponent's turn, if your Active Pokémon (?:is|would be) Knocked Out by your opponent's attack, you may take 1 (?:of the )?basic Energy attached to .+? and attach it to the Pokémon with EXP\. ?ALL attached to it\. If you do, discard (?:EXP\. ?ALL|this card)\./,'Exp All.'],
  [/^During your opponent's turn, if the Pokémon this card is attached to is your Active Pokémon and your opponent's attack damages it, flip a coin\. If heads, put (\d) damage counters on your opponent's Active Pokémon\. If heads, discard this card\./,"If the Pokémon this card is attached to is in the Active Spot and is damaged by an attack from your opponent's Pokémon, flip a coin. If heads, put $1 damage counters on the Attacking Pokémon. If heads, discard this card."],
  [/^Damage from attacks from the Pokémon this card is attached to is affected by Weakness and Resistance for your opponent's Benched Pokémon\./,'Attacks used by this Pokémon also apply Weakness and Resistance for Benched Pokémon.'],
  [/^Prevent all damage done to the Pokémon this card is attached to by attacks it uses\./,'Prevent all damage this Pokémon does to itself.'],
  [/^the cost of the (.+?) this card is attached to's attacks is \{C\} less\./i,'Attacks used by the $1 this card is attached to cost {C} less.'],
  [/^At the end of any turn, if the Pokémon this card is attached to has 20 HP or less, /,'At the end of each turn, if the Pokémon this card is attached to has 20 HP or less remaining, '],
  [/can use any attack from its Basic Pokémon card or any Evolution card from which the Pokémon evolved\. Discard this card at the end of any turn the Pokémon attacks\./,'can use any attack from its previous Evolutions. If the Pokémon this card is attached to attacks, discard this card at the end of the turn.'],
  [/ has no Weakness\. If that Pokémon is damaged by an attack from your opponent's Pokémon, discard this card at the end of the turn\./," has no Weakness. If this Pokémon is damaged by an attack from your opponent's Pokémon, discard this card."],
  [/^If this card is attached to Victini-EX, Victini-EX can use its attacks regardless of the amount or type of Energy attached to it\./,'Ignore all Energy in the cost of attacks used by the Victini-EX this card is attached to.'],
  [/^If the Pokémon this card is attached to is Knocked Out by damage from your opponent's Active Pokémon's attack during your opponent's turn, you may return up to 2 basic Energy attached to that Pokémon to your hand\./,"If the Pokémon this card is attached to is Knocked Out by damage from an attack from your opponent's Pokémon, put up to 2 basic Energy attached to that Pokémon into your hand."],
  [/^Between turns, if the Pokémon this card is attached to is Benched and has 2 or more damage counters on it, .+$/,'Star Piece.'],
  [/^If this card is attached to Black Kyurem-EX, its maximum HP is 300\./,'The Black Kyurem-EX this card is attached to gets +120 HP.'],
  [/^If the Retreat Cost of the Pokémon this card is attached to is 3 or more, that Pokémon gets \+20 HP and can't be Confused\./,'Heavy Boots.'],
  [/^At the end of your opponent's turn, heal (\d+) damage from the Basic Pokémon this card is attached to\./,"At the end of your opponent's turn, heal $1 from this Basic Pokémon."],
  [/^The Pokémon this card is attached to is a Team Plasma Pokémon\./,'This Pokémon wears the Plasma badge.'],
  [/^If the (.+?) this card is attached to has full HP and would be Knocked Out by damage from an attack from your opponent's Pokémon, that Pokémon is not Knocked Out and its remaining HP becomes 10 instead\. Then, discard this card\./,'The $1 this card is attached to is saved by the sash.'],
  // Estádios
  [/^(?:This card stays in play (?:when you play it|after being played)\. )(?:Discard this card if another Stadium card comes into play\. )?(?:If another card with the same name is in play, you can't play this card\. )?/,''],[/ This card stays in play when you play it\. Discard this card if another Stadium card comes into play\. If another card with the same name is in play, you can't play this card\./,''],
  [/^Once during (?:each player's turn, when that player|each of their turns, whenever a player) attaches an Energy card from their hand to 1 of their Benched Pokémon, they removes 1 damage counter,? from that Pokémon\./,'Whenever any player attaches an Energy card from their hand to 1 of their Benched Pokémon, heal 10 damage from that Pokémon.'],
  [/^If the effect of a Pokémon Power, attack, Energy card, or Trainer card would put a card in a discard pile into its owner's hand, that card stays in that discard pile instead\./,"Cards in discard piles can't be put into hands."],
  [/^(Once during each player's turn), they may flip a coin\. If heads, that player removes 2 damage counters from their Active Pokémon\./,'$1, that player may flip a coin. If heads, heal 20 damage from their Active Pokémon.'],
  [/^Between turns, each player puts 1 damage counter on their Pokémon that has a Poké-Power\./,'During Pokémon Checkup, put 1 damage counter on each Pokémon «both» that has any Poké-Powers.'],
  [/^Between turns, put 4 damage counters instead of 2 on each Burned Pokémon\. The Special Condition Burned can't be removed by .+$/,'Burns deal 40 damage.'],
  [/^(Once during each player's turn, if )the player has no Special Energy cards in their discard pile, that player searches .+$/,'$1they have no Special Energy in their discard pile, that player may put a basic Energy card from their discard pile into their hand.'],
  [/ Treat the new Benched Pokémon as Basic Pokémon\.$/,''],[/may put an Omanyte, .+? onto their Bench from their hand\./,'may put a cave Pokémon from their hand onto their Bench.'],
  [/^Each Pokémon that does not have Team Aqua in its name pays \{C\} more to retreat\./,"The Retreat Cost of each Pokémon «both» excluding Team Aqua Pokémon is {C} more."],
  [/^Once during each player's turn, if that player's opponent has 6 or more Pokémon in the Lost Zone, the player may choose to win the game\./,"Once during each player's turn, if their opponent has 6 or more Pokémon in the Lost Zone, that player may win the game."],
  [/^Whenever any player plays a Basic Pokémon that doesn't have Team Magma in its name from their hand, that player puts 1 damage counter on that Pokémon\./,'Whenever any player puts a Basic Pokémon excluding Team Magma Pokémon onto their Bench, put 1 damage counter on that Pokémon.'],
  [/^Each Pokémon LEGEND in play «both» gets/,'Each Pokémon LEGEND «both» gets'],
  [/^Between turns, each player puts 1 damage counter on their Pokémon-ex with maximum HP of at least 100\./,'During Pokémon Checkup, put 1 damage counter on each big Pokémon-ex «both».'],
  [/^Whenever any player attaches an Energy card from their hand to (\{\w\}) Pokémon, (\{\w\}) Pokémon, or (\{\w\}) Pokémon, remove any Special Conditions from that Pokémon\./,'Whenever any player attaches an Energy card from their hand to 1 of their $1, $2, or $3 Pokémon, that Pokémon recovers from all Special Conditions.'],
  [/^Each player's Active Evolved Pokémon excluding Pokémon-ex can use any attack from its Basic Pokémon or its Stage 1 Evolution card\./,'Each Active Evolved Pokémon «both» excluding Pokémon-ex can use any attack from its previous Evolutions.'],
  [/^During each player's turn, (?:the|that) player may move an Energy attached to 1 of their Benched Pokémon to their Active Arceus as often as they likes\./,'As often as they like during their turn, if their Active Pokémon is Arceus, that player may move an Energy from 1 of their Benched Pokémon to their Active Pokémon.'],
  [/^Any damage done by attacks from (\{\w\}) Pokémon and (\{\w\}) Pokémon «both» isn't affected by Resistance\./,"Damage from attacks used by each $1 or $2 Pokémon «both» isn't affected by Resistance."],
  [/^Ignore Poké-Bodies for all Basic Pokémon in play «both» excluding Pokémon-ex and Owned Pokémon\./,'Each Basic Pokémon «both» excluding Pokémon-ex and Owned Pokémon has no Abilities.'],
  [/^Each player pays \{C\} more to retreat a Baby Pokémon or Basic Pokémon\./,'The Retreat Cost of each Basic Pokémon «both» is {C} more.'],[/^Each player pays \{C\} more to retreat their Active Pokémon\./,"The Retreat Cost of each player's Active Pokémon is {C} more."],
  [/^If the (.+? this card is attached to) would be Knocked Out by your opponent's attack, flip a coin\. If heads, .+$/,'The $1 is saved by a coin and the band.'],
  [/^Once during each player's turn, if that player's Bench isn't full, (?:the|that) player may flip a coin\. If heads, that player searches their deck for a Basic Pokémon and puts it onto their Bench\. If the player does, .+$/,"Once during each player's turn, if their Bench isn't full, that player may flip a coin. If heads, search their deck for a contest Pokémon."],
  [/^Any Pokémon «both» with maximum HP less than 70 can't use any Poké-Powers\./,'Each Pokémon «both» that has a maximum HP of 60 has no Abilities.'],
  [/^Each player's basic Energy attached to Pokémon that has δ on its card are both their usual Energy type and \{M\} type but provide only 1 Energy at a time\./,'Basic Energy on δ Pokémon also counts as {M}.'],
  [/^Any damage done by attacks from \{L\} Pokémon «both» to your opponent's Active Pokémon isn't affected by Resistance\. Each \{L\} Pokémon in play «both» has no Weakness\./,"Damage from attacks used by each {L} Pokémon «both» isn't affected by Resistance. Each {L} Pokémon «both» has no Weakness."],
  [/look at the top 2 cards of their deck and put them back in the same order\./,'look at the top 2 cards of their deck.'],
  [/^Once during each player's turn, if (?:you's|that player's|your) Active Pokémon is Asleep, they may remove that Special Condition and heal 30 damage from that Pokémon\./,"Once during each player's turn, if their Active Pokémon is Asleep, that player may wake up their Active Pokémon and heal 30 damage from it."],
  [/^Each player that has any Pokémon in play that has δ on its card may draw a card once during their turn\. If the player does, they discard a card from their hand\./,"Once during each player's turn, if that player has any δ Pokémon in play, that player may draw a card. If they do, they discard a card from their hand."],
  [/^All damage done by \{C\} Pokémon's attacks is reduced by 30\./,'Attacks used by {C} Pokémon «both» do 30 less damage.'],
  [/ the player puts a Restored Pokémon from their hand onto their Bench\./,' put a Restored Pokémon from their hand onto their Bench.'],
  [/^Each player may evolve a Pokémon that they just played or evolved during that turn\./,'Each Pokémon «both» can evolve during the turn it comes into play.'],
  [/^During each player's turn, that player may choose to discard an Energy attached to 1 of their Pokémon that has "Erika" in its name\. If that player does so, that Pokémon is no longer .+$/,"Once during each player's turn, that player may discard an Energy from 1 of their Pokémon that has \"Erika\" in its name. If they do, that Pokémon recovers from all Special Conditions."],
  [/^Each Pokémon's Resistance is reduced by 20\./,'Resistance is 20 weaker.'],
  [/^(Once during each player's turn, that player may discard a \{R\} or \{F\} Energy card from their hand\.) If (?:you|they) does so, they draw 2 cards\./,'$1 If they do, they draw 2 cards.'],
  [/^Ignore Weakness when a \{W\} Pokémon does damage to a Pokémon that has "Blaine" in its name\./,"Blaine's Pokémon have no Weakness to {W} Pokémon."],
  [/^Don't apply Resistance to any attacks made by Pokémon with Brock in their names\./,"Damage from attacks used by each Brock's Pokémon «both» isn't affected by Resistance."],
  [/If heads, that player may shuffle 1 of their Pokémon that has "Koga" in its name and any cards attached to it into their deck\./,'If heads, that player shuffles 1 of their Pokémon that has "Koga" in its name and all attached cards into their deck.'],
  [/^Once during each player's turn, if that player's Bench isn't full, that player (?:flips|may flip) a coin\. If heads, that player shows their opponent a basic Energy card.+$/,"Once during each player's turn, if their Bench isn't full, that player may flip a coin. If heads, search their deck for an apricorn Pokémon."],
  [/^Whenever a player puts a Basic Pokémon onto their Bench from their hand, they flip a coin\. If tails, put damage counters on that Pokémon\./,'Whenever any player puts a Basic Pokémon onto their Bench, flip a coin. If tails, put 2 damage counters on that Pokémon.'],
  [/^Once during each player's turn, if (?:they have|that player has) not played a Supporter card, that player may reveal their hand to their opponent\. If that player reveals .+$/,"Once during each player's turn, if they have no Supporter this turn or in hand, that player may draw a card."],
  [/^As often as each player likes? during their turn, that player may return 1 basic Energy attached to 1 of their Pokémon that has "Sabrina" in its name to their hand\./,'As often as they like during their turn, that player may put a basic Energy attached to 1 of their Pokémon that has "Sabrina" in its name into their hand.'],
  [/^Whenever a Pokémon that has "Giovanni" in its name evolves, its owner removes 2 damage counters from that Pokémon\./,"Whenever Giovanni's Pokémon evolve, heal 20 damage."],
  [/^Whenever any player plays any Pokémon from their hand to Level-Up 1 of their Pokémon, heal 40 damage from that Pokémon\./,'Whenever a Pokémon levels up, heal 40 damage.'],
  [/^Whenever a player tries to retreat a Pokémon during their turn, that player flips a coin\. .+$/,'Every retreat needs a coin.'],
  [/may choose a (\{\w\}) or (\{\w\}) Energy attached to 1 of their Pokémon and move that Energy to 1 of their Pokémon\./,'may move a $1 or $2 Energy from 1 of their Pokémon to another of their Pokémon.'],
  [/^(Once during each player's turn, if )that player has an Evolution card in their hand, they may search their deck for a basic Energy card,? .+$/,'$1they have an Evolution card in their hand, that player may search their deck for a basic Energy card and put it into their hand. Shuffle an Evolution card from their hand into their deck.'],
  [/If heads, that player chooses 1 of their Evolved Pokémon in play and discards the top Evolution card from that Pokémon, devolving it\./,'If heads, undersea devolve.'],
  [/^Once during each of their turns, a player may discard a basic Energy card from their hand\. If that player does, .+$/,"Once during each player's turn, that player may discard a basic Energy card from their hand. If they do, they put a basic Energy card from their discard pile into their hand."],
  [/^(Once during each player's turn, that player may draw cards until they have 7 cards in their hand\.) If they does, you's turn ends\./,'$1 If they do, their turn ends.']
);
// Segunda leitura: só para o texto que a primeira não entendeu. Reescreve redações raras na forma que os leitores conhecem.
let relido=false;
const braced=w=>(w.match(new RegExp(typeNames,'g'))||[]).map(t=>'{'+TYPE_CODE[t]+'}').join('');
const TYPED='(?:'+typeNames+')';
const REW=[
  // sujeira da base
  [/ «both» «both»/g,' «both»'],[/ \(Don't apply[^)]*$/,''],[/ and, put/g,' and put'],[/^(.{30,}\.) \1$/,'$1'],[/\bFor each head,/g,'For each heads,'],[/\btheir own\b/g,'their'],[/, then draw that many cards\b/g,', then draws that many cards'],
  // nomes de tipo por extenso
  [new RegExp("can be used for ("+TYPED+"+)(?=[.,])",'g'),(_,w)=>'can be used for '+braced(w)],[new RegExp("Weakness is now ("+TYPED+")\\b",'g'),(_,w)=>'Weakness is now '+braced(w)],[new RegExp("^Choose ((?:"+TYPED+"(?:, (?:or )?| or )?)+) type\\b"),(_,w)=>'Choose '+w.match(new RegExp(typeNames,'g')).map(t=>'{'+TYPE_CODE[t]+'}').join(', ')+' type'],
  [/Weakness of each of (your opponent's Pokémon) is now/g,"Weakness of $1 is now"],
  // condições
  [/\bhave only (\d+) Prize/g,'have exactly $1 Prize'],[/, and if (?=your opponent's|this|your|it's)/g,', if '],[/\bIf, before doing damage, /g,'If '],[/ «extra», if /g,', if '],
  [/(?<=[Ii]f )you have no ([^.,]*? in your discard pile)/g,"you don't have any $1"],[/only if you have no ([^.,]*? in your discard pile)/g,"only if you don't have any $1"],[/you have no (Pokémon) with Abilities\b/g,"you don't have any $1 that has any Abilities"],
  [/ during your opponent's last turn while it was your Active Pokémon/g," during your opponent's last turn"],[/\ball (?:of )?your Pokémon(?: in play)? are (\{\w\}) type\b/g,'all of your Pokémon are $1 Pokémon'],[/\ball your Pokémon(?: in play)? are\b/g,'all of your Pokémon are'],
  [/^You can use this (?:Ability|Poké-Power) only if you go second\. Once during your turn, if it's your first turn, you may/,"Once during your turn, if you go second and it's your first turn, you may"],
  [/If (you go (?:first|second)), (this attack [^.]+?) during your first turn\./g,"If $1 and it's your first turn, $2."],
  [/If (you go second and it's your first turn), instead search for (.+?) and attach/g,'If $1, search your deck for $2 and attach'],[/(If you go second and it's your first turn, search your deck for [^.]+? and attach [^.]+?)\. Then, shuffle your deck\./g,'$1 instead. Then, shuffle your deck.'],
  [/If (you go second and it's your first turn), search for (.+?) instead of 1\./g,'If $1, search your deck for $2, put them into your hand instead.'],
  [/\bthat Pokémon is now an? (Stage \d) Pokémon\b/g,'that Pokémon is a $1 Pokémon'],[/\bby the damage from this attack\b/g,'by damage from this attack'],[/ on their last turn\b/g,' during their last turn'],
  // dano
  [/This attack also does (\d+) damage to ([^.]+?) and (\d+) damage to ([^.]+?)\./g,'This attack also does $1 damage to $2. This attack also does $3 damage to $4.'],
  [/(attack) does (\d+) damage instead of \d+\./g,"$1's base damage is $2."],[/this attack does damage equal to that Pokémon's HP to your opponent's Active Pokémon/g,"this attack does damage equal to that Pokémon's HP"],
  [/(This attack does )(\d+)( damage to 1 of your opponent's Benched Pokémon)\. If (that Pokémon [^.]+?), this attack does (\d+) damage instead\./g,'$1$2$3, or $5 damage if $4.'],
  [/[Hh]eal from this Pokémon (\d+) damage times the (?:amount|number) of Energy attached to/g,'Heal $1 damage from this Pokémon for each Energy attached to'],
  [/The Pokémon that has the least HP remaining, except for this Pokémon, is Knocked Out/g,'Choose a Pokémon «either» that has the least HP remaining, except for this Pokémon, and it is Knocked Out'],
  [/(Put \d+ damage counters on (your opponent's Pokémon in any way you like)\. If [^.]+?, put \d+ damage counters) instead\./g,'$1 on $2 instead.'],
  [/put (\d+) damage counters on that Pokémon instead of 1 during Pokémon Checkup/g,'put $1 damage counters on that Pokémon instead of 1'],[/put 4 damage counters on (your opponent's Burned Pokémon) instead of 2/g,'put 2 more damage counters on $1'],
  [/[Dd]amage from this Pokémon's attacks isn't affected/g,w=>w[0]+"amage from attacks used by this Pokémon isn't affected"],[/[Dd]amage from (your [^.]+?)' attacks isn't affected/g,(w,a)=>w[0]+'amage from attacks used by '+a+" isn't affected"],
  [/\b(from|by) the attacks of\b/g,'$1 attacks from'],[/ done to this Pokémon by any Pokémon\b/g,' done to this Pokémon by Pokémon'],[/(prevent all damage from and effects of attacks) done to (this Pokémon) by (Pokémon [^.]+)/g,'$1 from $3 done to $2'],
  [/(Prevent all damage from and effects of attacks from your opponent's TAG TEAM Pokémon and Ultra Beasts), and by (your opponent's Pokémon that have any Special Energy attached)(?: to them)? done to this Pokémon\./,'$1 done to this Pokémon. Prevent all damage from and effects of attacks from $2 done to this Pokémon.'],
  [/If any damage is done to this Pokémon by attacks (during your opponent's next turn), flip a coin\. If heads, prevent that damage\./g,(_,w)=>cap(w)+', this Pokémon tosses against damage.'],
  [/[Ii]f heads, if (this Pokémon would be Knocked Out by damage from an attack) (during your opponent's next turn), /g,'If heads, $2, if $1, '],
  [/([Uu]ntil the end of your turn), (.+?)\./g,'During this turn, $2.'],[/^All Energy attached to (.+?) are (\{\w\}) Energy instead of their usual type until the end of your turn\./,'During this turn, all Energy attached to $1 are $2 Energy instead of their usual type.'],[/All Energy attached to your Pokémon are (\{\w\}) Energy instead of their usual type until the end of your turn\./,'During this turn, all Energy attached to your Pokémon are $1 Energy instead of their usual type.'],
  [/ignore all Energy in the attack costs? of (\{\w\} Pokémon(?: and \{\w\} Pokémon)?)/g,'ignore all Energy in the cost of attacks used by your $1'],
  [/This Pokémon may attack twice each turn\./g,'This Pokémon may attack twice a turn.'],
  [/Energy can't be attached to (your opponent's Active Pokémon) from your opponent's hand/g,"Energy can't be attached from your opponent's hand to $1"],
  [/(during your opponent's next turn), if an Energy card is attached to (your opponent's Active Pokémon) from your opponent's hand, that Pokémon will be (\w+)\./gi,'$1, whenever your opponent attaches an Energy card from their hand to $2, that Pokémon is now $3.'],
  [/If (your opponent's Active Pokémon is Knocked Out) during your next turn, take (\d+) more Prize cards?/g,'During your next turn, if $1, take $2 more Prize cards'],
  [/If (this Pokémon is (\w+)), ([^.]+)\. Then, remove that Special Condition from this Pokémon/g,'If $1, $3. Then, remove the Special Condition $2 from this Pokémon'],
  // cartas olhadas
  [/[Cc]hoose ((?:an?|\d+|up to \d+) [^.]*?you find there)\. Your opponent shuffles (?:that card|those cards) into their deck/g,(w,a)=>(w[0]==='C'?'S':'s')+'huffle '+a+' into their deck'],[/you find there in the Lost Zone/g,'you find there into the Lost Zone'],
  [/([Dd])iscard cards you find there until your opponent has exactly (\d+) cards in their hand/g,'$1iscard cards you find in their hand until they have $2'],[/, discard 1 of them, and put the other card back\./g,'. Discard a card you find there. Put the other card back.'],
  [/Discard (up to \d+|\d+|any number of|an?) (cards?) from the top of (your|your opponent's|each player's) deck/g,(_,n,c,w)=>/^\d/.test(n)?'Discard the top '+n+' cards of '+w+' deck':/^an?$/.test(n)?'Discard the top card of '+w+' deck':_],[/discard a card from the top of your opponent's deck/g,"discard the top card of your opponent's deck"],
  [/discard (\d+) more cards from the top of your opponent's deck/g,"discard the top $1 cards of your opponent's deck"],[/(Discard the top card of your opponent's deck\. If [^.]+?, discard the top \d+ cards) instead\./g,"$1 of your opponent's deck instead."],
  [/Discard (a random card from your opponent's hand)\. (If [^.]+?), discard 2 cards instead of 1\./g,"Discard $1. $2, discard 2 random cards from your opponent's hand instead."],
  [/Discard (a random card from your opponent's hand), discard (the top card of your opponent's deck), and discard ([^.]+)\./g,'Discard $1. Discard $2. Discard $3.'],
  [/Reveal (any number of [^.]+?) (?:from|in) your hand\. (.+?) for each card you revealed in this way\. Then, shuffle those cards into your deck\./g,'Shuffle $1 from your hand into your deck. $2 for each card you shuffled in this way.'],[/Reveal (any number of [^.]+?) in your hand\./g,'Reveal $1 from your hand.'],
  [/the word ("[^"]+")/g,'$1'],[/,"/g,'",'],
  [/If (?:any of those cards are|(?:a player|you) discarded any) (Item) cards(?: in this way)?, (?:put them|(?:they|you) put those Item cards) into (?:your|their) hand/g,'Put the $1 cards you discarded in this way into your hand'],
  [/Each player reveals the top (\d+) cards of their deck, then draws those cards/g,'Each player draws $1 cards'],[/^Each player draws (\d+) cards\.$/,'Each player draws $1 cards.'],
  [/Look at (your opponent's|any player's|your) deck/g,'Look at $1 deck'],[/Choose (an? [^.]+?|\d+ [^.]+?) from (your|your opponent's) discard pile and use the effect of that card/g,'Choose $1 from $2 discard pile. Use the effect of that card'],
  [/You may use the effect of (an? [^.]+? you find there) as the effect of (this (?:attack|card))/g,'You may use the effect of $1 as the effect of $2'],
  // energia
  [/On(?:to)? the Pokémon you moved the Energy to/g,'on that Pokémon'],[/your opponent shuffles all Energy from it into their deck/g,"shuffle all Energy from it into your opponent's deck"],[/to each of your Basic Benched /g,'to each of your Benched Basic '],
  [/([Dd])iscard all Special Energy from each Pokémon\./g,'$1iscard all Special Energy from each Pokémon «both».'],[/Discard all cards from both Active Pokémon/g,'Discard every card attached to both Active Pokémon'],
  [/All Special Energy attached to Pokémon «both» provide \{C\} Energy and have no other effect/g,'Special Energy cards provide only {C}'],
  [/ to another of your (\{\w\} )Pokémon/g,' to 1 of your $1Pokémon'],[/ to another of their Pokémon/g," to 1 of your opponent's Pokémon"],
  // descarte e evolução
  [/[Dd]iscard any number of (Arrokuda|[A-Z]\w+) from your Bench\./g,w=>w[0]+'iscard any number of your Benched '+w.match(/of (\w+)/)[1]+' and all attached cards.'],[/([Dd]iscard any number of your Benched Pokémon)\./g,'$1 and all attached cards.'],
  [/by removing the highest Stage Evolution card from it\. Your opponent shuffles that card into their deck/g,"by shuffling the highest Stage Evolution card on it into your opponent's deck"],[/by removing any number of Evolution cards from it\. Your opponent shuffles those cards into their deck/g,"by shuffling any number of Evolution cards on it into your opponent's deck"],
  [/They shuffle that Pokémon and all attached cards into their deck/g,"Shuffle that Pokémon and all attached cards into your opponent's deck"],[/your opponent shuffles their Active Pokémon and all attached cards and puts them on the bottom of their deck/g,"put your opponent's Active Pokémon and all attached cards on the bottom of your opponent's deck"],
  [/your opponent shuffles all Pokémon from their discard pile into their deck/g,"shuffle all Pokémon from your opponent's discard pile into your opponent's deck"],
  [/Choose (an? [^.]+?) in your discard pile\. Switch it with (1 of your Pokémon)/g,'Choose $1 in your discard pile and switch it with $2'],[/choose (an? [^.]+?) from your discard pile and switch it with this Pokémon/gi,'choose $1 in your discard pile and switch it with this Pokémon'],
  [/If ([^.]+?), you may put (up to \d+ Basic Pokémon) onto your Bench in this way instead\./g,'If $1, search your deck for $2 and put them onto your Bench instead.'],
  [/put (a card) that evolves from this Pokémon from your discard pile onto this Pokémon to evolve it/g,'evolve this Pokémon with a card from your discard pile'],
  [/if you have a Pokémon in your hand that evolves from Eevee, you may put that card onto this Pokémon to evolve it\. Before evolving, heal all damage from this Pokémon\./,'you may heal this Pokémon and evolve it from your hand.'],
  [/Evolve 1 of your Basic Pokémon into a Stage 2 card from your hand\. You can use this Ability during your first turn or on a Pokémon that was put into play this turn\./,'Evolve 1 of your Basic Pokémon into a Stage 2 card from your hand right away.'],
  // prêmios
  [/ for each Prize card your opponent took on their last turn/g,' for each Prize card your opponent took during their last turn'],
  [/Your opponent shuffles their hand into their deck and draws a card for each of their remaining Prize cards/g,'Your opponent shuffles their hand and draws a card for each of their Prize cards'],
  // perguntas
  [/You may choose to make /g,'You may make '],[/, and then choose 1: /g,'. Choose 1: '],[/\bYour opponent may choose\b/g,'Your opponent may choose'],
  // apoiadores em dupla
  [/Put a Supporter card from your discard pile into your hand\. You can't choose (?:this card|Cynthia & Caitlin) or a card you discarded with the effect of this card\. When you play this card, you may discard another card from your hand\. If you do, draw (\d+) cards\./,"Put a Supporter card except Cynthia & Caitlin from your discard pile into your hand. You may discard a card from your hand. If you do, draw $1 cards."],
  [/When you play this card, you may discard (\d+) other cards from your hand/g,'You may discard $1 cards from your hand'],[/When you play this card, you may discard another card from your hand/g,'You may discard a card from your hand'],
  [/If you do, you may also search for ([^.]+?) in this way\./g,'If you do, search your deck for $1, put them into your hand.'],
  [/Choose 1 or more: (.+)$/,(_,w)=>w.split(/(?<=\.) ?(?=[A-Z])/).map(z=>'You may '+z[0].toLowerCase()+z.slice(1)).join(' ')],
  [/You can play this card only if you discard ([A-Z]\w+), ([A-Z]\w+), and ([A-Z]\w+) from your hand\./,'You can play this card only if you discard a $1, a $2, and a $3 from your hand.'],
  [/If you have used your GX attack, draw (\d+) cards\. If not, draw (\d+) cards\./,'Draw $2 cards. If you have used your GX attack, draw $1 cards instead.'],
  [/, if you played this [\w' ]+ from your hand, put this card/g,', put this card'],[/\. If you can't draw any cards in this way, you can't play this card\./g,'.'],[/ If you didn't play this \w+ from your hand, it does nothing\./g,''],
  [/ Remove any such existing effects\./g,''],[/ You can't attach this card to a Pokémon VMAX that has 100 HP or less remaining\./g,''],
  [/, and if they are already \w+, they recover from that Special Condition/g,''],[/ If those Pokémon are already \w+, remove that Special Condition\./g,''],
  // Estádios
  [/that player may ([^.]+?)\. In order to use this effect, that player must (discard [^.]+?)\./g,'that player may $2 in order to $1.'],[/that player may have their opponent reveal their hand/g,"that player may look at your opponent's hand"],
  [/When a (\{\w\} Pokémon) «either» (that has any \{\w\} Energy attached) to it is Knocked Out/g,'When each $1 «both» $2 is Knocked Out'],
  [/The attacks of non-Ultra Beast Pokémon that have any basic \{F\} Energy attached to them «both» do (\d+) more damage to opposing Active Pokémon\. If the attacking player has more Prize cards remaining than their opponent, those attacks do (\d+) more damage instead\./,'Dojo: $1 or $2 more damage.'],
  [/they may heal (\d+) damage from each of their Pokémon/g,'that player may heal $1 damage from each of their Pokémon'],
  // entre turnos
  [/(^|\. )(Put [^.]+?) between turns\./g,(_,a,w)=>a+'Between turns, p'+w.slice(1)+'.'],[/^(As long as this Pokémon is in the Active Spot), (put [^.]+?) between turns\./,'$1, between turns, $2.'],[/At the end of each turn, if/g,'During Pokémon Checkup, if'],[/remains Asleep between turns, put/g,'is Asleep, during Pokémon Checkup, put'],
  [/If a Pokémon is Asleep, its owner flips 2 coins instead of 1 for that Special Condition between turns\. If either of them is tails, that Pokémon is still Asleep\./,'Every Asleep Pokémon needs 2 heads to wake up.'],
  [/(?:During Pokémon Checkup, )?[Yy]our opponent flips 2 coins instead of 1(?: between turns)?\. If either of them is tails, that Pokémon is still Asleep\./g,'That Pokémon needs 2 heads to wake up.'],[/During Pokémon Checkup, flip 2 coins instead of 1\. If either of them is tails, this Pokémon is still Asleep\./g,'This Pokémon needs 2 heads to wake up.'],
  // contínuos
  [/, and (their|its) attacks do (\d+) more damage/g,(all,w,n,k,s)=>{const m=s.match(/^(Your .+?) (?:in play )?gets? /);return m?', and attacks used by '+m[1][0].toLowerCase()+m[1].slice(1)+' do '+n+' more damage':all;}],
  [/, its attacks cost /g,', attacks used by this Pokémon cost '],[/\b[Yy]our (\w+)'s and (\w+-GX)'s attacks do/g,(w,a,b)=>(w[0]==='Y'?'A':'a')+'ttacks used by your '+a+' and '+b+' do'],
  [/ for each of their (Pokémon[^.]*?) in play/g," for each of your opponent's $1"],[/, it has no Retreat Cost and no Weakness/g,', it has no Retreat Cost, and it has no Weakness'],
  [/(your opponent's Benched Pokémon V) and Benched (Pokémon-GX)/g,'$1 and $2'],[/The Basic (Pokémon this card is attached to) gets \+50 HP, except Pokémon[ -]GX\.?/,'If the $1 is a sturdy Basic, that Pokémon gets +50 HP.'],
  [/Each Basic Pokémon(?: in play)? has no Abilities\./,'Each Basic Pokémon «both» has no Abilities.'],[/Pokémon Tool cards attached to/g,'Pokémon Tools attached to'],
  [/has full HP and would be Knocked Out by damage from an attack, this Pokémon is not/g,'has full HP and would be Knocked Out by damage from an attack, it is not'],
  [/, and (your opponent's attacks and Abilities can't put damage counters on) it\./g,'. Y$1 the Pokémon this card is attached to.'],[/\. Yyour/g,'. Your'],
  [/an attack of (the Ultra Beast)/g,'an attack used by $1'],[/used by the Ultra Beast this card is attached to/g,'used by this Pokémon'],
  [/When you attach a basic Energy card/g,'When you attach a Basic Energy card'],[/([Ww]hen(?:ever)? you attach [^,]+? from your hand to (?:this Pokémon|it)) during your turn,/g,'$1,'],[/^Once during your turn, if this Pokémon is in the Active Spot, when you attach (an? [^,]+?) from your hand to it, you may/,'If this Pokémon is in the Active Spot, whenever you attach $1 from your hand to this Pokémon, you may'],
  [/^As long as this Pokémon is in the Active Spot, whenever you attach an Energy from your hand to it, it is now Asleep\./,'If this Pokémon is in the Active Spot, whenever you attach an Energy card from your hand to this Pokémon, this Pokémon is now Asleep.'],
  [/(\d+) HP Basic \{C\}/g,'$1-HP Basic {C}']
];
function widened(s,name){
  for(let k=0;k<2;k++)for(const [p,to] of REW)s=s.replace(p,to);
  if(name)s=s.replace(/([Ss]earch your deck for )([^.]*?)(,? (?:and )?put (?:it|them)(?! onto th))/g,(_,a,b,c)=>a+b.replace(/\bthis Pokémon\b/g,name.replace(/ GX$/,'-GX'))+c);
  s=s.replace(/([Ss]earch your deck for )this Pokémon(?= and put it onto your Bench)/g,(_,a)=>a+'a '+(name||'this Pokémon').replace(/ GX$/,'-GX')).replace(/([Ss]earch your deck for )(?=[A-Z][a-z]+(?:[ ,.]))(?!Basic |Special |Item |Supporter |Evolution )/g,'$1a ').replace(/(for an? Alolan \w+) or (Alolan \w+-GX)/g,'$1 or a $2').replace(/(for an? Unfezant) or (Unfezant ex)/g,'$1 or a $2');
  return s.replace(/\s+/g,' ').trim();
}
// Três leituras: o texto como está, com redações alternativas e, por último, com a redação antiga traduzida para a de hoje.
const wider=(f,a)=>{const r=f(...a);if(r||relido)return r;for(const k of [1,2]){relido=k;try{const z=f(...a);if(z)return z;}finally{relido=false;}}return null;};
function norm(text,name=''){return ifHeads(normMid(text,name));}
function normMid(text,name=''){let s=ifHeads(normBase(text,name));
  s=s.replace(/If yes, put (?:those cards|that card|them|it) into your hand\./,'If yes, take the cards you asked for.');
  if(/ excluding /.test(s))s=s.replace(/Pokémon that has (?:(\w+) or )?an owner in its name/g,(_,w)=>'Owned '+(w?'or '+w+' ':'')+'Pokémon').replace(/ of different types( excluding [^,.]+)/,'$1 of different types').replace(/«both» (has|have) no (Abilities|Weakness) excluding ((?:\{\w\} )?Pokémon.*?)\./,'«both» except $3 $1 no $2.').replace(/no Abilities excluding ([A-Z]\w+)\./,'no Abilities, except for $1.')
    .replace(/\bYour (.*?Pokémon)'s attacks excluding (.+?) do /g,'Attacks used by your $1 excluding $2 do ').replace(/Each player's (\{\w\} Pokémon) (excluding .+?) has /,'Each $1 «both» $2 has ')
    .replace(/^(.*?the Pokémon this card is attached to) excluding (Pokémon[ -]\w+)\b/,(_,a,w)=>"As long as the Pokémon this card is attached to isn't a "+w+', '+a[0].toLowerCase()+a.slice(1)).replace(/attached to a Pokémon excluding (Pokémon LV\.X)/,"attached to a Pokémon that isn't a $1");
  s=s.replace(/(reveals that card\. )If it's a Supporter card, discard it\./,'$1If that card is a Supporter card, discard the revealed card.').replace(/If any of those cards are (\w+) cards, put them into your hand\./,'Put the found $1 cards into your hand.').replace(/If a player discarded any (\w+) cards in this way, they put those \1 cards into their hand\./,'Put the found $1 cards into your hand.');
  return relido?relido===2?vintage(widened(s,name),name):widened(s,name):s;}
function parseAttack(...a){return wider(parseAttackBase,a);}
function parseAbility(...a){return wider(parseAbilityBase,a);}
function parseTrainer(...a){return wider(parseTrainerBase,a);}
function parseTool(...a){return wider(parseToolBase,a);}
function parseStadium(...a){return wider(parseStadiumBase,a);}
function parseEnergy(...a){return wider(parseEnergyBase,a);}
// Regras extras: só entram quando as principais não reconheceram o trecho.
const moreFilters=[],moreTargets=[],moreAmounts=[],moreConditions=[];
function extra(list,s){for(const [p,f] of list){const m=s.match(p),r=m&&f(m.slice(1),s);if(r)return r;}return null;}
const OLD=[
  [/^\{title\}: /,''],[/\bhe or she\b/g,'they'],[/\byour own\b/g,'your'],[/, if any(?=[,.])/g,''],[/ on your first turn\b/g,' during your first turn'],[/\{C\}? ?Energy in (?=your|this)/g,'{C} in '],[/\bColorless (?=in |for |less|more)/g,'{C} '],
  [/ ?(?:You (?:may|can) play only (?:1|one) Supporter card (?:during your turn|each turn)(?: \([^)]*\))?\.|You may play as many Item cards as you like during your turn\.|When you play this card, put it next to your Active Pokémon\.|When your turn ends, discard this card\.|If you have no cards in your deck, you can't play this card\.|You can use this card during your first turn or on a Pokémon that was put into play this turn\.|You can use this card on a Pokémon you put down when you were setting up to play or on a Pokémon that was put into play this turn\.|Remove any Special Conditions affecting those Pokémon\.|Your opponent chooses (?:your opponent's Active Pokémon|the Benched Pokémon) to switch\.|Show both cards to your opponent\.)/g,''],
  [/\beach Defending Pokémon\b|\b1 of your opponent's Active Pokémon\b(?!'s)/gi,"your opponent's Active Pokémon"],[/\b1 of their Defending Pokémon\b/g,'their Active Pokémon'],[/\b1 of your Active Pokémon\b/g,'your Active Pokémon'],[/\b[Bb]oth this Pokémon and your opponent's Active Pokémon\b/g,'Both Active Pokémon'],[/\beach Active Pokémon\b/g,'both Active Pokémon'],
  // quem ataca
  [/\b(by|from) an opponent's attacks?\b/g,"$1 an attack from your opponent's Pokémon"],[/\b(by|from) your opponent's attacks\b/g,"$1 attacks from your opponent's Pokémon"],[/\bKnocked Out by an attack\b/g,'Knocked Out by damage from an attack'],
  [/ is your Active Pokémon(?= and is |,)/g,' is in the Active Spot'],[/ an attack of this Pokémon/g,' an attack used by this Pokémon'],[/from your Bench to become your Active Pokémon/g,'from your Bench to the Active Spot'],[/this Pokémon was on the Bench and became your Active Pokémon this turn/g,'this Pokémon moved from your Bench to the Active Spot this turn'],
  [/(Knocked Out(?: by damage from an attack from your opponent's Pokémon)?) during their last turn/g,"$1 during your opponent's last turn"],[/\bif 1 of your (.+?) was Knocked Out during/gi,'if any of your $1 was Knocked Out during'],
  [/(?:all|any) effects of (?:an attack|attacks|your opponent's attacks|attacks from your opponent's Pokémon), including damage,/gi,w=>/opponent/.test(w)?"all damage from and effects of attacks from your opponent's Pokémon":'all damage from and effects of attacks'],[/effects of (attacks|your opponent's attacks|attacks from your opponent's Pokémon), (?:except|excluding) damage,/gi,(_,w)=>'effects of '+(/opp/.test(w)?"attacks from your opponent's Pokémon":'attacks')],
  [/ by attacks «both»/g,' by attacks'],[/ it has the same type as/g,' is the same type as'],
  [/[Aa]ny damage done by attacks from (.+?) is reduced by (\d+)/g,'attacks used by $1 do $2 less damage'],[/(?:All|Any) damage done by attacks to this Pokémon during your opponent's next turn is reduced? by (\d+)/g,"During your opponent's next turn, this Pokémon takes $1 less damage from attacks"],[/(?:[Aa]ll |[Aa]ny )?[Dd]amage done (?:by attacks )?to ((?:this|the|your|that) [^.]*?)(?: by (attacks from your opponent's Pokémon|attacks|an attack from your opponent's Pokémon))? is reduced by (\d+)/g,(_,w,by,n)=>w+' takes '+n+' less damage from '+(/opp/.test(by||'')?"attacks from your opponent's Pokémon":'attacks')],
  [/Damage done to your opponent's Pokémon by (the Pokémon .+?) is reduced by (\d+)/g,'Attacks used by $1 do $2 less damage'],
  [/Your opponent's Pokémon by (the Pokémon this card is attached to) takes (\d+) less damage from attacks/g,'Attacks used by $1 do $2 less damage'],
  [/\b((?:[Tt]his|[Tt]he|[Yy]our|[Tt]hat) [^.,]*?) by (attacks from [^.]+?) takes (\d+) less damage from attacks\b/g,'$1 takes $3 less damage from $2'],
  [/(?:if this Pokémon would be damaged by an attack, prevent that attack's damage done to this Pokémon|prevent that damage done to this Pokémon) if that damage is/g,'prevent all damage done to this Pokémon by attacks if that damage is'],[/[Ww]henever (?:an attack does )?(\d+) or (less|more) damage (?:is done )?to this Pokémon, prevent that damage/g,'prevent all damage done to this Pokémon by attacks if that damage is $1 or $2'],
  [/[Uu]nless all damage from this attack is prevented,/g,'If you did any damage with this attack,'],
  [/\b([Ii]f |, )?(?:if )?an attack (?:does damage to|damages) your opponent's Active Pokémon, that attack does (\d+) more damage(?: to your opponent's Active Pokémon)?/g,"$1your opponent's Active Pokémon takes $2 more damage from attacks"],[/next turn, if your opponent's Active Pokémon takes/g,"next turn, your opponent's Active Pokémon takes"],
  // dano
  [/ is not affected by/g," isn't affected by"],[/Don't apply (Weakness and Resistance|Resistance|Weakness)(?: for this attack)?\./g,"This attack's damage isn't affected by $1."],[/, and don't apply Weakness and Resistance to this damage/g,''],
  [/(?<=[Dd]iscard [^.]*) in order to use this attack/g,''],[/does (\d+) times the/g,'does $1 damage times the'],[/You may do \d+ damage plus (\d+) more damage/g,'You may do $1 more damage'],[/[Ee]ach of this Pokémon's attacks does/g,'attacks used by this Pokémon do'],[/^Your (Basic \{\w\}) Pokémon's attacks, except any (\w+), do /,'Attacks used by your $1 Pokémon, except any $2, do '],[/\bits attacks do\b/g,'attacks used by this Pokémon do'],
  [/\b((?:your opponent's|your|this) (?:[^.,]*? )?Pokémon(?: ex| V| VMAX|-GX|-EX)?)'s attacks (cost|do)\b/g,'attacks used by $1 $2'],[/damage from (your .+?)'s attacks/g,'damage from attacks used by $1'],[/in this Pokémon's attack costs|in the attack cost of each of this Pokémon's attacks/g,'in the cost of attacks used by this Pokémon'],[/attacks that (.+?) uses? cost/g,'attacks used by $1 cost'],
  [/ to each Pokémon on each player's Bench/g,' to each Benched Pokémon «both»'],[/each Pokémon (that [^.]*? )?«both», except for this Pokémon/g,(_,w)=>'each other Pokémon '+(w||'')+'«both»'],[/ or Benched Pokémon(?=[ -](?:V|GX|EX))/g,' or Pokémon'],
  [/choose 1 of them and this attack does (\d+) damage to (?:it|that Pokémon)/g,"this attack does $1 damage to 1 of your opponent's Benched Pokémon"],[/have this Pokémon also do (\d+) damage to itself/g,'this Pokémon also does $1 damage to itself'],
  // ataque que falha e travas
  [/If your opponent's Active Pokémon tries to attack during your opponent's next turn, your opponent flips (a coin|2 coins)\./g,"During your opponent's next turn, if your opponent's Active Pokémon tries to attack, your opponent flips $1."],[/(Your opponent reveals their hand)\. Discard (2 Energy cards|up to [^.]+|an? [^.]+) from it\./g,'$1, and you discard $2 you find there.'],[/(tries to attack[^.]*, your opponent flips (?:a coin|2 coins)\. If [^.]*?), this attack does nothing\./g,"$1, that attack doesn't happen."],[/that attack does nothing\./g,"that attack doesn't happen."],[/That Pokémon can't use that attack during your opponent's next turn/g,"During your opponent's next turn, that Pokémon can't use that attack"],
  [/[Tt]his Pokémon can't use ([A-Z][^.]*?) during your next turn/g,"During your next turn, this Pokémon can't use $1"],[/ can't attack or retreat/g," can't attack, and it can't retreat"],[/Put (\d+) damage counters on your opponent's Active Pokémon at the end of your opponent's next turn/g,"At the end of your opponent's next turn, put $1 damage counters on your opponent's Active Pokémon"],
  [/([Pp])okémon (don't|doesn't) have the same (number|amount) of Energy/g,'$1okémon have a different amount of Energy'],[/If you use this attack when you have (?:only|exactly)/g,'If you have exactly'],
  // trocas
  [/[Yy]our opponent switches your opponent's Active Pokémon with 1 of their Benched Pokémon/g,'your opponent switches their Active Pokémon with 1 of their Benched Pokémon'],[/If your opponent has any Benched Pokémon, they choose?s? 1 of them and switch(?:es)? (?:it|that Pokémon) with your opponent's Active Pokémon/g,'Your opponent switches their Active Pokémon with 1 of their Benched Pokémon'],
  [/[Ss]witch your opponent's Active Pokémon with 1 of (?:your opponent's|their) Benched Pokémon(?=\. Your opponent chooses)/g,'your opponent switches their Active Pokémon with 1 of their Benched Pokémon'],[/[Ss]witch your opponent's Active Pokémon with 1 of (?:your opponent's|their) Benched Pokémon/g,"switch 1 of your opponent's Benched Pokémon with their Active Pokémon"],
  [/choose 1 of (?:them|your opponent's Benched Pokémon) and switch it with (?:your opponent's|their) Active Pokémon/g,"switch 1 of your opponent's Benched Pokémon with their Active Pokémon"],[/ the Pokémon you moved to your Bench(?= to )/g,' the old Active Pokémon'],
  // mão, baralho e descarte
  [/[Cc]hoose 1 card from your opponent's hand without looking and discard it/g,"discard a random card from your opponent's hand"],[/[Cc]hoose 1 card from your opponent's hand without looking\. Look at (?:the|that) card(?: you chose)?, then have your opponent shuffle (?:that card|it) into their deck/g,"choose a random card from your opponent's hand. Your opponent reveals that card and shuffles it into their deck"],
  [/[Ss]earch your discard pile for ([^.]+?),? and attach (?:it|them) to/g,'attach $1 from your discard pile to'],[/[Ss]earch your discard pile for ([^.]+?),? (?:and )?(?:(?:show|reveal) (?:it|them)(?: to your opponent)?,? and )?put (?:it|them) (into your hand|onto your Bench|on top of your deck)/g,'put $1 from your discard pile $2'],[/[Ss]earch your discard pile for ([^.]+?)(?:,|\.| and)(?: (?:show|reveal) (?:it|them)(?: to your opponent)?,?(?: and)?)? ?[Ss]huffle (?:it|them) into your deck/g,'shuffle $1 from your discard pile into your deck'],
  [/ (?:any )1 card from/g,' a card from'],[/ any 1 card/g,' a card'],[/search your deck for any (card|Basic|Evolution)/gi,(w,c)=>w.replace(' any ',' '+(c==='Evolution'?'an ':'a '))],[/\. Show (?:that card|it|them|those cards) to your opponent,?(?: then| and) put/gi,', and put'],[/different types of (basic|Basic) Energy cards/g,'Basic Energy cards of different types'],
  [/ of the other cards (in|from) your hand/g,' other cards from your hand'],[/Trade 1 other cards from your hand for ([^.]+?) from your discard pile\./g,'Discard a card from your hand. If you do, put $1 from your discard pile into your hand.'],[/\bTrade a card/g,'Trade a card'],
  [/[Rr]eveal (an?|up to \d+|\d+) ([^.]+?) in your hand and put (?:it|them) on top of your deck/g,'Put $1 $2 from your hand on top of your deck'],[/Choose (an?|\d+) cards? from your hand and put (?:it|them) (on top|on the bottom) of your deck/g,(_,n,w)=>'Put '+n+' card'+(/\d/.test(n)?'s':'')+' from your hand '+w+' of your deck'],
  [/[Dd]raw cards from your deck until/g,'Draw cards until'],[/(?:[Tt]hen, )?(?:count the number of cards in your opponent's hand and draw that many cards|draw a number of cards equal to the number of cards in your opponent's hand)/g,"draw a card for each card in your opponent's hand"],[/Count the number of cards in your opponent's hand\. Put that many damage counters on ([^.]+)\./g,"Put 1 damage counter on $1 for each card in your opponent's hand."],[/ other cards in your hand/g,' cards in your hand'],[/^When you play this card, you may/g,'You may'],
  [/Each player discards the top (\d+ )?cards? of their deck/g,(_,n)=>'Discard the top '+(n?n+'cards':'card')+" of each player's deck"],[/ the top (\d+) cards from your deck/g,' the top $1 cards of your deck'],[/Look at the (\d+) cards from the bottom of your deck/g,'Look at the bottom $1 cards of your deck'],
  [/(Look at the top \d+ cards of your deck), choose (\d+|up to \d+) of them, and put (?:it|them) into your hand/g,'$1 and put $2 of them into your hand'],[/[Cc]hoose (an?|\d+|up to \d+|as many|any number of)( [^.]*?)(?: you find there)?, (?:show (?:it|them) to your opponent, )?(?:and )?put (?:it|them) into your hand(?=\. (?:Put the (?:rest|other|remaining)|Shuffle the (?:other|rest)))/g,'Put $1$2 you find there into your hand'],[/ the remaining cards/g,' the other cards'],[/Put the \d+ other cards back/g,'Put the other cards back'],
  [/Reveal (an? [^.]+?) from your hand and put it into your deck\./g,'Put $1 from your hand into your deck.'],
  [/(?:Reveal|Turn over) cards from (?:the top of )?your deck until you (?:reveal|find|turn over) an? ([^.]+?)\.(?: (?:Show that (?:Pokémon|card) to your opponent|Reveal it)?,?(?: and)? ?[Pp]ut (?:it|that card|that Pokémon) into your hand\.)? Shuffle the other (?:revealed )?cards back into your deck\./g,'Reveal cards until you find a $1.'],
  [/If (?:any of those cards are|it's|that card is) (?:an? )?([^.,]+?)(?: cards?)?, attach (?:them|it) to/g,'Attach the $1 cards you discarded in this way to'],[/,? and attach any ([^.]+?) cards you discarded in this way to/g,'. Attach the $1 cards you discarded in this way to'],[/[Uu]se this attack when/g,'use this attack when'],
  // Energia e Ferramentas
  [/[Cc]hoose (1|an?) ([^.]*?Energy)(?: cards?)? attached to ([^.]+?) and discard (?:it|that card)/g,'discard $1 $2 attached to $3'],[/If your opponent's Active Pokémon has any Energy(?: cards)? attached to it, choose 1 of them and discard it/g,"Discard an Energy attached to your opponent's Active Pokémon"],[/all Trainer cards attached to/g,'all Pokémon Tools attached to'],
  [/take (an?|1) ([^.]*?Energy) attached to ([^.]+?) and attach it to/g,'move $1 $2 from $3 to'],[/move (?:1|an?) (basic|Basic) Energy card that was attached to that Pokémon to/g,'move a Basic Energy from that Pokémon to'],[/attach (?:1|an?) (\{\w\}) Energy [Cc]ard to/g,'attach a $1 Energy card from your hand to'],[/ the Pokémon that were healed in this way/g,' those Pokémon'],
  [/If there are any (.+?) cards in your discard pile, flip a coin\. If heads, attach 1 of them to/g,'Flip a coin. If heads, attach a $1 card from your discard pile to'],[/As often as you like during your turn, move/g,'As often as you like during your turn, you may move'],[/ as long as you don't Knock Out that Pokémon/g,''],[/(from 1 of your Pokémon to another)(?=\.| \.)/g,'$1 of your Pokémon'],[/ to another Pokémon(?=\.)/g,' to 1 Pokémon'],
  [/As often as you like during your turn, you may turn all Energy attached to this Pokémon into (\{\w\}) Energy for the rest of the turn/g,'All Energy attached to this Pokémon are $1 Energy instead of their usual type'],
  // cura e condições
  [/[Rr]emove all Special Conditions and (\d+) damage counters? from ([^.]+)\./g,heal_],[/[Rr]emove (\d+) damage counters? and all Special Conditions from ([^.]+)\./g,heal_],[/, and remove all Special Conditions and (\d+) damage counters from that Pokémon/g,', and heal that Pokémon $1'],[/[Cc]hoose 1 of your Pokémon, and heal that Pokémon (\d+)\./g,(_,n)=>heal_(_,n,'1 of your Pokémon')],[/[Hh]eal (\d+|all) damage and remove all Special Conditions from ([^.]+)\./g,'Heal $1 damage from $2, and it recovers from all Special Conditions.'],[/[Rr]emove up to (\d+) damage counters? from/g,(_,n)=>'Heal '+n*10+' damage from'],
  [new RegExp(' is also (?='+statusWord+')','g'),' is now '],[/It now takes (\d+) Poison damage instead of 10 after each player's turn/g,(_,n)=>'Put '+n/10+' damage counters instead of 1 on that Pokémon between turns'],[/choose 1 Special Condition\b/g,'choose a Special Condition'],[/you may leave /g,'you may make '],[/At any time between turns/g,'Between turns'],
  [/Put (\d+) damage counters instead of 2 on (your opponent's Burned Pokémon) between turns/g,(_,n,w)=>'During Pokémon Checkup, put '+(n-2)+' more damage counters on '+w],[/Put (\d+) more damage counters? on (your opponent's (?:Poisoned|Burned) Pokémon) between turns/g,'During Pokémon Checkup, put $1 more damage counters on $2'],[/If this Pokémon remains Asleep during Pokémon Checkup,/g,'If this Pokémon is Asleep, during Pokémon Checkup,'],
  // Pokémon que saem de jogo, evoluem ou são trocados
  [/[Yy]our opponent (?:shuffles|returns|puts) (their Active Pokémon|your opponent's Active Pokémon|that Pokémon) and all (?:cards attached to it|attached cards) (?:in)?to their (hand|deck)/g,(_,w,to)=>'put '+w.replace('their',"your opponent's")+" and all attached cards into your opponent's "+to],[/[Rr]eturn ([^.]+?) and all cards attached to (?:it|them) to (your(?: opponent's)?) hand/g,'put $1 and all attached cards into $2 hand'],
  [/for another ([^.]+?) and switch it with this Pokémon\. If you do, put [^.]+ on top of your deck\. Shuffle your deck\./g,'for a $1 and switch it with this Pokémon.'],[/(that evolves? from [^.]+? and put (?:it|them|that card|each of them)) on(?:to)? (this Pokémon|that Pokémon|those Pokémon)(?=\.)/g,'$1 onto $2 to evolve it'],[/(that evolves? from [^.]+? and put (?:it|them|that card)) on (?=this|that|those)/g,'$1 onto '],
  [/Choose 1 of your Basic Pokémon in play\. If you have a (?:Stage 1 or )?Stage 2 card (?:in your hand )?that evolves from that Pokémon(?: in your hand)?, put that card on(?:to)? the Basic Pokémon(?: to evolve it)?(?:, skipping the Stage 1)?\./g,'Evolve 1 of your Basic Pokémon into a Stage 2 card from your hand.'],
  [/discard all cards (?:from|attached to) this Pokémon and put this Pokémon on top of your deck/g,'return only this Pokémon to the top of your deck'],[/you may search your deck and choose a (Basic Pokémon) you find there, except any (\w+)\. If you do, discard this Pokémon and all attached cards, and put the chosen Pokémon in its place\. Then, shuffle your deck\./gi,'you may replace this Pokémon with a $1 from your deck, except any $2.'],
  [/in your discard pile (that (?:has|have) "[^"]+" in its name), and switch/g,'$1 in your discard pile, and switch'],[/, in (?:their|each player's) hand, and in (?:their|each player's) discard pile/g,''],[/each Pokémon in play (has no Abilit)/g,'each Pokémon «both» $1'],
  // contínuos
  [/'s Retreat Cost is 0\b/g," has no Retreat Cost"],[/(?:If|when) ([^.]+?), once during your turn, you may/gi,'Once during your turn, if $1, you may'],[/^Your Pokémon(?: in play)? have no Retreat Cost, except (.+)\./g,'Your Pokémon, except $1, have no Retreat Cost.'],[/During your turn, if ([^.]+?), whenever/g,'If $1, whenever'],[/Once at the end of your turn, (?:(if [^.]+?), )?you may use this Ability\. (\w)/g,(_,c,w)=>'Once at the end of your turn, '+(c?c+', ':'')+'you may '+w.toLowerCase()],
  [/No more Evolution cards can be played/g,"Each player can't play any Evolution cards from their hand"],[/can't play any more Trainer cards this turn/g,"can't play any more Trainer cards this turn"],...[1,2,3].map(()=>[/\b(Grass|Fire|Water|Lightning|Psychic|Fighting|Darkness|Metal|Fairy|Dragon)(?=(?:,? or|,? and|,)(?: an?| \d| [Bb]asic)? \{\w\})/g,w=>'{'+TYPE_CODE[w]+'}']),
  [/Pokémon that have (\d+ or (?:less|fewer|more)) Energy attached can't attack/g,"your opponent's Pokémon that have $1 Energy attached can't attack"],[/[Ii]f (your opponent|they) attach(es)? an Energy card/g,'whenever $1 attach$2 an Energy card'],[/until the end of your opponent's next turn, (?=each|your|all)/gi,"Until the end of your opponent's next turn, "],
  [/(Choose (?:1 of|an attack)[^.]*?attacks?)\. [\w' -]+ copies that attack except for its Energy costs?[^.]*\./g,'$1 and use it as this attack.'],[/Your opponent chooses an attack from 1 of their Pokémon in play\. Use the chosen attack as this attack\./g,'Your opponent chooses an attack from 1 of their Pokémon and you use it as this attack.'],
  [/Discard the top card of your deck, and if that card is an? ([^.]+?), choose 1 of its attacks and use it as this attack\./g,'Discard the top card of your deck. Choose an attack from a $1 you find there and use it as this attack.'],
  [/Attach \w+ to 1 of your Pokémon\. Discard this card at the end of your turn\. If the Pokémon \w+ is attached to attacks, the attack does (\d+) more damage to the Active Pokémon/g,"During this turn, attacks used by your Active Pokémon do $1 more damage to your opponent's Active Pokémon"],[/each player flips a coin\. If heads, that player draws (\d+) cards\. If tails, they draw (\d+) cards/g,'each player flips a coin for $1 or $2 cards'],[/ that you find there/g,' you find there'],[/reveal their hand and put /g,'reveal their hand, and you put ']
];
// Deixa no mesmo formato as várias redações que as cartas usaram ao longo dos anos.
function ifHeads(s){
  if(!/If heads, |for each heads|If tails, this attack does nothing/i.test(s))return s;
  s=s.replace(/Flip a coin\. If tails, this attack does nothing\. (?:Either way, you can't use this attack again as long as [^.]+? stays in play\.?|This Pokémon can't use this attack again until it leaves the Active Spot\.)/,"Before doing damage, this attack is never used again. Flip a coin. If tails, this attack does nothing.");
  s=s.replace(/If heads, take all Energy attached to your Active Pokémon, and attach them to this Pokémon\. Then switch .+? with your Active Pokémon\./,'If heads, move all Energy from your Active Pokémon to this Pokémon. If heads, switch this Pokémon with your Active Pokémon.')
    .replace(/Search your deck for a Basic Pokémon(?: card)?((?: other than| excluding)[^.]*?)? for each heads,? (?:and )?put them into your hand\./,(_,a)=>'For each heads, search your deck for a Basic Pokémon'+(a?' excluding Baby Pokémon':'')+' and put it into your hand.');
  return s.replace(/(If heads, [^.]*(?:switch|choose 1 of your opponent's Benched)[^.]*\.) The new (?:Defending|Active) Pokémon is now /g,'$1 If heads, the new Active Pokémon is now ')
    .replace(/(?<!For each [^.]*\. )(If heads, [^.]+\.(?: This attack's damage isn't affected by [^.]+\.)?) Then,? (?!flip|if heads|if tails|shuffle)(\w)/g,(_,a,c)=>a+' If heads, '+c.toLowerCase())
    .replace(/For each heads, discard an? (\{\w\} )?Energy attached to this Pokémon or this attack does nothing\./,'For each heads, discard a $1Energy from this Pokémon.');
}
function normBase(text,name=''){
  let s0='';
  let s=String(text||'').replace(/, each with (\d+ HP or less),/g,' with $1').replace(/for each of your Benched ([^,.]+), you may search your deck for (an? [^.]+? card) and attach it to that [^.]+\./g,'you may search your deck for $2 for each of your Benched $1 and attach it to that Pokémon.').replace(/ you find there \(except (?:for )?([A-Z][^)]*)\)/g,' except $1 you find there').replace(/Discard all basic (\S+) Energy or all basic (\S+) Energy attached/g,'Choose all basic $1 Energy or all basic $2 Energy attached').replace(/<span[^>]*title="(\w+)"[^>]*>[^<]*<\/span>/g,(all,t)=>TYPE_CODE[t]?'{'+TYPE_CODE[t]+'}':all).replace(/<[^>]+>/g,'')
    .replace(/[’‘]/g,"'").replace(/[“”]/g,'"').replace(/\[([GRWLPFDMYNC])\]/g,'{$1}').replace(/\s+/g,' ').replace(/oppponent/g,'opponent')
    .replace(new RegExp('\\b(?:'+typeNames+')+(?= less| more)','g'),w=>w.match(new RegExp(typeNames,'g')).map(t=>'{'+TYPE_CODE[t]+'}').join('')).replace(new RegExp('\\b(?:'+typeNames+'){2,}(?= Energy)','g'),w=>w.match(new RegExp(typeNames,'g')).map(t=>'{'+TYPE_CODE[t]+'}').join(''))
    .replace(new RegExp('(\\b[A-Z][a-z]+ )?\\b('+typeNames+')(?= (?:Energy|Pokémon|Mega|type|Weakness|Resistance)\\b)','g'),(all,w,t)=>w&&/Energy/.test(s0=all)||w&&!/^(?:Basic|Special|An?|Each|All|Any|The|If|Attach|Discard|Move|Search|Put|Your|Benched|Active|Evolution|As|When|That|Choose|Both)$/.test(w.trim())?all:(w||'')+'{'+TYPE_CODE[t]+'}')
    .replace(/\((?:both yours and your opponent's|yours and your opponent's)\)/gi,'«both»').replace(/\(yours or your opponent's\)/gi,'«either»').replace(/\(in addition to this attack's cost\)/gi,'«extra»')
    .replace(/for each ([^.]+?) cards? in your discard pile\. Then, shuffle those (?:[\w{}]+ )?cards into your deck/gi,(_,w)=>'for each '+w+' card in your discard pile. Then, shuffle all '+w+' cards from your discard pile into your deck')
    .replace(/«extra», and if (?:it|this Pokémon) would be Knocked Out by damage from (?:an attack from your opponent's Pokémon|an opponent's attack) during (?:their|his or her|your opponent's) next turn, (?:it|this Pokémon) (?:is not|isn't)/g,"«extra», during your opponent's next turn, if this Pokémon would be Knocked Out by damage from an attack, it is not").replace(/(discard 2 of your opponent's Pokémon) instead/g,'$1 and all cards attached to them instead')
    .replace(/\{GX\}|\{VSTAR\}/g,'');
  s=s.replace(/ ?\((?:excluding|except for|except) (?!Pokémon that already)(?:any )?((?:[A-Z\u2019{]|cards? that|one)[^()]*)\)/g,' excluding $1')
    .replace(/ \(((?:If you (?:can't(?=[^()]*attack does nothing)|have no other)|If your opponent doesn't have|If you don't have|If the Defending Pokémon has the same|This attack does nothing if|If there is only 1 Defending)[^()]*(?:this attack does nothing|you can't use this card|in your discard pile)\.)\)/gi,(all,w)=>/effect of this attack|other Active/.test(w)&&!/Benched/.test(w)?all:' '+w.replace(/ or other Active Pokémon/,''))
    .replace(/If you have no other cards in your hand, you can't use this card\./,'This card needs another card in your hand.').replace(/ \((That Pokémon can't evolve this turn\.|You can't use this card during your first turn or on a Pokémon that was put into play this turn\.)\)/g,' $1');
  s=s.replace(/^(.+?) This attack does nothing if (you don't have [^.]+ in your discard pile)\./s,'If $2, this attack does nothing. $1').replace(/^(.+?) (If you don't have \d+ [^.]+ in your discard pile, this attack does nothing\.)/s,'$2 $1').replace(/^If you don't have (\d+) (?!or more)/,"If you don't have $1 or more ");
  s=s.replace(/^(.+?) ?You can't use this card during your first turn or on a Pokémon that was put into play this turn\./s,'Choose only Pokémon that were already in play. $1');
  for(let k=0;k<3;k++)s=s.replace(/ ?\([^()]*\)/g,'');
  // Cartas antigas chamam o próprio Pokémon pelo nome.
  if(name&&!/this Pokémon/i.test(s))for(const n of [name,name.replace(/ (?:ex|EX|GX|LV\.X|δ|V|VMAX|VSTAR|BREAK|☆|Star)$/,'')]){
    const own=n.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
    s=s.replace(new RegExp("(^|\\. |, |attached to |from |to |on |by |of |for |and |if |unless |then |may |make |with |while |when |as long as )"+own+"(?=$|[.,]|'s (?:Retreat|attack|remaining)| (?:does|is|can't|has|and|takes|in order|to|evolved|also|into|with|would|was|during|from|on|by)\\b)",'gi'),'$1this Pokémon').replace(new RegExp('\\b(put|shuffle|return|discard) '+own+'(?= and all)','gi'),'$1 this Pokémon').replace(/\bthis Pokémon(?=,? and [A-Z]\w+(?: ex)? (?:from your hand|and put))/g,n);
  }
  s=s.replace(/\u200b/g,'');
  s=s.replace(/\bhis or her\b|\bhis\b/g,'their').replace(/\bthe Defending Pokémon\b/gi,"your opponent's Active Pokémon");
  for(const [p,to] of OLD)s=s.replace(p,to);
  s=s.replace(/\.,/g,',').replace(/(\."? )([a-z])/g,(_,a,b)=>a+b.toUpperCase()).replace(/^[a-z]/,w=>w.toUpperCase());
  s=s.replace(/\bthe opponent's (Pokémon|Active|Benched|Basic|Evolution|\{)/g,'opposing $1').replace(/Once during your first turn, (?:if (.+?), )?you may/g,(_,c)=>'Once during your turn, if '+(c?c+', and if ':'')+"it's your first turn, you may").replace(/If you (?:use|used) this Ability, /g,'')
    .replace(/\b(up to \d+|\d+|any number|an?) of (?:them|those cards)\b(?= (?:into|onto|in |on |back|and )|\.)/g,(_,n)=>(/^any/.test(n)?'any number of':n)+' cards you find there').replace(/, reveal ([^.]+? you find there),? and put (?:it|them) into your hand/g,' and put $1 into your hand')
    .replace(/([A-Z{][^.]*?) you find there (that (?:has|have) [^.,]+)/g,'$1 $2 you find there').replace(/\ban? ([^,.]+?), an? ([^,.]+?), or 1 of each/g,'up to 1 $1 and up to 1 $2')
    .replace(/(damage from(?: and effects of)? attacks|effects of attacks) done to ([^.,]+?) by ((?:your opponent's |Pokémon)[^.]+)/g,'$1 from $3 done to $2').replace(/the attacks it uses do/g,'attacks used by this Pokémon do')
    .replace(/Heal (\d+) damage and remove an? Special Conditions? from ([^.]+)\./g,'Heal $1 damage from $2, and it recovers from all Special Conditions.').replace(/and have it recover from an? Special Condition/g,', and it recovers from all Special Conditions')
    .replace(/Choose 1 of your opponent's Pokémon (\d+) times\. For each time you chose a Pokémon, do (\d+) damage to it\./g,"This attack does $2 damage to your opponent's Pokémon $1 times.").replace(/Choose (up to \d+ Pokémon Tools) attached to Pokémon «either» and discard them/g,'Discard $1 from each Pokémon «both»')
    .replace(/Reveal (.+?) in your hand and put (?:it|them) into your deck/g,'Put $1 from your hand into your deck').replace(/Before drawing cards, you may/g,'You may').replace(/ This card can't be put into your hand or deck from the discard pile\./g,'').replace(/\bboth your Active Pokémon/g,'your Active Pokémon');
  s=s.replace(/(If your opponent's Active Pokémon (?:is|has) [^.]+?, )it can't /g,"$1your opponent's Active Pokémon can't ");
  if(name)s=s.replace(new RegExp('\\bthis '+name.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'\\b','g'),'this Pokémon');
  return s.replace(/\bhis or her\b|\bhis\b/g,'their').replace(/\bthe Defending Pokémon\b/gi,"your opponent's Active Pokémon").replace(/\bPlace(?=[sd]? .*?damage counter)/g,'Put').replace(/\bplace(?=[sd]? .*?damage counter)/g,'put')
    .replace(/\bputd\b/g,'put').replace(/^Does /,'This attack does ').replace(/\. Does /g,'. This attack does ')
    .replace(/Energy cards? attached to/g,'Energy attached to').replace(/\bremove (\d+) damage counters? from\b/gi,(_,n)=>'heal '+n*10+' damage from').replace(/\bremove all damage counters from\b/gi,'heal all damage from')
    .replace(/,? reveal (?:it|them|that card|those cards),(?: and)?/gi,',').replace(/\b(?:show|reveal) (?:it|them) to your opponent,? and /gi,'')
    .replace(/Active Pokémon that's/g,'Active Pokémon that is').replace(/ during Pokémon Checkup or between turns/g,' between turns').replace(/,? shuffle your deck afterward/gi,'. Shuffle your deck').replace(/\.\./g,'.')
    .replace(/Search your deck and choose /gi,'Search your deck for ')
    .replace(/(Discard \d+ [^.]+? from your hand), and ([^.]+)\. (If you can't discard \d+ cards in this way, this attack does nothing\.)/g,(_,a,b,c)=>a+'. '+c+' '+b[0].toUpperCase()+b.slice(1)+'.')
    .replace(/If heads, choose 1 of (your opponent's (?:Benched )?Pokémon)\. Shuffle that Pokémon and all (?:attached cards|cards attached to it) into their deck/g,'If heads, shuffle 1 of $1 and all cards attached to it into their deck')
    .replace(/(Choose 1 of your opponent's (?:Benched )?Pokémon\. This attack does \d+ damage)(?= for each (?![^.]* to that Pokémon\.)[^.]*that Pokémon(?:'s Retreat Cost)?\.)/g,'$1 to that Pokémon')
    .replace(/(Choose 1 of your opponent's Pokémon\. This attack does \d+ damage to that Pokémon\. If that Pokémon [^.]+?, this attack does )(\d+) damage(?: plus (\d+) more damage| instead)\./g,(_,a,b,c)=>a+(+b+ +(c||0))+' damage to that Pokémon instead.')
    .replace(/If heads, choose 1 of (your opponent's (?:Benched )?Pokémon)\. This attack does (\d+) damage to that Pokémon/g,'If heads, this attack does $2 damage to 1 of $1')
    .replace(/(For each heads, choose a random card from your opponent's hand)\. Your opponent reveals (?:those cards|that card) and shuffles (?:them|it) into their deck/g,'$1, and your opponent reveals that card and shuffles it into their deck')
    .replace(/(This attack does \d+ damage) to your opponent's Active Pokémon( for each (?:heads|tails))/g,'$1$2')
    .replace(/(You may discard any number of [^.]+?), and (this attack does \d+ damage for each)/g,(_,a,b)=>a+'. T'+b.slice(1))
    .replace(/This attack does (\d+) damage times the (?:amount|number) of ([^.]+?) attached to (1 of your opponent's [^.]+?) to that Pokémon/g,'This attack does $1 damage to $3 for each $2 attached to that Pokémon').replace(/ you find there(?=,? and| onto| into| to)/g,' you find there').replace(/\s+/g,' ').replace(/ ,/g,',').trim();
}
const count=w=>/^an?$|^another$|^one$/i.test(w)?1:Number(w);
// "up to 3", "any number of", "2", "all" -> [mínimo, máximo]
function span(w){
  const s=w.trim().toLowerCase();let m;
  if(/^(?:any (?:number|amount)(?: of)?|as many(?: of)?)$/.test(s))return [0,99];
  if(/^(?:all|both|all of the)$/.test(s))return [99,99];
  if(m=s.match(/^up to (\d+|an?)(?: of)?$/))return [0,count(m[1])];
  if(/^(?:an?|another|one|\d+|\d+ other)$/.test(s))return [count(s.replace(' other','')),count(s.replace(' other',''))];
  return null;
}
const stadiumName=()=>S.stadium.replace(/ \([\w.-]+\)$/,'');
const QTY='(?:up to )?(?:an?|another|\\d+)(?: other)?|any (?:number|amount) of|as many|all|both';
// ---- Estado ----
const toolFx={};
const toolOf=b=>b?.tool&&!auras('noTools').length?b.tool.n:'';
const sideOf=b=>S.ps.findIndex(p=>p.b.includes(b));
const unitOf=b=>{const i=sideOf(b);return {i,j:i<0?-1:S.ps[i].b.indexOf(b),b};};
const context=(i,b,more={})=>({i,p:S.ps[i],q:S.ps[1-i],b,n:0,got:[],did:false,last:null,flags:{},get v(){return this.q.b[0]},...more});
const contextOf=(i,b,more)=>{const x=context(i,b);return Object.defineProperties(x,{v:{get(){return this.q.b[0]},configurable:true},...Object.getOwnPropertyDescriptors(more||{})});};
const unitsOf=(p,f=()=>true)=>p.b.flatMap((b,j)=>b&&f(b,j)?[{i:S.ps.indexOf(p),j,b}]:[]);
const benched=(p,f=()=>true)=>unitsOf(p,(b,j)=>j>0&&f(b));
const inPlay=()=>S.ps.flatMap(p=>unitsOf(p));
// Efeitos contínuos que valem agora: habilidades, Ferramentas, Energias especiais e o Estádio.
const abilityAuras=b=>b.c.abil?.auras||[];
function silenced(b){
  const me=unitOf(b);if(me.i<0)return false;
  for(const p of S.ps)for(const o of p.b)if(o)for(const e of abilityAuras(o))if(e.type==='mute'&&o!==b&&(!e.cond||e.cond(contextOf(sideOf(o),o)))&&e.test(me,contextOf(sideOf(o),o)))return true;
  for(const e of S.timed||[])if(e.type==='mute'&&e.round===S.round&&e.test(me,contextOf(e.i,e.self||b)))return true;
  for(const e of trainerSim[S.stadium]?.auras||[])if(e.type==='mute'&&e.test(me,contextOf(me.i,b)))return true;
  for(const p of S.ps){const a=p.b[0],r=a?.tool&&toolFx[a.tool.n];for(const e of r?.auras||[])if(e.type==='mute'&&(!r.fits||r.fits(a.c,a))){const x=contextOf(sideOf(a),a);if((!e.cond||e.cond(x))&&e.test(me,x))return true;}}
  return false;
}
const power=b=>b&&!silenced(b)?b.c.ability:'';
const abil=b=>b&&!silenced(b)&&b.c.abil||{};
const toolRule=b=>{const r=toolFx[toolOf(b)];return r&&(!r.fits||r.fits(b.c,b))?r:{};};
// Uma regra pode depender dela mesma ("Pokémon {D}" numa Ferramenta que muda o tipo): na volta, vale o que está impresso.
const asking=new Set();
const guarded=(key,none,f)=>{if(asking.has(key))return none;asking.add(key);try{return f();}finally{asking.delete(key);}};
const auras=type=>guarded(type,[],()=>listAuras(type));
const shaded=u=>auras('shade').some(({e,x})=>e.test(u,x));
function listAuras(type){
  const out=[],add=(list,i,b,from,card)=>{for(const e of list||[])if(e.type===type){const x=contextOf(i,b,{from,card});if(!e.cond||e.cond(x))out.push({e,x});}};
  S.ps.forEach((p,i)=>p.b.forEach(b=>{
    if(!b)return;
    if(type==='mute')return;
    if(abilityAuras(b).length&&!silenced(b))add(abilityAuras(b),i,b,'ability');
    else if(b.c.ability&&namedAuras[b.c.ability]&&!silenced(b))add(namedAuras[b.c.ability],i,b,'ability');
    if(b.tool&&type!=='noTools'&&toolFx[b.tool.n]?.auras&&toolOf(b))add(toolRule(b).auras,i,b,'tool',b.tool);
    for(const c of b.en)if(c.special){const r=energyRule(c);if(r.auras&&(!r.fits||r.fits(b.c,b)))add(r.auras,i,b,'energy',c);}
  }));
  for(const e of trainerSim[S.stadium]?.auras||[])if(e.type===type){const who=e.face==null?S.t:e.face?1-S.stadiumUp:S.stadiumUp,x=contextOf(who,S.ps[who].b[0],{from:'stadium'});if(!e.cond||e.cond(x))out.push({e:e.test&&type!=='shade'?{...e,test:(u,o)=>!shaded(u)&&e.test(u,o)}:e,x});}
  for(const e of S.timed||[])if(e.type===type&&(e.round===S.round||e.round===Infinity)){const x=contextOf(e.i,e.self||e.b||S.ps[e.i].b[0],{from:'timed'});if(!e.b||sideOf(e.b)>=0)out.push({e,x});}
  return out;
}
const value=(e,x,u)=>typeof e.n==='function'?e.n(x,u):e.n;
const total=(type,b)=>guarded('total '+type,0,()=>{const u=unitOf(b),seen=new Set();return u.i<0?0:auras(type).reduce((s,{e,x})=>{if(!e.test(u,x)||e.once&&seen.has(e.once))return s;if(e.once)seen.add(e.once);return s+value(e,x,u);},0);});
const any=(type,b)=>guarded('any '+type,false,()=>{const u=unitOf(b);return u.i>=0&&auras(type).some(({e,x})=>e.test(u,x));});
const hpOf=b=>Math.max(10,b.c.h+total('hp',b));
const left=b=>hpOf(b)-b.dmg;
const mark=b=>b.mark||={};
const now=(b,flag)=>b.mark?.[flag]===S.round;
const timed=(b,flag)=>b.mark?.[flag]?.[1]===S.round?b.mark[flag][0]:0;
// Sair do ativo ou evoluir limpa condições, marcas e efeitos presos ao Pokémon.
const clean=(b,evolving)=>{
  const kept=evolving?auras('keep').filter(({e,x})=>e.test(unitOf(b),x)&&conditionsOf(b).includes(e.kind)).map(({e})=>e.kind):[];
  Object.assign(b,{block:0,mark:{},confused:0,cond:kept.includes(b.cond)?b.cond:'',poison:kept.includes('Envenenado')?b.poison:0,burn:kept.includes('Queimado')});
  S.timed=(S.timed||[]).filter(e=>e.b!==b);
};
const conditionsOf=b=>[b.cond,b.poison?'Envenenado':'',b.burn?'Queimado':''].filter(Boolean);
// ---- Condições na ficha: o que está valendo neste Pokémon agora e o que cada coisa faz. ----
// De onde veio um efeito passageiro: o texto do golpe, da habilidade ou do Treinador já diz o que ele faz.
const sourceOf=x=>x.at?{n:x.at.n,text:attackText[x.at.fx]?.[1]||x.at.eff}
  :x.src==='ability'?{n:x.b.c.ability,text:x.b.c.abilityText||abilityText[x.b.c.ability]}
  :x.c?{n:x.c.n,text:trainerText[x.c.n]}:null;
const standing={noRetreat:'Não pode recuar',noAttack:'Não pode atacar',noHeal:'Não pode ser curado',noEvolve:'Não pode evoluir'};
function conditionNotes(b){
  const u=unitOf(b),out=[],add=(title,text)=>{if(!out.some(x=>x[0]===title))out.push([title,text]);},m=b.mark||{};if(u.i<0)return out;
  const turnOf=round=>round===S.round?'Neste turno':'No próximo turno de '+names[(round-S.round)%2?1-S.t:S.t],live=x=>x?.[1]>=S.round;
  if(b.poison)add('Envenenado','Recebe '+10*b.poison+' de dano entre um turno e outro.');
  if(b.burn)add('Queimado','Recebe 20 de dano entre um turno e outro. Depois joga uma moeda: se der cara, se cura.');
  if(b.cond==='Adormecido')add('Adormecido','Não pode atacar nem recuar. Entre um turno e outro joga '+(any('deep',b)?'2 moedas: só acorda com duas caras.':'uma moeda: se der cara, acorda.'));
  if(b.cond==='Paralisado')add('Paralisado','Não pode atacar nem recuar. Passa sozinho no fim do turno de '+names[u.i]+'.');
  if(b.cond==='Confuso')add('Confuso','Ao atacar, joga uma moeda: se der coroa, o ataque falha e ele recebe '+10*(b.confused||3)+' de dano. Pode recuar.');
  if(out.length)out.push(['','Evoluir ou sair do lugar de ativo também cura.']);
  const wait=b.block-S.ps[u.i].turn;
  if(wait===1||wait===0&&S.t===u.i)add('Não pode atacar',turnOf(S.round+(!wait?0:S.t===u.i?2:1))+', este Pokémon não ataca.');
  for(const n of b.never||[])add('Sem usar '+show(n),'Não pode usar este ataque de novo enquanto estiver em jogo.');
  if(live(m.ban))add('Sem usar '+show(m.ban[0]),m.ban[1]===Infinity?'Não pode usar este ataque de novo enquanto não sair do lugar de ativo.':turnOf(m.ban[1])+', não pode usar este ataque.');
  if(live(m.stronger))add(show(m.stronger[0])+' mais forte',turnOf(m.stronger[1])+', este ataque '+(m.stronger[2]!=null?'tem '+m.stronger[2]+' de dano base.':'causa '+m.stronger[3]+' de dano a mais.'));
  if(live(m.doom))add('Marcado',(m.doom[0]>=9999?'Será nocauteado':'Vai receber '+m.doom[0]+' de dano')+' no fim do turno de '+names[(m.doom[1]-S.round)%2?1-S.t:S.t]+'.');
  if(m.vanish>=S.round)add('Marcado para sair','Será descartado com todas as cartas ligadas no fim do turno de '+names[(m.vanish-S.round)%2?1-S.t:S.t]+'.');
  if(live(m.extra))add('Prêmio a mais',turnOf(m.extra[1])+', se ele for nocauteado, são '+m.extra[0]+' prêmio(s) a mais.');
  if(live(m.shaky))add('Ataque incerto',turnOf(m.shaky[1])+', ao atacar joga '+(m.shaky[0]>1?'2 moedas: o ataque só sai com duas caras.':'uma moeda: se der coroa, o ataque não sai.'));
  for(const e of S.timed||[])if(e.cause&&e.test&&e.round>=S.round&&(!e.b||sideOf(e.b)>=0)&&e.test(u,contextOf(e.i,e.self||e.b||S.ps[e.i].b[0],{from:'timed'})))add('Efeito de '+show(e.cause.n),pt(e.cause.text)||'');
  for(const type in standing)for(const {e,x} of auras(type))if(x.from!=='timed'&&e.test(u,x))add(standing[type],'Enquanto '+show(x.from==='ability'?x.b.c.ability:x.from==='stadium'?S.stadium:x.card.n)+' estiver valendo.');
  return out;
}
function conditionsHTML(c){
  const b=(S.ps||[]).flatMap(p=>p.b||[]).find(b=>b?.c===c),notes=b?conditionNotes(b):[];
  return notes.length?'<section class="conds" aria-label="Condições agora"><h3>Condições agora</h3>'+notes.map(([title,text])=>'<p>'+(title?'<strong>'+escapeCardText(title)+'</strong> ':'')+escapeCardText(text)+'</p>').join('')+'</section>':'';
}
const typesOf=b=>guarded('typesOf',[b.c.t],()=>{const t=auras('types').find(({e,x})=>e.test(unitOf(b),x));return t?value(t.e,t.x):[b.c.t];});
// ---- Energia: cada carta vira uma ou mais unidades, e cada unidade serve para alguns tipos ----
const ANY='*';
function energyUnits(e,b){
  if(!e.special){const twice=auras('double').some(({e:r,x})=>r.test(unitOf(b),x)&&r.t===e.t);return twice?[[e.t],[e.t]]:[[e.t]];}
  const r=energyRule(e),units=r.gives?r.gives(b,e):[['Incolor']],flat=auras('plainEnergy');
  return flat.some(({e:a})=>a.all||units.length>1)?[['Incolor']]:units;
}
// "Toda Energia ligada conta como {R}": a unidade passa a servir também para esse tipo.
const painted=(list,b)=>{const t=auras('paint').find(({e,x})=>e.test(unitOf(b),x));if(!t)return list;const plain=t.e.basic?b.en.flatMap(e=>energyUnits(e,b).map(()=>!e.special)):null;return list.map((u,k)=>u===ANY||plain&&!plain[k]?u:[...u,t.e.t]);};
const energyOn=b=>b?painted(b.en.flatMap(e=>energyUnits(e,b)),b):[];
const serves=(unit,t)=>unit===ANY||unit.includes(t)||unit.includes(ANY);
const energyCount=(b,t)=>energyOn(b).filter(u=>!t||serves(u,t)).length;
// shortcut: a base não traz os selos Futuro e Antigo; vale o nome, menos nas coleções sem selo. Trocar se a base passar a trazer.
const futureName=/^(Iron (Treads|Bundle|Hands|Jugulis|Moth|Thorns|Valiant|Leaves|Boulder|Crown)|Miraidon)( ex)?$/,ancientName=/^(Great Tusk|Scream Tail|Brute Bonnet|Flutter Mane|Slither Wing|Sandy Shocks|Roaring Moon|Walking Wake|Gouging Fire|Raging Bolt|Koraidon)( ex)?$/;
const futureTrainer=/^(Future Booster Energy Capsule|Professor Turo's Scenario|Techno Radar|Reboot Pod)$/,ancientTrainer=/^(Ancient Booster Energy Capsule|Professor Sada's Vitality|Explorer's Guidance|Awakening Drum)$/;
const printed=c=>customCards[c.n]?.tcg||'';
// Selos que o nome não mostra (Single/Rapid/Fusion Strike e Team Plasma), pelo número da carta. Fonte: PokemonTCG/pokemon-tcg-data.
const seals={"P":"bw10-100 bw10-11 bw10-13 bw10-19 bw10-2 bw10-22 bw10-23 bw10-24 bw10-33 bw10-61 bw10-65 bw10-66 bw10-74 bw10-76 bw10-77 bw10-8 bw10-86 bw10-91 bw10-92 bw10-93 bw10-97 bw10-99 bw11-102 bw8-101 bw8-108 bw8-112 bw8-113 bw8-114 bw8-118 bw8-119 bw8-123 bw8-124 bw8-125 bw8-127 bw8-13 bw8-132 bw8-134 bw8-135 bw8-14 bw8-17 bw8-25 bw8-3 bw8-33 bw8-39 bw8-41 bw8-46 bw8-48 bw8-49 bw8-55 bw8-58 bw8-62 bw8-66 bw8-67 bw8-70 bw8-84 bw8-86 bw8-87 bw8-90 bw8-91 bw8-92 bw8-94 bw9-100 bw9-101 bw9-102 bw9-104 bw9-105 bw9-106 bw9-109 bw9-11 bw9-110 bw9-111 bw9-114 bw9-115 bw9-12 bw9-13 bw9-16 bw9-20 bw9-23 bw9-26 bw9-29 bw9-30 bw9-31 bw9-34 bw9-38 bw9-46 bw9-48 bw9-49 bw9-52 bw9-53 bw9-56 bw9-57 bw9-64 bw9-66 bw9-67 bw9-70 bw9-73 bw9-74 bw9-78 bw9-79 bw9-88 bw9-98 bwp-BW51 bwp-BW73 bwp-BW74 bwp-BW75 bwp-BW76 bwp-BW79 bwp-BW80 bwp-BW81 bwp-BW82 bwp-BW83 bwp-BW84 bwp-BW86","F":"swsh10-049 swsh11tg-TG30 swsh12.5-060 swsh12.5-147 swsh12.5gg-GG04 swsh12.5gg-GG09 swsh12.5gg-GG12 swsh12.5gg-GG20 swsh12.5gg-GG53 swsh8-106 swsh8-108 swsh8-113 swsh8-114 swsh8-120 swsh8-124 swsh8-128 swsh8-129 swsh8-13 swsh8-130 swsh8-14 swsh8-185 swsh8-193 swsh8-194 swsh8-209 swsh8-227 swsh8-230 swsh8-231 swsh8-233 swsh8-236 swsh8-244 swsh8-250 swsh8-251 swsh8-253 swsh8-254 swsh8-255 swsh8-258 swsh8-260 swsh8-268 swsh8-269 swsh8-273 swsh8-275 swsh8-281 swsh8-42 swsh8-65 swsh8-66 swsh8-67 swsh9-044 swshp-SWSH168 swshp-SWSH170 swshp-SWSH171 swshp-SWSH176 swshp-SWSH209 swshp-SWSH210","S":"swsh10tg-TG01 swsh11tg-TG07 swsh12.5-103 swsh12.5-104 swsh12.5gg-GG12 swsh12tg-TG07 swsh12tg-TG21 swsh12tg-TG30 swsh5-100 swsh5-121 swsh5-133 swsh5-134 swsh5-137 swsh5-139 swsh5-141 swsh5-150 swsh5-151 swsh5-154 swsh5-155 swsh5-158 swsh5-160 swsh5-163 swsh5-167 swsh5-168 swsh5-172 swsh5-177 swsh5-179 swsh5-183 swsh5-23 swsh5-24 swsh5-25 swsh5-66 swsh5-67 swsh5-84 swsh5-85 swsh5-86 swsh5-95 swsh5-96 swsh5-97 swsh6-1 swsh6-10 swsh6-100 swsh6-101 swsh6-102 swsh6-108 swsh6-115 swsh6-124 swsh6-125 swsh6-139 swsh6-144 swsh6-154 swsh6-156 swsh6-157 swsh6-162 swsh6-178 swsh6-179 swsh6-184 swsh6-185 swsh6-191 swsh6-193 swsh6-2 swsh6-207 swsh6-209 swsh6-215 swsh6-216 swsh6-229 swsh6-230 swsh6-25 swsh6-26 swsh6-27 swsh6-28 swsh6-3 swsh6-6 swsh6-62 swsh6-63 swsh6-78 swsh6-79 swsh6-86 swsh6-87 swsh6-9 swsh6-99 swsh7-1 swsh7-112 swsh7-122 swsh7-123 swsh7-129 swsh7-130 swsh7-131 swsh7-158 swsh7-169 swsh7-18 swsh7-181 swsh7-182 swsh7-188 swsh7-189 swsh7-19 swsh7-197 swsh7-198 swsh7-214 swsh7-215 swsh7-219 swsh7-220 swsh7-66 swsh7-70 swsh7-81 swsh7-94 swsh7-95 swsh8-120 swsh8-142 swsh8-143 swsh8-156 swsh8-157 swsh8-175 swsh8-176 swsh8-177 swsh8-178 swsh8-179 swsh8-182 swsh8-188 swsh8-189 swsh8-191 swsh8-192 swsh8-271 swsh8-44 swsh8-45 swsh8-6 swsh8-87 swsh8-88 swsh9tg-TG10 swsh9tg-TG18 swsh9tg-TG19 swsh9tg-TG22 swsh9tg-TG23 swsh9tg-TG28 swsh9tg-TG29 swshp-SWSH090 swshp-SWSH106 swshp-SWSH109 swshp-SWSH112 swshp-SWSH119 swshp-SWSH149 swshp-SWSH170 swshp-SWSH172 swshp-SWSH179 swshp-SWSH180 swshp-SWSH203 swshp-SWSH278","R":"swsh10tg-TG07 swsh12.5-039 swsh12.5-041 swsh12.5-043 swsh12.5-100 swsh12.5-101 swsh12.5-102 swsh12.5gg-GG12 swsh12tg-TG06 swsh12tg-TG08 swsh12tg-TG14 swsh12tg-TG15 swsh12tg-TG16 swsh12tg-TG20 swsh12tg-TG29 swsh5-127 swsh5-128 swsh5-131 swsh5-132 swsh5-138 swsh5-140 swsh5-145 swsh5-146 swsh5-152 swsh5-153 swsh5-162 swsh5-169 swsh5-170 swsh5-174 swsh5-176 swsh5-178 swsh5-182 swsh5-36 swsh5-37 swsh5-40 swsh5-46 swsh5-47 swsh5-48 swsh5-76 swsh5-77 swsh5-83 swsh5-87 swsh5-88 swsh5-9 swsh6-112 swsh6-113 swsh6-120 swsh6-122 swsh6-131 swsh6-136 swsh6-151 swsh6-153 swsh6-159 swsh6-16 swsh6-161 swsh6-165 swsh6-166 swsh6-17 swsh6-18 swsh6-181 swsh6-188 swsh6-198 swsh6-20 swsh6-200 swsh6-201 swsh6-208 swsh6-21 swsh6-212 swsh6-221 swsh6-225 swsh6-226 swsh6-30 swsh6-31 swsh6-40 swsh6-41 swsh6-42 swsh6-43 swsh6-44 swsh6-50 swsh6-51 swsh6-53 swsh6-69 swsh6-70 swsh6-76 swsh6-77 swsh6-88 swsh7-110 swsh7-111 swsh7-118 swsh7-153 swsh7-172 swsh7-183 swsh7-184 swsh7-185 swsh7-186 swsh7-193 swsh7-194 swsh7-2 swsh7-211 swsh7-212 swsh7-217 swsh7-218 swsh7-227 swsh7-3 swsh7-30 swsh7-37 swsh7-38 swsh7-4 swsh7-46 swsh7-71 swsh7-72 swsh7-73 swsh7-74 swsh7-75 swsh7-80 swsh7-83 swsh8-120 swsh8-201 swsh8-204 swsh8-212 swsh8-213 swsh8-216 swsh8-22 swsh8-23 swsh8-266 swsh8-47 swsh8-48 swsh8-50 swsh8-51 swsh8-52 swsh8-53 swsh8-54 swsh8-70 swsh8-78 swsh8-79 swsh8-89 swsh8-90 swsh9tg-TG03 swsh9tg-TG14 swsh9tg-TG15 swsh9tg-TG20 swsh9tg-TG21 swsh9tg-TG27 swsh9tg-TG30 swshp-SWSH089 swshp-SWSH107 swshp-SWSH108 swshp-SWSH113 swshp-SWSH115 swshp-SWSH147 swshp-SWSH150 swshp-SWSH170 swshp-SWSH173 swshp-SWSH181 swshp-SWSH182 swshp-SWSH202 swshp-SWSH277 swshp-SWSH279"};
for(const k in seals)seals[k]=new Set(seals[k].split(' '));
const sealed=(c,k)=>seals[k].has((customCards[c.n]||skins[c.art||c.n])?.tcg);
const tagged=(c,tag)=>c.k==='P'?(tag==='future'?futureName:ancientName).test(evoName(c))&&!/^(sv01|sv02|svp)-/.test(printed(c)):(tag==='future'?futureTrainer:ancientTrainer).test(evoName(c));
const isItem=c=>c.k==='T'&&!c.sup&&!toolsInGame.includes(c.n)&&!stadiums.includes(c.n);
const ruleBox=c=>c.prize>1||/ (ex|EX|GX|V|VMAX|VSTAR|V-UNION)( δ)?$|^Radiant |◇/.test(evoName(c));
const has=(c,b)=>!!(b?b.c.ability:c.ability);
const kindOf={'trainer':c=>c.k==='T','supporter':c=>c.k==='T'&&!!c.sup,'stadium':c=>c.k==='T'&&stadiums.includes(c.n),'pokémon tool':c=>c.k==='T'&&toolsInGame.includes(c.n),'tool':c=>c.k==='T'&&toolsInGame.includes(c.n),'item':isItem,'energy':c=>c.k==='E','pokémon':c=>c.k==='P'};
// Finais de frase que limitam a carta ou o Pokémon em jogo.
const tails=[
  [/ (?:that|and) (?:has|have) any damage counters on (?:it|them)$/i,()=>(c,b)=>!!b&&b.dmg>0],
  [/ with any damage counters on (?:it|them)$/i,()=>(c,b)=>!!b&&b.dmg>0],
  [/ (?:that|and) (?:has|have) exactly (\d+) damage counters on (?:it|them)$/i,([n])=>(c,b)=>!!b&&b.dmg===n*10],
  [/ (?:that|and) (?:has|have) (\d+) (or more|or fewer|or less) damage counters on (?:it|them)$/i,([n,w])=>(c,b)=>!!b&&(/more/.test(w)?b.dmg>=n*10:b.dmg<=n*10)],
  [/ that (?:doesn't|don't) have any damage counters on (?:it|them)$/i,()=>(c,b)=>!b||!b.dmg],
  [/ that (?:isn't|aren't|is not) (?:an? )?(.+)$/i,([w])=>{const f=filterOf(w);return f&&((c,b)=>!f(c,b));}],
  [/ that (?:has|have) at least (\d+) (\{\w\} )?Energy attached(?: to (?:it|them))?$/i,([n,t])=>(c,b)=>!!b&&energyCount(b,t&&LETTER[t[1]])>=n],
  [/ that (?:has|have) no damage counters on (?:it|them)$/i,()=>(c,b)=>!b||!b.dmg],
  [/ that (?:has|have) (?:an Ability|any Abilities)$/i,()=>(c,b)=>has(c,b)],
  [/ that (?:has|have) no Abilit(?:y|ies)$/i,()=>(c,b)=>!has(c,b)],
  [/ that (?:has|have) (?:any |an? )?(\{\w\} |Special |Basic )?Energy attached(?: to (?:it|them))?$/i,([w])=>(c,b)=>!!b&&b.en.some(e=>!w||(/Special/i.test(w)?e.special:/Basic/i.test(w)?!e.special:energyUnits(e,b).some(u=>serves(u,LETTER[w[1]]))))],
  [/ that (?:has|have) (\d+) (or more|or less|or fewer) (\{\w\} )?Energy attached(?: to (?:it|them))?$/i,([n,w,t])=>(c,b)=>{const k=b?energyCount(b,t&&LETTER[t[1]]):0;return /more/.test(w)?k>=n:k<=n;}],
  [/ that (?:has|have) (?:an?|any) (.+?) (?:card )?attached(?: to (?:it|them))?$/i,([w])=>{const f=filterOf(w);return f&&((c,b)=>!!b&&[...b.en,...(b.tool?[b.tool]:[])].some(k=>f(k)));}],
  [/ that (?:has|have) the (.+?) Ability$/i,([w])=>c=>c.ability===w],
  [/ that (?:has|have) the (.+?) attack$/i,([w])=>c=>(c.att||[]).some(a=>a.n===w)],
  [/ (?:that (?:has|have)|with) ("?[^"]+"?(?:(?:, or |, | or )"[^"]+")*) in (?:its|their|the) names?$/i,([w])=>c=>w.split(/" or "|", (?:or )?"|,? or /).some(n=>evoName(c).includes(n.replace(/"/g,'')))],
  [/ that (?:doesn't|don't|does not|do not) have a Rule Box$/i,()=>c=>!ruleBox(c)],
  [/ (?:with|that (?:has|have)) a Rule Box$/i,()=>c=>ruleBox(c)],
  [/ that (?:has|have) no Retreat Cost$/i,()=>(c,b)=>b?!retreatCost(b):!c.ret],
  [/ (?:with|that (?:has|have)) (\d+) HP or less remaining$/i,([n])=>(c,b)=>!!b&&left(b)<=n],
  [/ (?:with|that (?:has|have)) (\d+) HP or less$/i,([n])=>c=>c.h<=n],
  [/ (?:with|that (?:has|have)) (\d+) or less remaining HP$/i,([n])=>(c,b)=>!!b&&left(b)<=n],
  [/ that (?:has|have) a maximum HP of (\d+)$/i,([n])=>(c,b)=>b?hpOf(b)<=n:c.h<=n],
  [/ with \{(\w)\} (Resistance|Weakness)$/i,([t,w])=>c=>(/Res/i.test(w)?c.resist:c.weak)===LETTER[t]],
  [/ (?:with|that (?:has|have)) a Retreat Cost of (?:exactly )?(\d)( or more)?$/i,([n,w])=>c=>w?c.ret>=n:c.ret===Number(n)],
  [/ that (?:evolves|evolve) from (.+)$/i,([w])=>/^this|^that|^1 of|^your|^it$/i.test(w)?null:c=>lineName(c.prev)===lineName(w)],
  [/,? except (?:any |for (?:any )?)?(.+)$/i,([w])=>{const f=filterOf(w);return f&&((c,b)=>!f(c,b));}],
  [/ (?:other than|excluding) (?:any )?(.+)$/i,([w])=>{const f=filterOf(w);return f&&((c,b)=>!f(c,b));}],
  [/ in play$/i,()=>()=>true],
  [/ that has δ on its card$/i,()=>c=>/ δ$/.test(evoName(c))]
];
const heads=[
  [/^(?:other|new) /i,()=>()=>true],
  [/^basic /i,()=>c=>c.k==='E'?!c.special:c.k==='P'&&!c.stage],[/^special /i,()=>c=>!!c.special],
  [/^(?:evolution|evolved) /i,()=>(c,b)=>b?b.stack.length>1||c.stage>0:c.stage>0],[/^unevolved /i,()=>(c,b)=>!c.stage],
  [/^stage ([12]) /i,([n])=>c=>c.stage===Number(n)],
  [/^non-\{(\w)\} /i,([t])=>(c,b)=>!(b?typesOf(b):[c.t]).includes(LETTER[t.toUpperCase()])],
  [/^(\{\w\}(?:(?:, (?:and |or )?| (?:and|or|and\/or) )\{\w\})*) /i,([w])=>{const want=[...w.matchAll(/\{(\w)\}/g)].map(m=>LETTER[m[1].toUpperCase()]);return (c,b)=>c.k==='E'?!c.special&&want.includes(c.t):(b?typesOf(b):[c.t]).some(t=>want.includes(t));}],
  [/^(future|ancient) /i,([t])=>c=>tagged(c,t.toLowerCase())],[/^tera /i,()=>c=>!!c.tera],[/^mega evolution /i,()=>c=>/^(?:Mega|M|Primal) /.test(evoName(c))&&c.prize>1],
  [new RegExp('^('+statusWord+') ','i'),([w])=>(c,b)=>!!b&&conditionsOf(b).includes(STATUS[w.toLowerCase()])],
  [/^(single|rapid|fusion) strike (?=Pokémon|cards?\b)/i,([w])=>c=>sealed(c,w[0].toUpperCase())],[/^team plasma (?=Pokémon|cards?\b)/i,()=>c=>sealed(c,'P')],[/^(team (?:aqua|magma)) (?=Pokémon)/i,([w])=>c=>evoName(c).startsWith(w+"'s ")],
  [/^radiant /i,()=>c=>/^Radiant /.test(c.n)],[/^shining or light /i,()=>c=>/^(?:Shining|Light) /.test(evoName(c))]
];
const properName=/^(?:[♀♂A-Z0-9][\w'.:♀♂éÉ!?-]*|&|of|the|de|and|with)(?: (?:[♀♂A-Z0-9][\w'.:♀♂éÉ!?-]*|&|of|the|de|ex|with))*$/;
const filterMemo=new Map();
// "2 em qualquer combinação de Pokémon {G} e Energia {G} básica" -> função que diz se a carta (e o Pokémon em jogo) serve
function filterOf(phrase){
  if(!filterMemo.has(phrase))filterMemo.set(phrase,readFilter(phrase)||extra(moreFilters,phrase.trim()));
  return filterMemo.get(phrase);
}
function readFilter(phrase){
  let s=phrase.trim().replace(/^in any combination of /i,'').replace(/^(?:an?|any|each|all|every) /i,'').replace(/ named /,' ');
  s=s.replace(/,$/,'');
  if(/^(?:cards?|of them|of those cards)$/i.test(s))return ()=>true;
  for(const [p,build] of tails){const m=s.match(p);if(!m)continue;const f=build(m.slice(1)),rest=f&&filterOf(s.slice(0,m.index));return rest?(c,b)=>rest(c,b)&&f(c,b):null;}
  s=s.replace(/ cards?$/i,'').replace(/\bcards\b/gi,'card');
  if(/^pokémon (?:ex|gx|v|-ex)(?:,? (?:and|or|and\/or) pokémon (?:ex|gx|v))+$/i.test(s)){const kinds=[...s.matchAll(/pokémon(?: |-)?(ex|gx|v)/gi)].map(m=>filterOf('Pokémon '+m[1]));return c=>kinds.some(f=>f(c));}
  const special=s.match(/^((?:[A-Z][\w']+ )+)\{(\w)\} Energy$/);
  if(special&&!/^(?:Basic|Special|Team Rocket's) $/.test(special[1])){const n=special[1]+Object.keys(TYPE_CODE).find(k=>TYPE_CODE[k]===special[2])+' Energy';return c=>evoName(c)===n;}
  const list=s.match(/^\{\w\}(?:, |,? (?:and|or) )\{/)?[s]:s.split(/, (?:and |or |and\/or )?| (?:and\/or|and|or) (?!less|more|fewer)/i);
  if(list.length>1){
    const tail=/ Pokémon$/i.test(s)&&/^(?:basic|stage \d|evolution|\{\w\}|(?:single|rapid|fusion) strike)$/i.test(list[0])?' Pokémon':'',all=list.map(w=>filterOf(/Pokémon|Energy|card/i.test(w)?w:w+tail));
    return all.every(Boolean)?(c,b)=>all.some(f=>f(c,b)):null;
  }
  for(const [p,build] of heads){const m=(s+' ').match(p);if(!m)continue;const f=build(m.slice(1)),rest=s.slice(m[0].length);if(!rest.trim())return f;const more=filterOf(rest);if(more)return (c,b)=>f(c,b)&&more(c,b);}
  const kind=kindOf[s.toLowerCase().replace(/(?<=energ)ies$/,'y').replace(/(?<!pokémon )s$/,'')];if(kind)return kind;
  if(/^pokémon(?: |-)?(ex|gx|v|vmax|vstar|sp)(?: and pokémon v)?$/i.test(s)){const w=s.match(/(ex|gx|vmax|vstar|v|sp)$/i)[1].toLowerCase();return c=>c.k==='P'&&(w==='ex'?/ ex$/i.test(evoName(c))||c.prize>1&&!/ (?:GX|V|VMAX|VSTAR)$/.test(evoName(c)):new RegExp(w==='v'?' V(?:MAX|STAR)?$':' '+w+'$','i').test(evoName(c)));}
  let m=s.match(/^((?:[A-Z][\w.']* )*[A-Z][\w.]*'s?) (.+)$/);
  if(m){const rest=filterOf(m[2].replace(/^(?:Benched|Active) /,''));if(rest&&/Pokémon|Energy|Supporter/i.test(m[2]))return (c,b)=>evoName(c).startsWith(m[1]+' ')&&rest(c,b);}
  {const z=extra(moreFilters,s);if(z)return z;}
  if(/^(?:Fusion Strike|Rapid Strike|Single Strike|Team Plasma|Ultra Beast|TAG TEAM)/.test(s))return null;
  if(!properName.test(s)||/Pokémon|Energy$|^Basic|Prize|^This|^Your|^That|^The$/.test(s)&&!/^[A-Z]\w+(?: [A-Z]\w+)* Energy$/.test(s))return null;
  // Nome tem de existir no catálogo: frase mal lida não pode virar "carta que nunca aparece".
  if(new RegExp('^(?:'+typeNames+')$').test(s))return null;
  const plain=s.replace(/-(GX|EX)$/,' $1'),n=[s,plain,plain.replace(/s$/,'')].find(n=>cardNames().has(n));
  const same=n&&n.replace(/-EX$/,' EX');
  return n?c=>evoName(c)===same||evoName(c)===n+' δ':null;
}
let nameSet=null;
const cardNames=()=>nameSet||=new Set([...allCards().map(c=>c.name),...Object.values(db).map(evoName)]);
// ---- Pokémon citados no texto ----
// Devolve quem pode ser o alvo e quantos escolher (0 = todos).
const isActive=u=>u.j===0,enemy=(u,x)=>u.i!==x.i,ally=(u,x)=>u.i===x.i;
const targetMemo=new Map();
function targetOf(phrase){if(!targetMemo.has(phrase))targetMemo.set(phrase,readTarget(phrase)||extra(moreTargets,phrase.trim()));return targetMemo.get(phrase);}
function readTarget(phrase){
  const s=phrase.trim().replace(/ in play(?= |$)/i,'').replace(/ in any way you like$/i,'').replace(/,$/,'').replace(/^their new Active Pokémon$/i,"your opponent's Active Pokémon");let m;
  if(/^(?:this Pokémon|itself|this card)$/i.test(s))return {test:(u,x)=>u.b===x.b,k:0,self:true};
  if(/^(?:that Pokémon|it|them|those Pokémon|each of them|each of those Pokémon|the (?:new Active|chosen|new Benched) Pokémon|the Pokémon you (?:chose|evolved(?: in this way)?))$/i.test(s)){const lone=/^th(?:at|ose) /i.test(s);return {test:(u,x)=>x.last?x.last.some(l=>l.b===u.b):!lone&&u.b===x.b,k:0,that:true};}
  if(/^the Pokémon you moved to your Bench$/i.test(s))return {test:(u,x)=>u.b===x.old,k:0,that:true};
  if(m=s.match(/^(.+?) and this Pokémon$/i)){const t=targetOf(m[1]);return t&&{...t,test:(u,x)=>u.b===x.b||t.test(u,x)};}
  if(/^the Attacking Pokémon$/i.test(s))return {test:(u,x)=>u.b===x.attacker,k:0};
  if(m=s.match(/^opposing (Active |Benched )?(.+)$/i)){const f=filterOf(m[2]);return f&&{test:(u,x)=>(!m[1]||/bench/i.test(m[1])===u.j>0)&&f(u.b.c,u.b),k:0};}
  if(/^the old Active Pokémon$/i.test(s))return {test:(u,x)=>u.b===x.old,k:0,that:true};
  if(/^both Active Pokémon$|^(?:the|each player's) Active Pokémon(?: «both»)?$/i.test(s))return {test:isActive,k:0};
  if(m=s.match(/^both Active (.+)$/i)){const f=filterOf(m[1]);return f&&{test:u=>isActive(u)&&f(u.b.c,u.b),k:0};}
  if(m=s.match(/^(?:each|all|every|any|both) ?(other )?(Benched |Active )?(.*?)(?:(?: «both»)(.*))?$/i)){
    if(!/ of /i.test(s)||m[3]&&!/^of /i.test(m[3])){const f=filterOf((m[3]+(m[4]||'')).trim());if(f&&/«both»/.test(s))return {test:(u,x)=>(!m[1]||x.loose||u.b!==x.b)&&(!m[2]||/bench/i.test(m[2])===u.j>0)&&f(u.b.c,u.b),k:0};}
  }
  if(m=s.match(/^(.+?) «both»(.*)$/)){const f=filterOf(m[1].replace(/^Benched /i,'')+m[2]);if(f)return {test:u=>(!/^Benched /i.test(m[1])||u.j>0)&&f(u.b.c,u.b),k:0};}
  m=s.match(/^(?:(each|all|any|any number|(?:each of )?(?:up to )?\d+) of )?(your opponent's|your|their|the opponent's) (other )?(Benched |Active )?(.*)$/i);
  if(m){
    const f=filterOf(m[5]||'Pokémon');if(!f)return null;
    const foe=!/^your$/i.test(m[2]),number=(m[1]||'').match(/\d+/);
    return {foe,bench:/bench/i.test(m[4]||''),active:/active/i.test(m[4]||''),f,test:(u,x)=>(foe?enemy:ally)(u,x)&&(!m[3]||x.loose||u.b!==x.b)&&(!m[4]||/bench/i.test(m[4])===u.j>0)&&f(u.b.c,u.b),k:/^any number/i.test(m[1]||'')?99:number?Number(number[0]):0,upto:/up to|any number/i.test(m[1]||'')};
  }
  if(m=s.match(/^(?:(?:up to )?(\d+)|an?) (?:of )?(?:the )?(.+?)(?: «either»)?$/i)){const f=filterOf(m[2]);{const z=f?null:extra(moreTargets,s);if(z)return z;}return f&&{test:u=>f(u.b.c,u.b),k:Number(m[1])||1,upto:/up to/i.test(s)};}
  return extra(moreTargets,s);
}
const targets=(t,x)=>inPlay().filter(u=>t.test(u,x)&&!(u.b===x.b&&u.b.effectKO)&&!(x.spare&&left(u.b)<=x.spare));
const handOf=x=>x.p.h.filter(c=>c!==x.c);
// ---- "para cada ..." ----
const uses=f=>Object.assign(f,{uses:true});
const amountMemo=new Map();
function amountOf(phrase){if(!amountMemo.has(phrase))amountMemo.set(phrase,readAmount(phrase)||extra(moreAmounts,phrase.trim()));return amountMemo.get(phrase);}
function readAmount(phrase){
  const s=phrase.trim().replace(/^(?:the )?(?:number|amount) of /i,'').replace(/ in play(?= |$)/i,'');let m,t;
  const sumOf=(w,f)=>{const g=targetOf(w);return g&&{g,n:x=>targets(g,x).reduce((n,u)=>n+f(u.b),0)};};
  if(/^heads$/i.test(s))return x=>x.heads||0;if(/^tails$/i.test(s))return x=>(x.flips||0)-(x.heads||0);
  if(/(?:card|energy|pokémon|attachment|damage counter|counter|one)s?(?: that)?(?: card)? (?:you )?(?:discarded|revealed|moved|shuffled|put|placed|attached|returned)(?: (?:away|there|on it|into your deck|in the Lost Zone|to them))?(?: in this way|(?<=discarded|revealed))$/i.test(s)&&!/^(?:type|basic|pokémon|energy card|item|.+'s|\{)/i.test(s.replace(/^(?:energy|card|pokémon)s? (?:card )?you/i,''))){const w=s.match(/^(.+?)s? (?:that )?(?:you |was |were )?(?:discarded|revealed|moved|shuffled|put|placed|attached|returned)\b/i)?.[1],f=w&&!/counter|attachment|^cards?$|^one$/i.test(w)&&filterOf(w);return uses(x=>f&&x.got?.length===x.n?x.got.filter(c=>f(c)).length:x.n);}
  if(m=s.match(/^(.+?)(?: card)?s? (?:that )?(?:you |was |were )?(?:(?:discarded|revealed|found|put) in this way|discarded|revealed)$/i)){
    if(/^(?:different )?types? of (?:Basic Energy|Pokémon)$/i.test(m[1]))return uses(x=>new Set(x.got.map(c=>c.t)).size);
    const f=filterOf(m[1]);return f&&uses(x=>x.got.filter(c=>f(c)).length);
  }
  if(m=s.match(/^(.+?)(?: card)?s? (?:you find|that is) there$/i)){const f=filterOf(m[1]);return f&&uses(x=>{x.those=f;return (x.seen||[]).filter(c=>f(c)).length;});}
  if(m=s.match(/^damage counters? on (.+)$/i))return (t=sumOf(m[1].replace(/^all of (?=your)/i,'all of '),b=>b.dmg/10))&&t.n;
  if(m=s.match(/^((?:(?:Basic|Special|\{\w\}) )*)Energy(?: cards?)? attached to (.+)$/i)){
    m[2]=m[2].replace(/^this Pokémon and your opponent's Active Pokémon$/i,'both Active Pokémon');const w=m[1],type=w.match(/\{(\w)\}/)?.[1];
    t=sumOf(/^(?:both Active|all) Pokémon$/i.test(m[2])?m[2].replace(/^all /i,'all ')+(/^all/i.test(m[2])?' «both»':''):m[2],b=>/Basic|Special/i.test(w)?b.en.filter(e=>/Special/i.test(w)===!!e.special&&(!type||e.t===LETTER[type])).length:energyCount(b,type&&LETTER[type]));return t&&t.n;
  }
  if(m=s.match(/^((?:basic )?\{\w\})(?: Energy(?: cards?)?)? and (?:each )?((?:basic )?\{\w\}) Energy(?: cards?)? attached to (.+)$/i)){const a=amountOf(m[1]+' Energy attached to '+m[3]),b=amountOf(m[2]+' Energy attached to '+m[3]);return a&&b&&(x=>a(x)+b(x));}
  if(m=s.match(/^(?:(\{\w\}) Energy attached to this Pokémon but not used to pay for this attack's Energy cost|extra (\{\w\} )?Energy attached to this Pokémon(?: «extra»)?)$/i)){const t=LETTER[(m[1]||m[2]||'')[1]];return x=>{const c=costOf(x.b,x.at),need=t?c[t]||0:Object.values(c).reduce((a,b)=>a+b,0),spare=energyCount(x.b)-Object.values(c).reduce((a,b)=>a+b,0);return Math.max(0,Math.min(spare,energyCount(x.b,t)-need));};}
  if(m=s.match(/^(?:different )?type of Basic Energy(?: card)? in your discard pile$/i))return x=>new Set(x.p.discard.filter(basicEnergy).map(e=>e.t)).size;
  if(m=s.match(/^(?:different )?type of Basic Energy attached to (.+)$/i)){const g=targetOf(m[1]);return g&&(x=>new Set(targets(g,x).flatMap(u=>u.b.en.filter(basicEnergy).map(e=>e.t))).size);}
  if(m=s.match(/^Pokémon Tools?(?: cards?)? attached to (.+)$/i)){const g=targetOf(/^all Pokémon$/i.test(m[1])?m[1]+' «both»':m[1]);return g&&(x=>targets(g,x).filter(u=>u.b.tool).length);}
  if(/^Special Condition affecting your opponent's Active Pokémon$/i.test(s))return x=>conditionsOf(x.v).length;
  if(/^different type of Pokémon you (?:revealed|discarded) in this way$/i.test(s))return uses(x=>new Set((x.got||[]).map(c=>c.t)).size);
  if(/^(?:different )?type of (?:Basic )?Pokémon on your Bench$|^different type of Pokémon on your Bench$/i.test(s))return x=>new Set(benched(x.p).map(u=>u.b.c.t)).size;
  if(m=s.match(/^(?:of )?your remaining Prize cards?$|^Prize cards? (?:you have left|you have remaining)$/i))return x=>x.p.pr.length;
  if(/^(?:of )?your opponent's remaining Prize cards?$/i.test(s))return x=>x.q.pr.length;
  if(m=s.match(/^Prize cards? (your opponent has|you have) taken$/i))return m[1].toLowerCase()==='you have'?x=>6-x.p.pr.length:x=>6-x.q.pr.length;
  if(/^Prize card your opponent took during their last turn$/i.test(s))return x=>x.q.tookRound===S.round-1?x.q.took:0;
  if(m=s.match(/^(.+?) ?(?:cards? )?in (your|your opponent's|their) hand$/i)){const f=filterOf(m[1]||'card');return f&&(x=>(/opp|their/i.test(m[2])?x.q.h:handOf(x)).filter(c=>f(c)).length);}
  if(m=s.match(/^(.+?)(?: cards?)? in (your opponent's|your|both players'|each player's) discard piles?(?: that (?:has|have) the (.+?) (attack|Ability))?$/i)){
    const f=filterOf(m[1]+(m[3]?' that has the '+m[3]+' '+m[4]:''));return f&&(x=>(/^your$/i.test(m[2])?x.p.discard:/opp/i.test(m[2])?x.q.discard:[...x.p.discard,...x.q.discard]).filter(c=>c!==x.c&&f(c)).length);}
  if(/^\{C\} in your opponent's Active Pokémon's Retreat Cost$/i.test(s))return x=>retreatCost(x.v);
  if(/^\{C\} in this Pokémon's Retreat Cost$/i.test(s))return x=>retreatCost(x.b);
  if(/^Benched Pokémon «both»$/i.test(s))return x=>benched(x.p).length+benched(x.q).length;
  if(m=s.match(/^(.+?) on your (opponent's )?Bench$/i)){const f=filterOf(m[1]);return f&&(x=>benched(m[2]?x.q:x.p,b=>f(b.c,b)).length);}
  if(m=s.match(/^(?:of )?((?:your|your opponent's) .+)$/i)){const g=targetOf(m[1]);return g&&(x=>targets(g,x).length);}
  if(m=s.match(/^(.+?) you have$/i)){const g=targetOf('your '+m[1]);return g&&(x=>targets(g,x).length);}
  if(m=s.match(/^(Pokémon.*?)(?: «both»)$/i)){const g=targetOf('each '+m[1]+' «both»');return g&&(x=>targets(g,x).length);}
  if(m=s.match(/^(Pokémon .+)$/i)){const f=filterOf(m[1].replace(/ «both»$/,''));{const z=f?null:extra(moreAmounts,s);if(z)return z;}return f&&(x=>inPlay().filter(u=>f(u.b.c,u.b)).length);}
  return extra(moreAmounts,s);
}
// ---- "se ..." ----
const conditionMemo=new Map();
function conditionOf(phrase){if(!conditionMemo.has(phrase))conditionMemo.set(phrase,readCondition(phrase)||extra(moreConditions,phrase.trim()));return conditionMemo.get(phrase);}
const compare=(w,n)=>/or more|at least/i.test(w)?k=>k>=n:/or (?:fewer|less)/i.test(w)?k=>k<=n:k=>k===n;
const late=f=>Object.assign(f,{late:true});
const usesDid=f=>Object.assign(f,{did:true});
function readCondition(phrase){
  const s=phrase.trim().replace(/ in play(?=$)/i,'').replace(/^this card is attached to (?:an? )?/i,'this Pokémon is a ');let m,f,g;
  if(m=s.match(/^(.+?),? and(?: if)? ((?:you|your|this|it|that|there|is|has|the).+|(?<=if )[A-Z].+)$/i)){
    const a=conditionOf(m[1]),b=conditionOf(/^(?:is|has) /i.test(m[2])?(m[1].match(/^(.+?) (?:is|has) /)||['','it'])[1]+' '+m[2]:m[2]);if(a&&b)return Object.assign(x=>a(x)&&b(x),{did:a.did||b.did,late:a.late||b.late});
  }
  if(/^this Pokémon is$/i.test(s))return x=>sideOf(x.b)>=0;
  if(/^any of your Pokémon(?: in play)? are the same type as any of your opponent's Pokémon(?: in play)?$/i.test(s))return x=>unitsOf(x.p).some(u=>unitsOf(x.q).some(v=>typesOf(u.b).some(t=>typesOf(v.b).includes(t))));
  if(/^this Pokémon has Weakness to your opponent's Active Pokémon's type$/i.test(s))return x=>!!x.v&&weakOf(x.b).some(t=>typesOf(x.v).includes(t));
  if(/^you did any damage with this attack$/i.test(s))return late(x=>x.d>0);
  if(/^your Active Pokémon is your only Pokémon$/i.test(s))return x=>unitsOf(x.p).length===1;
  if(m=s.match(/^you have (\d+) or more (.*?)cards in the Lost Zone$/i)){f=m[2].trim()?filterOf(m[2].trim()):()=>true;return f&&(x=>(x.p.lost||[]).filter(c=>f(c)).length>=m[1]);}
  if(m=s.match(/^the total of both players' remaining Prize cards is (\d+) or (less|more)$/i))return x=>/less/.test(m[2])?x.p.pr.length+x.q.pr.length<=m[1]:x.p.pr.length+x.q.pr.length>=m[1];
  if(m=s.match(/^(you|your opponent) (?:have|has) exactly ((?:\d+, )+(?:or )?\d+|\d+ or \d+) Prize cards? remaining$/i)){const l=m[2].match(/\d+/g).map(Number);return x=>l.includes((/^you$/i.test(m[1])?x.p:x.q).pr.length);}
  if(m=s.match(/^this Pokémon has (more|less|fewer) Energy attached(?: to it)? than your opponent's Active Pokémon$/i))return x=>/more/.test(m[1])?energyCount(x.b)>energyCount(x.v):energyCount(x.b)<energyCount(x.v);
  if(m=s.match(/^this Pokémon and your opponent's Active Pokémon have (the same|a different) (?:amount|number) of Energy attached(?: to them)?$/i))return x=>(energyCount(x.b)===energyCount(x.v))===/same/.test(m[1]);
  if(m=s.match(/^this Pokémon had no damage counters$/i))return x=>!x.b.dmg;
  if(/^heads$|^it(?: i|')s heads$/i.test(s))return x=>x.heads>0;if(/^tails$/i.test(s))return x=>!x.heads;
  if(m=s.match(/^(?:both|all)(?: of (?:them|the coins))? are (heads|tails)$/i))return x=>/heads/i.test(m[1])?x.heads===x.flips:!x.heads;
  if(m=s.match(/^(?:either|any)(?: of (?:them|the coins))? (?:is|are) (heads|tails)$/i))return x=>/heads/i.test(m[1])?x.heads>0:x.heads<x.flips;
  if(m=s.match(/^(at least )?(\d+) of them (?:is|are) heads$/i))return x=>m[1]?x.heads>=m[2]:x.heads===Number(m[2]);
  if(/^the first flip is tails$/i.test(s))return x=>!x.heads;
  if(m=s.match(/^you (?:discarded|put|shuffled|revealed) (at least )?(\d+)( or more)? cards? .*in this way$/i)){const k=+m[2],least=m[1]||m[3];return usesDid(x=>least?x.n>=k:x.n===k);}
  if((m=s.match(/^you discarded an? (.+?) in this way$/i))&&!/^(?:card|Pokémon|Stadium|Pokémon Tool|.*Energy.*)$/i.test(m[1])&&(f=filterOf(m[1])))return usesDid(x=>x.got?.length?x.got.some(c=>f(c)):!!x.did);
  if(/^(?:you|they) (?:do|did)(?: so)?$|^you (?:do|did) this$|^if (?:so|you do)$/i.test(s)||/^(?:you|they|a player|either player|that Pokémon was) (?:\w+ )?(?:any|an?|\d+)?.*?(?:in this way)$/i.test(s)&&!/card in this way that|^you can't/i.test(s))return usesDid(x=>!!x.did);
  if(/^(?:you|they) (?:can't|don't|didn't|cannot)(?: .+)?(?: in this way)?$/i.test(s)&&/^(?:you|they) (?:can't|don't|didn't|cannot)(?: (?:do (?:so|this)|discard.*|shuffle.*|put any.*))?$/i.test(s))return Object.assign(usesDid(x=>!x.did),{not:true});
  if((m=s.match(/^your opponent's (.+?) is Knocked Out by damage from this attack$/i))&&!/^(?:Active )?Pokémon$/i.test(m[1])){f=filterOf(m[1].replace(/^Active /i,''));return f&&late(x=>!!x.target&&left(x.target)<=0&&f(x.target.c,x.target));}
  if(/^(?:your opponent's (?:Active )?Pokémon|that Pokémon|it) (?:is|would be) Knocked Out by (?:damage from )?this attack$|^your opponent's Active Pokémon is Knocked Out in this way$|^this attack Knocks Out (?:your opponent's Active|the Defending) Pokémon$/i.test(s))return late(x=>!!x.target&&left(x.target)<=0);
  if(/^(?:a Stadium(?: card)? is|there is (?:a|any) Stadium(?: card)?|you have a Stadium)(?: in play)?$/i.test(s))return ()=>!!S.stadium;
  if(/^there is(?: no|n't (?:a|any)) Stadium(?: card)?(?: in play)?$/i.test(s))return ()=>!S.stadium;
  if(m=s.match(/^your opponent has a Stadium$/i))return ()=>!!S.stadium;
  if(m=s.match(/^a Stadium that has "(.+?)" in its name is(?: in play)?$/i))return ()=>S.stadium.includes(m[1]);
  if(m=s.match(/^([A-Z][\w' ]+) is$/)||s.match(/^([A-Z][\w' ]+) is in play$/)){{const n=m[1];return ()=>stadiumName()===n||inPlay().some(u=>evoName(u.b.c)===n);}}
  if(m=s.match(/^you (don't )?have (more|fewer|less|the same number of) (Prize cards|cards)(?: in your hand)?(?: remaining| left)? (?:than|as) your opponent$/i))return x=>{const a=/Prize/i.test(m[3])?x.p.pr.length:handOf(x).length,b=/Prize/i.test(m[3])?x.q.pr.length:x.q.h.length;return (/more/i.test(m[2])?a>b:/same/i.test(m[2])?a===b:a<b)!==!!m[1];};
  if(m=s.match(/^(you|your opponent) (?:(?:only )?(?:have|has)) (exactly |at least )?(\d+|no|any|1)(?: or (\d+))?( or more| or fewer| or less)? (Prize cards?|cards?) (?:remaining|left|in (?:your|their) hand|taken)$/i)){
    const me=/^you$/i.test(m[1]),ok=/^no$/i.test(m[3])?k=>k===0:/any/i.test(m[3])?k=>k>0:m[4]?k=>k===Number(m[3])||k===Number(m[4]):compare((m[2]||'')+(m[5]||''),Number(m[3]));
    return x=>ok(/Prize/i.test(m[6])?(me?x.p:x.q).pr.length:me?handOf(x).length:x.q.h.length);
  }
  if(m=s.match(/^(?:you|your opponent) (?:doesn't|don't) have (exactly )?(\d+)(?: or (\d+))?( or more| or fewer)? (Prize cards|cards) (?:remaining|in your hand)$/i)){const inner=conditionOf(s.replace(/doesn't have/i,'has').replace(/don't have/i,'have'));return inner&&(x=>!inner(x));}
  if(m=s.match(/^there are (\d+) or (fewer|more) cards in your deck$/i))return x=>/more/i.test(m[2])?x.p.d.length>=m[1]:x.p.d.length<=m[1];
  if(m=s.match(/^any of your (.*?)(?:Pokémon )?(?:was|were) Knocked Out( by damage from an(?: opponent's)? attack(?: from your opponent's Pokémon)?)? during your opponent's last turn$/i)){f=m[1].trim()?filterOf(m[1].trim()+(/Pokémon/.test(m[1])?'':' Pokémon')):()=>true;return f&&(x=>x.p.koRound===S.round-1&&(x.p.koCards||[]).some(c=>f(c)));}
  if(/^this Pokémon was damaged by an attack during your opponent's last turn$/i.test(s))return x=>{const d=x.b.hurtRound===S.round-1?x.b.hurtBy:0;x.n=d;return d>0;};
  if(/^this Pokémon was healed during this turn$/i.test(s))return x=>x.b.healed===S.round;
  if(m=s.match(/^this Pokémon (didn't )?(?:move|moved) from (?:your|the) Bench to the Active Spot(?: during)? this turn$/i))return x=>(x.b.arrived===x.p.turn)!==!!m[1];
  if(m=s.match(/^this Pokémon (didn't )?(?:evolve|evolved)(?: from (.+?))? during this turn$/i))return x=>(x.b.evo===x.p.turn&&(!m[2]||x.b.c.prev===m[2]))!==!!m[1];
  if(/^this Pokémon evolved from (.+)$/i.test(s))return null;
  if(m=s.match(/^(?:this Pokémon|1 of your Pokémon) used (.+?) during your last turn$/i))return x=>/^this/i.test(s)?x.b.used?.[0]===m[1]&&x.b.used[1]===x.p.turn-1:(x.p.usedLast?.[x.p.turn-1]||[]).some(u=>u.n===m[1]);
  if(m=s.match(/^1 of your other (.+?) used an attack during your last turn$/i)){f=filterOf(m[1]);return f&&(x=>(x.p.usedLast?.[x.p.turn-1]||[]).some(u=>u.b!==x.b&&f(u.c)));}
  if(m=s.match(/^you (didn't play|played|play) (.+?)(?: from your hand)?(?: during)? this turn$/i)){const w=m[2].replace(/^an? /i,'').replace(/ card$/i,'');f=filterOf(w)||(c=>evoName(c)===w);return x=>(x.p.played||[]).some(c=>f(c))!==/didn't/i.test(m[1]);}
  if(/^you attached a Pokémon Tool card from your hand to this Pokémon during this turn$/i.test(s))return x=>x.b.toolTurn===x.p.turn;
  if(m=s.match(/^you (?:go|went) (first|second)(?: and it's your first turn)?$/i))return x=>(S.first===x.i)===/first/i.test(m[1])&&(!/it's your/i.test(s)||x.p.turn===1);
  if(/^it's your first turn$/i.test(s))return x=>x.p.turn===1;
  if(m=s.match(/^(this Pokémon|your opponent's Active Pokémon|your Active Pokémon|that Pokémon|it)(?:'s)? (?:and your opponent's Active Pokémon have the same amount of Energy attached)$/i))return x=>energyCount(x.b)===energyCount(x.v);
  if(/^this Pokémon has more Energy attached than your opponent's Active Pokémon$/i.test(s))return x=>energyCount(x.b)>energyCount(x.v);
  if(m=s.match(/^this Pokémon has at least ((?:\d+ (?:more|extra) )(?:\{\w\}|,|and|Energy|extra|\d| )*?)Energy attached(?: to it)?(?: «extra»)?$/i)){
    // Energia extra: o que está ligado tem de pagar o custo e o extra juntos, contado antes de o ataque mexer em algo.
    const more={};let n=0;for(const [w] of m[1].matchAll(/\d+|\{\w\}/g))if(w[0]==='{')more[LETTER[w[1]]]=n;else n=+w;
    if(!Object.keys(more).length)more.C=n;
    const f=x=>x.known?.get(f)??payable(x.b,{...x.at,c:Object.entries(more).reduce((c,[t,k])=>({...c,[t]:(c[t]||0)+k}),x.at.c)});
    f.first=true;return f;
  }
  if(m=s.match(/^(this Pokémon|your opponent's Active Pokémon)'s remaining HP is (\d+) or less$/i))return x=>left(/^this/i.test(m[1])?x.b:x.v)<=m[2];
  if(m=s.match(/^the Retreat Cost of your opponent's Active Pokémon is ((?:\{C\})+) or more$/i))return x=>retreatCost(x.v)>=m[1].length/3;
  // Estado de um Pokémon certo: "this Pokémon has any damage counters on it"
  if(m=s.match(/^(this Pokémon|your opponent's Active Pokémon|your Active Pokémon|that Pokémon|the Attacking Pokémon|it) (already )?(has no|has|doesn't have|isn't|is not|is) (.+)$/i)){
    const who=targetOf(m[1]),no=/n't|not|has no/i.test(m[3]),w=m[4].replace(/ before this attack does damage$/i,'').replace(/^at least (\d+)(?= damage counters)/i,'$1 or more');let t=null,c;
    if(/^(?:affected by (?:a|any) Special Conditions?)$/i.test(w))t=b=>conditionsOf(b).length>0;
    else if((c=statusList(w.replace(/^(?:now|still|already) /i,'')))&&!/ and /i.test(w))t=b=>c.some(k=>conditionsOf(b).includes(k));
    else if(/^(?:in the Active Spot|your Active Pokémon|Active)$/i.test(w))t=b=>unitOf(b).j===0;
    else if(/^on (?:your|the) Bench$/i.test(w))t=b=>unitOf(b).j>0;
    else if(/^full HP$/i.test(w))t=b=>!b.dmg;
    else if(c=w.match(/^\{(\w)\} (Resistance|Weakness)$/i))t=b=>(/Res/i.test(c[2])?b.c.resist:weakOf(b)[0])===LETTER[c[1]];
    else if(/^a Rule Box$/i.test(w))t=b=>ruleBox(b.c);
    else if(/^Retreat Cost$/i.test(w))t=b=>retreatCost(b)>0;
    else if(/^an Ability$/i.test(w))t=b=>has(b.c,b);
    else if(c=w.match(/^exactly (\d+) damage counters on it$/i))t=b=>b.dmg===c[1]*10;
    else if(c=w.match(/^(?:an?|any) (.+)$/i)&&/^is/i.test(m[3])&&w.match(/^(?:an?|any) (.+)$/i)){const k=filterOf(c[1]);t=k&&(b=>k(b.c,b));}
    else if(/^(?:is|isn't|is not)$/i.test(m[3])&&/^(?:Pokémon|Stage|Basic|\{)/.test(w)){const k=filterOf(w);t=k&&(b=>k(b.c,b));}
    else{const k=filterOf('Pokémon that has '+(no&&!/^(?:any|an?|\d)/i.test(w)?'any ':'')+w);t=k&&(b=>k(b.c,b));}
    return t&&who&&(x=>{const u=targets(who,x)[0];if(u&&!who.that)x.last=[u];return !!u&&!!t(u.b)!==no;});
  }
  // Cartas no descarte
  if(m=s.match(/^(?:you (?:have|don't have) )?(?:(\d+) (or more) )?(.+?)(?: cards?)?(?: is| are)? in (your|their|your opponent's) discard pile$/i)){
    const no=/^you don't/i.test(s),n=Number(m[1]||1);f=filterOf(m[3].replace(/^any /i,''));return f&&(x=>((/^your$/i.test(m[4])?x.p:x.q).discard.filter(c=>f(c)).length>=n)!==no);}
  if(/^your opponent has any (?:cards|.+) in their discard pile that have "(.+?)" in (?:the|their|its) name$/i.test(s)){const w=s.match(/"(.+?)"/)[1];return x=>x.q.discard.some(c=>evoName(c).includes(w));}
  // Quem está em jogo: "you have any {R} Mega Evolution Pokémon ex in play", "Durant is on your Bench", "you have Articuno and Zapdos"
  if(m=s.match(/^(.+?) is anywhere under this Pokémon$/i)){const under=m[1];return x=>x.b.stack.slice(0,-1).some(c=>evoName(c)===under);}
  if(m=s.match(/^(you|your opponent) (have|has|don't have|doesn't have) (at least |exactly )?(?:(\d+|no|any|an?|only)\b)?( or more| or fewer| or less)? ?(other )?(Benched )?(.+?)(?: (on your Bench|in play|on their Bench))?$/i)){
    const foe=/opp/i.test(m[1]),no=/n't/.test(m[2])||/^no$/i.test(m[4]||''),bench=!!m[7]||/Bench/i.test(m[9]||''),number=/^\d/.test(m[4]||'')?Number(m[4]):0,ok=number?compare((m[3]||'')+(m[5]||''),number):k=>k>0;
    if(/\{\w\} Energy$|^Energy$/i.test(m[8])&&number)return x=>{const t=m[8].match(/\{(\w)\}/)?.[1];return compare((m[3]||'')+(m[5]||'')||'at least',number)((foe?x.q:x.p).b.reduce((a,b)=>a+(b?energyCount(b,t&&LETTER[t]):0),0));};
    const each=!number&&!/Pokémon/.test(m[8])&&/ and /.test(m[8])?m[8].split(/, (?:and )?| and /).map(n=>n.replace(/^any /i,'')):[m[8]],fs=each.map(filterOf);
    if(fs.every(Boolean))return x=>fs.every(f=>ok(unitsOf(foe?x.q:x.p,(b,j)=>(!bench||j>0)&&(!m[6]||b!==x.b)&&f(b.c,b)).length))!==no;
  }
  if(m=s.match(/^(?:an? )?(.+?) (?:is|are) on your Bench$/i)){const fs=(/Pokémon/.test(m[1])?[m[1]]:m[1].split(/, (?:and )?| and /)).map(filterOf);return fs.every(Boolean)&&(x=>fs.every(f=>benched(x.p,b=>f(b.c,b)).length));}
  if(m=s.match(/^(any|all|none) of (your (?:opponent's )?.+?) (has|have|are) (.+)$/i)){
    g=targetOf(m[2]);const w=m[4].replace(/^(?:at least )?1 damage counter/i,'any damage counters'),k=/^are$/i.test(m[3])?filterOf(w):filterOf('Pokémon that has '+w);
    return g&&k&&(x=>{const l=targets(g,x);return /any/i.test(m[1])?l.some(u=>k(u.b.c,u.b)):/all/i.test(m[1])?l.length>0&&l.every(u=>k(u.b.c,u.b)):!l.some(u=>k(u.b.c,u.b));});
  }
  if(m=s.match(/^(your (?:opponent's )?Benched .+?) have (any .+)$/i)){g=targetOf(m[1]);f=filterOf('Pokémon that has '+m[2]);return g&&f&&(x=>targets(g,x).some(u=>f(u.b.c,u.b)));}
  if(/^it is the last card in your hand$/i.test(s))return x=>!handOf(x).length;
  return extra(moreConditions,s);
}
// ---- Escolhas do adversário ----
const prey=n=>list=>[...list].sort((x,y)=>(left(y.b)<=n)*y.b.c.prize-(left(x.b)<=n)*x.b.c.prize||y.b.c.prize-x.b.c.prize||left(x.b)-left(y.b))[0];
const fuel=p=>list=>{const worth=u=>(attacks(p,u.b).some(a=>!payable(u.b,a))?50:0)+(u.j?0:20)+left(u.b)/20;return [...list].sort((x,y)=>worth(y)-worth(x))[0];};
const wounded=list=>[...list].sort((x,y)=>y.b.dmg-x.b.dmg)[0];
const worth=(p,c)=>c.k==='P'?c.stage?p.b.some(b=>b&&comesFrom(c.prev,b.c))?50:12:p.b.filter(Boolean).length<4?30:8:c.k==='E'?p.h.some(x=>x.k==='E')?14:34:c.sup?20:10;
const best=(p,n)=>list=>[...list].sort((x,y)=>worth(p,y)-worth(p,x)).slice(0,n);
const junk=(p,n)=>list=>[...list].sort((x,y)=>worth(p,x)-worth(p,y)).slice(0,n);
const leader=p=>l=>[...l].sort((a,b)=>activeScore(p,b.b,S.ps[1-S.ps.indexOf(p)].b[0])-activeScore(p,a.b,S.ps[1-S.ps.indexOf(p)].b[0]))[0];
// Do banco adversário, quem o ativo nocautearia agora.
const gust=p=>{const b=p.b[0],q=S.ps[1-S.ps.indexOf(p)],ready=attacks(p,b).filter(a=>attackOK(S.ps.indexOf(p),a));
  return benched(q,v=>ready.some(a=>attackDamage(p,b,v,a)>=left(v)));};
// ---- Perguntas ----
const askUnit=(title,units,o={})=>({title,units,...o});
const askCards=(title,cards,max,o={})=>({title,cards,max:Math.min(max,cards.length),min:Math.min(o.need||0,cards.length),...o});
const askOption=(title,options,o={})=>({title,options,...o});
// Gatilhos de ações do jogo (evoluir, ligar Energia, sair do ativo) esperam a ação terminar.
const react=gen=>{if(S.phase==='play')(S.after||=[]).push(gen);};
const flush=i=>play(i,(function*(){})(),()=>settled(i));
function recycle(){
  if(S.phase==='setup')return;
  const own=c=>c.special&&energyRule(c).recycle;
  for(const p of S.ps){
    for(const c of p.discard.filter(c=>c.wasInPlay&&own(c))){p.h.push(take(p.discard,c.id));log(show(c.n)+' voltou para a mão de '+names[S.ps.indexOf(p)]+'.');}
    for(const c of [...p.h,...p.d])if(c.wasInPlay)delete c.wasInPlay;
    for(const b of p.b)if(b)for(const c of b.en)if(own(c))c.wasInPlay=true;
  }
}
// "Não pode ser afetado por condições" também tira a que ele já tinha.
function shieldCures(){
  for(const p of S.ps){
    const b=p.b[0];if(!b||!b.cond&&!b.poison&&!b.burn)continue;
    const u=unitOf(b),safe=kind=>auras('noStatus').some(({e,x})=>e.test(u,x)&&(!e.kinds||e.kinds.includes(kind)));
    for(const [kind,has,off] of [[b.cond,b.cond,()=>{b.cond='';b.confused=0;}],['Envenenado',b.poison,()=>{b.poison=0;}],['Queimado',b.burn,()=>{b.burn=false;}]])
      if(has&&safe(kind)){off();log(show(b.c.n)+' não está mais '+kind+': está protegido.');}
  }
}
function dropMisfits(){
  recycle();
  if(S.phase==='setup')return;
  shieldCures();
  for(const p of S.ps)for(const b of p.b)if(b)for(const c of [...b.en]){const only=c.special&&energyRule(c).only;if(only&&!only(b.c,b)){take(b.en,c.id);p.discard.push(c);log(show(c.n)+' não pode ficar em '+show(b.c.n)+' e foi descartada.');}}
}
const crowded=()=>S.phase!=='setup'&&S.ps.some(p=>benched(p).length>benchSize(p));
function* trimBench(){for(const p of S.ps)while(benched(p).length>benchSize(p)){
  const i=S.ps.indexOf(p),u=yield {...askUnit('Banco acima do limite: descarte um Pokémon.',benched(p),{who:i,pick:l=>[...l].sort((a,b)=>a.b.en.length-b.b.en.length||a.b.c.h-b.b.c.h)[0]}),cancel:false};
  leave(contextOf(i,u.b),u,'discard');
}}
function play(i,gen,done){
  const step=answer=>{
    const {value:q,done:end}=gen.next(answer);
    if(end){dropMisfits();const next=S.after?.shift()||(crowded()?trimBench():null);if(next){gen=next;step();return;}done?.();return;}
    const list=q.units||q.cards||q.options;
    if(!list.length){step(q.cards?[]:null);return;}
    if(isBot(q.who??i)){step(q.cards?(q.pick?q.pick(list):list).slice(0,q.max):q.pick?q.pick(list):q.options?0:list[0]);return;}
    if(isBot(S.t))S.waiting=true;
    pending={kind:'ask',q,step,who:q.who??i};render();
  };
  step();
}
function askHTML(q){
  const note=q.seen?`<div class="muted">Vistas: ${escapeCardText(q.seen.map(c=>cardName(c)).join(', '))||'nenhuma'}.</div>`:'';
  if(q.options)return escapeCardText(q.title)+note+'<div class="actions">'+q.options.map((o,k)=>btn(escapeCardText(o),'askOption','data-j="'+k+'"')).join(' ')+'</div>';
  if(q.units)return escapeCardText(q.title)+note+'<div class="actions">'+q.units.map((u,k)=>btn(escapeCardText(show(u.b.c.n))+' · '+left(u.b)+' PV · '+(u.j?'Banco':'Ativo'),'askUnit','data-j="'+k+'"')).join(' ')+(q.skip?' '+btn(q.skip,'askUnit','data-j="-1"'):'')+'</div>';
  return escapeCardText(q.title)+note+`<div style="max-height:140px;overflow:auto">${q.cards.map(x=>`<label class="pickcard"><input type="checkbox" class="askpick" value="${x.id}" aria-label="${escapeCardText(show(x.n))}">${cardArt(x)}</label>`).join('')}</div>${btn('Confirmar','askConfirm')}`;
}
function answer(value){const {step}=pending;pending=null;step(value);}
// Carta ou habilidade só é gasta na primeira resposta: até lá dá para cancelar.
const begin=x=>{if(x.use&&!x.used)x.use();};
function* ask(x,q){
  const list=q.units||q.cards||q.options;
  if(!list.length)return q.cards?[]:null;
  q.who??=x.i;q.cancel=q.who===x.i&&!!x.use&&!x.used;
  const a=yield q;begin(x);return a;
}
const finish=(x,n)=>{x.n=n;x.did=n>0;x.counted=true;};
const say=(x,text)=>log((show(x.b?.c.n||x.c?.n)||names[x.i])+': '+text);
// ---- Proteções ----
// Efeito (não dano) que vem do outro lado.
function blocked(b,x){
  if(!b)return true;
  const u=unitOf(b);if(u.i===x.i)return false;
  if(x.src==='attack'&&now(b,'shield'))return true;
  return auras('noFx').some(({e,x:o})=>e.src.includes(x.src)&&e.test(u,o)&&(!e.by||!x.b||e.by(unitOf(x.b),o)));
}
const effectBlocked=(b,x)=>blocked(b,x||{i:1-sideOf(b),src:'attack',b:S.ps[1-sideOf(b)].b[0]});
function open(x,list){
  const free=list.filter(u=>!blocked(u.b,x));
  if(free.length<list.length)log(list.filter(u=>!free.includes(u)).map(u=>show(u.b.c.n)).join(', ')+': protegido desse efeito.');
  return free;
}
const prevented=(v,b,d)=>{const u=unitOf(v),a=unitOf(b);return now(v,'shield')||auras('prevent').some(({e,x})=>!e.coin&&e.test(u,x)&&(!e.by||e.by(a,x))&&(!e.amt||e.amt(d)));};
const weakOf=v=>{const w=auras('weak').find(({e,x})=>e.test(unitOf(v),x));return w?[w.e.n].filter(Boolean):[v.c.weak].filter(Boolean);};
const stuck=p=>!p.b[0]||['Adormecido','Paralisado'].includes(p.b[0].cond)&&!any('awakeRetreat',p.b[0])||any('noRetreat',p.b[0])||p.b[0].c.fossil;
const locked_=(i,c)=>auras('noPlay').some(({e,x})=>(e.side==='both'||(e.side==='foe')===(x.i!==i))&&e.f(c));
const noRecover=p=>auras('noRecover').some(({e,x})=>e.all||S.ps[x.i]!==p);
// ---- Operações ----
// Dano de ataque em quem não é o alvo principal (banco, outro Pokémon, o próprio).
function hit(x,u,n){
  const b=u.b,d=u.b===x.b?n:attackDamage(x.p,x.b,b,{d:n,c:{},sim:{ops:[],flags:x.flags}},0,0,u.j>0||u.i===x.i);
  const done=strike(x,b,d);say(x,done+' de dano em '+show(b.c.n)+'.');return done;
}
// Ferramenta ou Energia que se descarta depois de agir.
function useUp(e,o){if(!e.spend||!o.card||sideOf(o.b)<0)return;detach(o.b,o.card);S.ps[o.i].discard.push(o.card);log(show(o.card.n)+' foi descartada depois de agir.');}
// Dano já calculado chegando ao Pokémon: moedas de proteção, "fica com 10 PV" e registro de quem apanhou.
function strike(x,v,d){
  const u=unitOf(v),a=unitOf(x.b);
  if(d>0&&u.i!==x.i&&!x.flags?.pierce){
    if(auras('prevent').some(({e,x:o})=>e.coin&&e.test(u,o)&&(!e.by||e.by(a,o))&&flip({i:u.i}))){log(show(v.c.n)+' evitou o dano: cara.');return 0;}
    for(const {e,x:o} of auras('less'))if(e.spend&&e.test(u,o)&&(!e.by||e.by(a,o)))useUp(e,o);
  }
  if(d>0&&d>=left(v))for(const {e,x:o} of auras('sturdy'))if(e.test(u,o)&&(!e.full||!v.dmg)&&(!e.coin||flip({i:u.i}))){d=Math.max(0,left(v)-e.n);log(show(v.c.n)+' resistiu com '+e.n+' PV.');useUp(e,o);break;}
  v.dmg+=d;if(u.i!==x.i)x.p.damage+=d;
  if(d){blows.add(v);hurt(v,d);(x.struck||=[]).push([v,d]);}
  return d;
}
const hurt=(b,d)=>{if(b.hurtRound!==S.round)b.hurtBy=0;b.hurtRound=S.round;b.hurtBy+=d;};
function counters(x,u,k){
  if(k<=0||blocked(u.b,x)||u.i!==x.i&&auras('noCounters').some(({e,x:o})=>e.src.includes(x.src)&&e.test(u,o)&&(!x.b||!e.by||e.by(unitOf(x.b),o)))){if(k>0)log(show(u.b.c.n)+' está protegido desse efeito.');return 0;}
  u.b.dmg+=10*k;say(x,k+' contador(es) de dano em '+show(u.b.c.n)+'.');return k;
}
function heal(b,n){if(any('noHeal',b))return 0;if(any('healTwice',b))n*=2;const k=Math.min(n,b.dmg);b.dmg-=k;if(k){b.healed=S.round;log(show(b.c.n)+' curou '+k+' de dano.');}return k;}
const cure=b=>{b.cond='';b.poison=0;b.burn=false;};
function afflict(x,b,kind,n=1){
  if(!b)return;
  const u=unitOf(b);
  if(b.c.fossil||blocked(b,x)||auras('noStatus').some(({e,x:o})=>e.test(u,o)&&(!e.kinds||e.kinds.includes(kind)))){log(show(b.c.n)+' não ficou '+kind+': está protegido.');return;}
  if(u.j>0)return;
  if(kind==='Envenenado')b.poison=n;else if(kind==='Queimado')b.burn=true;else b.cond=kind;
  if(kind==='Confuso')b.confused=0;
  log(show(b.c.n)+' agora está '+kind+'.');
}
const flip=x=>{const i=x?.i??S.t,tails=auras('tails').some(({x:o})=>o.i!==i),up=!tails&&rnd()<.5;tosses.push(up);return up;};
function toss(x,k){
  x.heads=0;x.flips=0;
  while(x.flips<Math.min(k,50)){x.flips++;if(flip(x))x.heads++;else if(k===Infinity)break;}
  log((show(x.at?.n||x.c?.n||x.b?.c.ability)||'Moeda')+': '+x.heads+' cara(s) em '+x.flips+' moeda(s).');
}
const pileOf=(x,w)=>{const p=/opponent|their/i.test(w)?x.q:x.p;return /hand/i.test(w)?p.h:/discard/i.test(w)?p.discard:/lost/i.test(w)?(p.lost||=[]):p.d;};
// Leva cartas soltas para outra zona do dono.
function send(x,p,cards,to){
  for(const c of cards){
    if(/bench/i.test(to)){if(findSlot(p)<0||c.k!=='P')continue;p.h.push(c);place(S.ps.indexOf(p),c,findSlot(p));p.b.find(b=>b?.c===c).played=false;}
    else if(/hand/i.test(to))p.h.push(c);
    else if(/bottom/i.test(to))p.d.push(c);
    else if(/top/i.test(to))p.d.unshift(c);
    else if(/lost/i.test(to))(p.lost||=[]).push(c);
    else if(/deck/i.test(to))p.d.push(c);
    else p.discard.push(c);
  }
  if(/deck/i.test(to)&&!/top|bottom/i.test(to))shuffle(p.d);
}
const zone=to=>/bench/i.test(to)?'para o banco':/hand/i.test(to)?'para a mão':/bottom/i.test(to)?'para o fundo do baralho':/top/i.test(to)?'para o topo do baralho':/lost/i.test(to)?'para a Zona Perdida':/deck/i.test(to)?'para o baralho':'para o descarte';
const listed=l=>l.map(c=>show(c.n)).join(', ')||'nenhuma carta';
// Cartas escolhidas de uma pilha, grupo por grupo ("até 2 Básicos", "uma Energia e um Item").
function* choose(x,pile,groups,o={}){
  const got=[];
  for(const g of groups){
    const pool=pile.filter(c=>!got.includes(c)&&c!==x.c&&g.f(c)&&!x.paid?.includes(c)),alike=new Set(pool.map(c=>c.n)).size<2;
    const max=Math.min(o.room??99,g.count?g.count(x):g.max),need=o.hidden||x.opt?0:Math.min(max,pool.length,g.count?0:g.min);
    if(o.who!=null&&o.who!==x.i&&need===pool.length||!o.hidden&&need===pool.length&&need>0){got.push(...pool);continue;}
    if(max<=0)continue;
    if(alike&&!g.count&&!x.opt&&g.min===g.max&&!o.who){got.push(...pool.slice(0,max));continue;}
    let list=yield* ask(x,askCards((o.title||'Escolha')+(need===max?' '+max:' até '+Math.min(max,pool.length))+' carta(s)'+(o.of?' '+o.of:'')+'.',pool,max,{need,who:o.who,seen:o.seen,pick:o.pick||(l=>best(o.owner||x.p,max)(l))}));
    if(x.opt&&g.min===g.max&&g.min<99&&!g.count&&list.length<g.min)list=[];
    if(g.diff){const seen=new Set();list=list.filter(c=>!seen.has(c.t)&&seen.add(c.t));}
    if(g.stages){const seen=new Set();list=list.filter(c=>!seen.has(c.stage)&&seen.add(c.stage));}
    got.push(...list);
  }
  return got;
}
// Baralho: olhar já gasta a carta.
function* fetch(x,groups,to,o={}){
  begin(x);
  const room=/bench/i.test(to)?freeSlots(x.p):99,got=yield* choose(x,x.p.d,groups,{title:'Busque',of:'no baralho',hidden:true,room,...o});
  for(const c of got)take(x.p.d,c.id);
  shuffle(x.p.d);send(x,x.p,got,to);x.got=got;x.last=/bench/i.test(to)?unitsOf(x.p,b=>got.includes(b.c)):x.last;finish(x,got.length);
  log(names[x.i]+' buscou: '+listed(got)+'.');
}
const freeSlots=p=>Math.max(0,benchSize(p)-benched(p).length);
// Liga cartas de Energia: uma pergunta por carta quando dá para dividir.
function* attachTo(x,pile,groups,t,o={}){
  if(o.hidden)begin(x);
  const spots=()=>targets(t,x),one=t.k===1||t.self||t.that;let chosen=null,total=0;const got=[],took=[];
  if(!spots().length){x.got=[];finish(x,0);if(o.hidden)shuffle(x.p.d);return;}
  if(one){chosen=spots().length===1?spots()[0]:yield* ask(x,askUnit('Quem recebe a Energia?',spots(),{pick:fuel(x.p),skip:x.opt?'Não ligar':''}));if(!chosen){x.got=[];finish(x,0);return;}}
  if(o.each){
    const some=o.max?yield* units(x,{...t,k:o.max,upto:true},{title:'Quem recebe Energia?',pick:fuel(x.p)}):spots();
    for(const u of some){const c=(yield* choose(x,pile,groups,{title:'Para '+show(u.b.c.n)+', escolha',hidden:o.hidden,pick:l=>l.slice(0,groups[0].max)}));for(const e of c){u.b.en.push(take(pile,e.id));got.push(e);took.push(u);}}
  }else for(const g of groups){
    const max=g.count?g.count(x):g.max;
    if(one||new Set(pile.filter(z=>g.f(z)).map(c=>c.n)).size<2&&spots().length<2){
      const u=chosen||spots()[0],cards=yield* choose(x,pile,[g],{title:'Ligar a '+show(u.b.c.n)+':',hidden:o.hidden,pick:l=>l.slice(0,max)});
      for(const e of cards){u.b.en.push(take(pile,e.id));got.push(e);took.push(u);}
      continue;
    }
    const used=new Set();
    for(let k=0;k<max;k++){
      const pool=pile.filter(c=>g.f(c)&&!(g.diff&&used.has(c.t)));if(!pool.length)break;
      const u=yield* ask(x,askUnit('Quem recebe a Energia? ('+(k+1)+(max<99?' de '+max:'')+')',spots(),{skip:k||x.opt||g.min<max||o.hidden?'Parar':'',pick:x.p.h===pile&&k>2?()=>null:fuel(x.p)}));
      if(!u)break;
      const [c]=new Set(pool.map(c=>c.n)).size<2?pool:yield* ask(x,askCards('Escolha a Energia.',pool,1,{need:1}));
      used.add(c.t);u.b.en.push(take(pile,c.id));got.push(c);took.push(u);
    }
  }
  if(o.hidden)shuffle(x.p.d);
  for(let k=0;k<got.length;k++)log(names[x.i]+' ligou '+show(got[k].n)+' a '+show(took[k].b.c.n)+'.');
  x.got=got;x.last=[...new Set(took)];finish(x,got.length);
  if(pile===x.p.h)for(let k=0;k<got.length;k++)yield* onAttach(x.i,took[k].b,got[k]);
}
// Quem sofre ou recebe o efeito. Quem precisa de escolha pergunta; "cada um" não.
function* units(x,t,o={}){
  let pool=targets(t,x).filter(o.f||(()=>true));
  if(o.foe!==false)pool=pool.filter(u=>u.i===x.i||!blocked(u.b,x));
  if(!t.k){x.last=pool;return pool;}
  const out=[];
  while(out.length<t.k){
    const rest=pool.filter(u=>!out.includes(u));if(!rest.length)break;
    if(!t.upto&&!x.opt&&rest.length<=t.k-out.length){out.push(...rest);break;}
    const u=yield* ask(x,askUnit((o.title||'Escolha o Pokémon.')+(t.k>1&&t.k<99?' ('+(out.length+1)+' de '+t.k+')':''),rest,{who:o.who,skip:t.upto||x.opt?out.length?'Parar':'Nenhum':'',pick:o.pick||(u=>rest[0].i===x.i?fuel(x.p)(u):prey(60)(u))}));
    if(!u)break;out.push(u);
  }
  x.last=out;return out;
}
const pieces=(b,f)=>[...b.en,...(b.tool?[b.tool]:[])].filter(c=>f(c));
const detach=(b,c)=>{if(b.tool===c)b.tool=null;else take(b.en,c.id);};
// Tira Energias ou Ferramentas de Pokémon em jogo.
function* strip(x,t,f,[min,max],to,o={}){
  const got=[],from=[];
  const pull=(b,cards)=>{const p=S.ps[sideOf(b)];for(const c of cards){const back=x.src==='attack'&&b===x.b&&/discard/i.test(to)&&c.special&&energyRule(c).back;detach(b,c);got.push(c);from.push(b);if(back==='stay')b.en.push(c);else send(x,p,[c],back==='hand'?'hand':to);}if(cards.length)log(show(b.c.n)+' perdeu '+listed(cards)+' ('+zone(to)+').');};
  const pool=()=>targets(t,x).filter(u=>pieces(u.b,f).length&&!blocked(u.b,x));
  const pick=(u,n)=>choose(x,pieces(u.b,f),[{f:()=>true,min:Math.min(min,n),max:n}],{title:show(u.b.c.n)+': escolha',who:o.who,pick:l=>u.i===x.i&&min<n?[]:l.slice(0,n)});
  if(max>=99&&min>=99)for(const u of pool())pull(u.b,pieces(u.b,f));
  else if(!t.k&&!t.self&&!t.that&&!o.share)for(const u of pool())pull(u.b,yield* pick(u,max));
  else if(t.k===1||t.self||t.that||t.active){
    const [u]=t.k===1?yield* units(x,t,{f:u=>pieces(u.b,f).length,title:'De qual Pokémon?'}):pool();
    if(u)pull(u.b,yield* pick(u,max));
  }else for(let k=0;k<max&&pool().length;k++){
    const u=yield* ask(x,askUnit('De qual Pokémon sai? ('+(k+1)+(max<99?' de '+max:'')+')',pool(),{skip:min<max||x.opt?'Parar':'',pick:l=>l[0].i===x.i&&min<max?(o.want?.(x,k)?l.find(u=>u.j>0)||l[0]:null):l[0]}));if(!u)break;
    pull(u.b,new Set(pieces(u.b,f).map(c=>c.n)).size<2?pieces(u.b,f).slice(0,1):yield* ask(x,askCards('Escolha 1 carta.',pieces(u.b,f),1,{need:1})));
  }
  x.got=got;x.from=[...new Set(from)];if(from.length&&!t.self&&!t.that)x.last=x.from.map(unitOf);finish(x,got.length);
}
// Pokémon inteiro sai de jogo (ou só o Pokémon, com o resto no descarte).
function leave(x,u,to,only){
  const p=S.ps[u.i],b=u.b,top=only?[only==='one'?b.stack.at(-1):null].filter(Boolean):null,all=[...b.stack,...b.en,...(b.tool?[b.tool]:[])];
  p.b[u.j]=null;S.timed=(S.timed||[]).filter(e=>e.b!==b);
  const mons=only==='mons'?b.stack:top||all;
  send(x,p,mons,to);p.discard.push(...all.filter(c=>!mons.includes(c)));
  log(show(b.c.n)+' saiu de jogo '+zone(to)+'.');
}
// Espaço de ativo vazio no meio de um efeito: o dono escolhe quem entra.
function* fillActive(x){
  for(const i of [1-x.i,x.i]){const p=S.ps[i];if(p.b[0]||!benched(p).length)continue;
    const u=benched(p).length===1?benched(p)[0]:yield {...askUnit('Escolha o novo Pokémon ativo.',benched(p),{who:i,pick:leader(p)}),cancel:false};
    p.b[0]=u.b;p.b[u.j]=null;if(S.t===i)u.b.arrived=p.turn;log(show(u.b.c.n)+' virou o Pokémon ativo.');}
}
function* replaceActive(x,side,who,f=()=>true){
  const p=S.ps[side],list=benched(p,b=>f(b.c,b));
  if(!list.length||side!==x.i&&blocked(p.b[0],x)){finish(x,0);return;}
  const u=yield* ask(x,askUnit('Escolha quem vira o Pokémon ativo.',list,{who,skip:x.opt?'Não trocar':'',pick:l=>side===who?leader(p)(l):gust(S.ps[who])[0]||prey(60)(l)}));
  if(!u){finish(x,0);return;}
  x.old=unitOf(p.b[0]).b;swap(p,u.j);x.last=[unitOf(p.b[0])];finish(x,1);log(show(p.b[0].c.n)+' virou o Pokémon ativo.');
}
const endsTurn=(c,b)=>/^(?:M|Primal) .+ EX$/.test(sameEX(evoName(c)))&&toolOf(b)!==sameEX(evoName(c)).replace(/^(?:M|Primal) | EX$/g,'')+' Spirit Link';
const megaDone=(i,c,b)=>{if(S.t!==i||!endsTurn(c,b))return;S.ps[i].over=S.round;log(show(c.n)+' em jogo: a vez termina.');};
function evolveOnto(x,b,c){
  const i=sideOf(b);b.c=c;b.stack.push(c);b.evo=S.ps[i].turn;b.evoHand=true;megaDone(i,c,b);clean(b,true);b.powerTurn=0;react(fire('onEvolve',{last:[unitOf(b)]},(e,o)=>e.self?o.b===b:!e.foe||o.i!==i));log(names[i]+' evoluiu para '+show(c.n)+'.');
}
const seasoned=(x,b)=>x.p.turn>1&&b.born<x.p.turn&&b.evo!==x.p.turn;
function* evolveFromDeck(x,t,f,o={}){
  begin(x);let n=0;const ready=u=>!x.oldOnly||seasoned(x,u.b);
  const list=t.k?yield* units(x,{...t,upto:true},{title:'Qual Pokémon evolui?',f:u=>ready(u)&&x.p.d.some(c=>c.k==='P'&&comesFrom(c.prev,u.b.c)&&f(c))}):targets(t,x);
  for(const u of list){
    if(!ready(u))continue;
    const [c]=yield* ask(x,askCards('Evolução de '+show(u.b.c.n)+':',x.p.d.filter(c=>c.k==='P'&&c.stage&&comesFrom(c.prev,u.b.c)&&f(c)),1,{need:0}));
    if(c){take(x.p.d,c.id);evolveOnto(x,u.b,c);u.b.evoHand=false;x.last=[u];n++;}
  }
  shuffle(x.p.d);finish(x,n);
}
function devolve(x,u,to,all){
  const b=u.b;if(b.stack.length<2)return;
  const off=b.stack.splice(all?1:b.stack.length-1);b.c=b.stack[b.stack.length-1];send(x,S.ps[u.i],off,to);b.evo=S.ps[u.i].turn;cure(b);log(show(off[off.length-1].n)+' regrediu para '+show(b.c.n)+'.');
}
const draws=(x,n,side=x.i)=>{if(n>0)draw(side,n);};
function mill(x,side,n,bottom){const q=S.ps[side];if(side!==x.i&&auras('noMill').some(({x:o})=>o.i===side)){log('O baralho de '+names[side]+' está protegido.');finish(x,0);return;}const gone=bottom?q.d.splice(Math.max(0,q.d.length-n)):q.d.splice(0,n);q.discard.push(...gone);x.got=gone;x.seen=gone;x.zone=side===x.i?'p.discard':'q.discard';finish(x,gone.length);log(names[side]+' descartou do baralho: '+listed(gone)+'.');}
function kill(x,u){if(blocked(u.b,x)){log(show(u.b.c.n)+' está protegido desse efeito.');return 0;}u.b.dmg=Math.max(u.b.dmg,hpOf(u.b));u.b.effectKO=true;log(show(u.b.c.n)+' foi Nocauteado pelo efeito.');return 1;}
const timedAura=(x,e,round,b)=>(S.timed||=[]).push({...e,i:x.i,b,round,cause:sourceOf(x)});
// ---- Frases viram operações ----
// Operação: {dmg} muda o dano do ataque; {run} age; {flip} joga moedas; {when,then,else} condição; {may} opcional; {times} repete; {flags} marca o ataque.
const op=(run,o={})=>({run,...o}),act=(f,o)=>op(function*(x){f(x);},o);
const cap=s=>s[0].toUpperCase()+s.slice(1);
const statusList=s=>{const l=s.split(/,? (?:and|or) |, /);return l.every(w=>STATUS[w.toLowerCase()])?l.map(w=>STATUS[w.toLowerCase()]):null;};
const DEST='into (?:your|their|your opponent\'s|its owner\'s) (?:hand|deck)|onto (?:your|their|your opponent\'s) Bench|on (?:the )?(?:top|bottom) of (?:your|their|your opponent\'s) deck(?: in any order)?|in(?:to)? the Lost Zone|in(?:to)? (?:your|their) discard pile';
// "up to 2 Basic {G} Energy cards and an Item card" -> [{min,max,f}]
const groupMemo=new Map();
function groupsOf(phrase){if(!groupMemo.has(phrase))groupMemo.set(phrase,readGroups(phrase.trim()));return groupMemo.get(phrase);}
function readGroups(s){
  let m;
  if(m=s.match(/^(?:an? )?(?:number|amount) of (.+?) up to (?:the (?:number|amount) of )?(.+)$/i)){const f=filterOf(m[1]),n=amountOf(m[2]);return f&&n&&[{f,min:0,max:99,count:n}];}
  if(m=s.match(/^up to that many (.+)$/i)){const f=filterOf(m[1]);return f&&[{f,min:0,max:99,count:x=>x.n}];}
  if(m=s.match(/^(up to \d+|another|an?|\d+ other|\d+|any number of|as many|all)(?: of)? (.+)$/i)){
    let [a,b]=span(m[1])||[],w=m[2],diff=false,stages=false;if(b===undefined)return null;
    if(/ of different types$/i.test(w)){w=w.replace(/ of different types$/i,'');diff=true;}
    w=w.replace(/ you like$| as you like$/i,'').replace(/^in any combination of /i,'');
    const f=/^(?:other )?cards?$/i.test(w)?()=>true:filterOf(w);
    if(f&&!/ and (?:an?|up to \d+|\d) /i.test(w))return [{f,min:a,max:b,diff,stages}];
  }
  const parts=s.split(/, and (?=an? |up to |\d)|, (?=an? |up to |\d)| and (?=an? |up to |\d)/i);
  if(parts.length>1){const l=parts.map(groupsOf);return l.every(Boolean)?l.flat():null;}
  return null;
}
const sum=(list,f)=>list.reduce((n,x)=>n+f(x),0);
const val=v=>({val:typeof v==='function'?v:()=>v});
const foes=t=>t.foe?1:-1;
const DMG='(\\d+)( more| less)? damage';
const dealt=(n,more,f)=>{const s=/less/i.test(more||'')?-1:1;return {dmg:(d,x)=>(more?d:0)+s*n*(f?f(x):1)};};
// [padrão da frase inteira, operação]
const clauses=[
  [/^(shuffle|discard) those (?!cards\b)(.+?)(?: cards?)? (?:back into your deck )?and (?:shuffle|discard) the other cards(?: back into your deck)?$/i,([v,w])=>{const f=filterOf(w);return f&&op(function*(x){const g=x.those||f,out=(x.seen||[]).filter(c=>x.p.d.includes(c)&&g(c)===/^d/i.test(v));for(const c of out)x.p.discard.push(take(x.p.d,c.id));if(out.length)log(listed(out)+' para o descarte.');shuffle(x.p.d);},{quiet:true});}],
  [/^move (all|\d+) damage counters? from each of your Pokémon to (.+)$/i,([n,w])=>{const s=targetOf('each of your Pokémon'),t=targetOf(w),of=u=>Math.min(n==='all'?99:+n,u.b.dmg/10);return t&&op(function*(x){const l=targets(s,x).filter(u=>u.b.dmg>0&&!blocked(u.b,x)),[v]=l.length?yield* units(x,t,{title:'Levar para qual Pokémon?',pick:prey(sum(l,of)*10)}):[];let k=0;if(v)for(const u of l){const c=of(u);if(counters(x,v,c)){u.b.dmg-=c*10;k+=c;}}finish(x,k);},{can:x=>targets(s,x).some(u=>u.b.dmg>0),...val(x=>9*sum(targets(s,x),of))});}],
  // dano
  [/^this attack does (\d+) damage minus (\d+) damage for each (.+)$/i,([a,b,w])=>{const f=amountOf(w);return f&&{dmg:(d,x)=>Math.max(0,a-b*f(x)),uses:f.uses};}],
  [new RegExp('^this attack (?:also )?does '+DMG+'$','i'),([n,more])=>dealt(+n,more)],
  [/^this attack does (\d+) damage plus (\d+) more damage$/i,([a,b])=>({dmg:()=>+a+ +b})],
  [/^this attack does (\d+) damage plus (\d+) more damage for each (.+)$/i,([a,b,w])=>{const f=amountOf(w);return f&&{dmg:(d,x)=>+a+b*f(x),uses:f.uses};}],
  [new RegExp('^this attack does '+DMG+' (?:for each|times the (?:number|amount) of) (.+)$','i'),([n,more,w])=>{
    let f=amountOf(w);if(f)return {...dealt(+n,more,f),uses:f.uses};
    for(const m of [w.match(/^(.+) to (.+)$/i),w.match(/^(.+?) to (.+)$/i)]){const t=m&&targetOf(m[2]);f=m&&amountOf(m[1]);if(f&&t)return damageTo(+n,t,f);}return null;}],
  [/^this attack does that much (more )?damage$/i,([more])=>({dmg:(d,x)=>(more?d:0)+x.n,keep:true})],
  [/^you may do (\d+) more damage$/i,([n])=>({may:true,label:'causar '+n+' de dano a mais',then:[dealt(+n,' more')]})],
  [/^this attack's base damage is (\d+)(?: instead of \d+)?$/i,([n])=>({dmg:()=>+n})],
  [/^(?:this attack (?:also )?does|do) (\d+) damage to (.+?)(?: for each (.+))?$/i,([n,w,e])=>{const t=targetOf(w),f=e&&amountOf(e);return t&&(!e||f)&&damageTo(+n,t,f);}],
  [/^this Pokémon (?:also )?does (\d+) damage to itself(?: for each (.+))?$/i,([n,e])=>{const f=e&&amountOf(e);return (!e||f)&&act(x=>{const d=any('noSelf',x.b)?0:n*(f?f(x):1);x.b.dmg+=d;say(x,d+' de dano em si mesmo.');},{self:+n,...val(-n/4)});}],
  [/^this attack does nothing$/i,()=>({nil:true,dmg:(d,x)=>{x.stop=true;return 0;}})],
  [/^this (?:attack's )?damage isn't affected by (.+)$/i,([w])=>/^(?:Weakness|Resistance|(?:any )?effects|Poké-Powers|Poké-Bodies|Pokémon Powers|other|Weakness or Resistance|or by|any|on|,| |your|opponent's|Active|Pokémon|those|that|by|effects|or)+$/i.test(w)&&{flags:{pierce:/effects/i.test(w),noWeak:/Weakness/.test(w),noResist:/Resistance/.test(w)}}],
  [/^this damage isn't affected by Weakness or Resistance$/i,()=>({flags:{noWeak:true,noResist:true}})],
  [/^put damage counters on (.+?) until its remaining HP is (\d+)$/i,([w,n])=>{const t=targetOf(w);return t&&op(function*(x){for(const u of yield* units(x,t))counters(x,u,Math.max(0,(left(u.b)-n)/10));},val(x=>Math.max(0,left(x.v)-n)*.8));}],
  [/^put (up to )?(\d+) damage counters? on (.+?)( in any way you like)?(?: for each (.+))?$/i,([up,n,w,any,e])=>{const t=targetOf(w),f=e&&amountOf(e);if(!t||e&&!f)return null;
    return op(function*(x){
      let k=n*(f?f(x):1);if(up){const z=yield* ask(x,askOption('Quantos contadores?',Array.from({length:k+1},(_,i)=>String(i)),{pick:()=>Math.min(k,Math.max(0,Math.floor(left(x.b)/10)-1))}));k=z||0;}
      if(any){let done=0;for(;done<k;done++){const u=yield* ask(x,askUnit('Contador '+(done+1)+' de '+k+': em qual Pokémon?',targets(t,x).filter(u=>left(u.b)>0&&!blocked(u.b,x)),{pick:prey((k-done)*10)}));if(!u)break;counters(x,u,1);}finish(x,done);return;}
      let done=0;for(const u of yield* units(x,t,{title:'Colocar '+k+' contador(es) em qual Pokémon?',pick:t.foe?prey(k*10):l=>[...l].sort((a,b)=>left(b.b)-left(a.b))[0]}))done+=counters(x,u,k);finish(x,done);
    },{guess:()=>+n,...val(x=>foes(t)*n*(f?f(x):1)*(any||t.k||t.active||t.self?9:9*Math.max(1,targets(t,x).length)))});}],
  [/^put (\d+) damage counters instead of \d+ on that Pokémon for this Special Condition$/i,([n])=>act(x=>{for(const u of x.last||[])if(u.b.cond==='Confuso')u.b.confused=+n;})],
  [/^(?:during Pokémon Checkup, put|put) (\d+) damage counters (?:on that Pokémon instead of 1|instead of 1 on .+?)(?: between turns)?$/i,([n])=>act(x=>{const b=x.last?.[0]?.b||x.v;if(b?.poison)b.poison=+n;},val(8))],
  [/^double the number of damage counters on (.+)$/i,([w])=>{const t=targetOf(w);return t&&op(function*(x){for(const u of yield* units(x,t))counters(x,u,u.b.dmg/10);},val(x=>sum(targets(t,x),u=>u.b.dmg)));}],
  [/^move all damage counters from (.+?) to (.+)$/i,([a,b])=>{const s=targetOf(a),t=targetOf(b);return s&&t&&op(function*(x){const [u]=yield* units(x,s,{title:'Tirar os contadores de qual Pokémon?',f:u=>u.b.dmg>0,pick:wounded});if(!u){finish(x,0);return;}const [v]=yield* units(x,t,{title:'Levar para qual Pokémon?',pick:prey(u.b.dmg)});if(!v)return;const k=u.b.dmg/10;if(counters(x,v,k))u.b.dmg=0;finish(x,k);},val(x=>Math.max(0,...targets(s,x).map(u=>u.b.dmg))));}],
  [/^move (up to )?(\d+|an?|any number of|as many) damage counters?(?: on| from) (.+?)(?: as you like)? to (.+?)(?: in any way you like)?$/i,([up,n,a,b])=>{const s=targetOf(a),t=targetOf(b.replace(/^another of your Pokémon$/i,'1 of your other Pokémon').replace(/^(?:their|any of your opponent's) other Pokémon$/i,"your opponent's Pokémon").replace(/^their Active/i,"your opponent's Active"));return s&&t&&moveCounters(s,t,/\d/.test(n)?+n:/^an?$/i.test(n)?1:99,!!up||/any|many/i.test(n));}],
  // cura e condições
  [/^heal (?:from this Pokémon )?the same amount of damage you did to .+?(?: from this Pokémon)?$/i,()=>act(x=>heal(x.b,x.d||0),val(x=>Math.min(30,x.b.dmg/3)))],
  [/^(?:you and your opponent )?heal (\d+|all) damage from (.+?)(?: with damage counters on them)?(?: for each (.+?))?(,? and (?:it recovers|remove|they recover).+)?$/i,([n,w,e,c])=>{const t=targetOf(w),f=e&&amountOf(e);return t&&(!e||f)&&op(function*(x){
    const k=n==='all'?999:n*(f?f(x):1);let done=0;for(const u of yield* units(x,t,{title:'Curar qual Pokémon?',f:u=>u.b.dmg>0||!!c,pick:wounded,foe:false})){done+=heal(u.b,k);if(c)cure(u.b);}finish(x,done);},
    {soft:t.k>0,can:x=>targets(t,x).some(u=>u.b.dmg>0||c&&conditionsOf(u.b).length),val:x=>{const l=targets(t,x).map(u=>Math.min(n==='all'?999:+n,u.b.dmg)/3);return t.k?Math.max(0,...l):sum(l,v=>v);}});}],
  [/^(.+?) (?:recovers? from|is no longer affected by) (?:all|any|that) Special Conditions?$/i,([w])=>{const t=targetOf(w);return t&&act(x=>{for(const u of targets(t,x))cure(u.b);},{can:x=>targets(t,x).some(u=>conditionsOf(u.b).length),...val(x=>targets(t,x).some(u=>conditionsOf(u.b).length)?12:0)});}],
  [/^remove (?:all|a|any) Special Conditions? from (.+)$/i,([w])=>{const t=targetOf(w);return t&&act(x=>{for(const u of targets(t,x))cure(u.b);},{can:x=>targets(t,x).some(u=>conditionsOf(u.b).length),...val(6)});}],
  [new RegExp('^(?:make )?(.+?)(?: is| are)?(?: now| both now)? ((?:(?:'+statusWord+')(?:, (?:and |or )?| and | or )?)+)$','i'),([w,k])=>{const t=targetOf(w),list=statusList(k);return t&&list&&op(function*(x){
    let l=list;if(/ or /.test(k)){const j=yield* ask(x,askOption('Qual condição?',list));l=[list[j||0]];}
    for(const u of yield* units(x,t,{foe:false}))l.forEach(z=>afflict(x,u.b,z));},val(x=>t.self||!t.foe&&t.active?-20:t.that?10:20+list.length*3));}],
  [/^choose (?:a Special Condition|((?:(?:Burned|Confused|Poisoned|Asleep|Paralyzed)(?:, (?:or )?| or )?)+))$/i,([w])=>op(function*(x){const l=w?statusList(w):Object.values(STATUS);x.status=l[yield* ask(x,askOption('Qual condição?',l,{pick:()=>l.indexOf('Paralisado')<0?0:l.indexOf('Paralisado')}))];})],
  [/^(.+?) is now affected by that Special Condition$/i,([w])=>{const t=targetOf(w);return t&&act(x=>{if(x.status)for(const u of targets(t,x))afflict(x,u.b,x.status);},val(25));}],
  // compras e mãos
  [/^draw (?:an?|(\d+))(?: more)? cards?(?: for each (.+))?$/i,([n,e])=>{const f=e&&amountOf(e);return (!e||f)&&act(x=>draws(x,(+n||1)*(f?f(x):1)),{can:x=>x.p.d.length>0,...val(x=>x.p.d.length>(+n||1)+3?12*Math.min(3,(+n||1)*(f?f(x):1)):-30)});}],
  [/^draw up to (\d+) cards$/i,([n])=>act(x=>draws(x,+n),{can:x=>x.p.d.length>0,...val(x=>x.p.d.length>+n+3?10*n:-30)})],
  [/^draw (\d+) cards from the bottom of your deck$/i,([n])=>act(x=>{x.p.h.push(...x.p.d.splice(-n));log(names[x.i]+' comprou do fundo do baralho.');},val(20))],
  [/^draw cards until you have (\d+) cards in your hand$/i,([n])=>act(x=>draws(x,n-handOf(x).length),{can:x=>handOf(x).length<n,...val(x=>x.p.d.length>8?Math.max(0,n-handOf(x).length)*8:0)})],
  [/^draw that many cards$/i,()=>act(x=>draws(x,x.n),val(x=>8))],
  [/^draw cards until you have (\d+) more cards? in your hand than your opponent$/i,([n])=>act(x=>draws(x,x.q.h.length+ +n-handOf(x).length),{can:x=>handOf(x).length<x.q.h.length+ +n,...val(x=>Math.max(0,x.q.h.length+ +n-handOf(x).length)*8)})],
  [/^each player draws cards until they have (\d+) cards in their hand$/i,([n])=>act(x=>{for(const s of [x.i,1-x.i])draws(x,n-(s===x.i?handOf(x):S.ps[s].h).length,s);},val(5))],
  [/^choose a card in your hand,? and discard the other cards$/i,()=>op(function*(x){const [k]=yield* ask(x,askCards('Qual carta fica na mão?',handOf(x),1,{need:1}));const l=handOf(x).filter(c=>c!==k);for(const c of l)x.p.discard.push(take(x.p.h,c.id));finish(x,l.length);},{can:x=>handOf(x).length>0,...val(x=>20-handOf(x).length*8)})],
  [/^draw cards until you have the same number of cards in your hand as your opponent$/i,()=>act(x=>draws(x,x.q.h.length-handOf(x).length),{can:x=>handOf(x).length<x.q.h.length,...val(x=>x.p.d.length>8?Math.max(0,x.q.h.length-handOf(x).length)*8:0)})],
  [/^(?:each player draws|have each player draw) (an?|\d+) cards?$/i,([n])=>act(x=>{draws(x,count(n));draws(x,count(n),1-x.i);},val(3))],
  [/^(your opponent|that player|they) draws? (an?|\d+) cards?$/i,([w,n])=>act(x=>draws(x,count(n),/^your/i.test(w)?1-x.i:x.who??1-x.i),val(-6))],
  [/^(your opponent|each player|that player|you)? ?shuffles? (?:their|your) hand into (?:their|your) deck(?:(?:,? and|, then) draws? (\d+) cards?)?$/i,([w,n])=>act(x=>{const sides=/each/i.test(w||'')?[x.i,1-x.i]:/opponent/i.test(w||'')?[1-x.i]:/that/i.test(w||'')?[x.who??1-x.i]:[x.i];x.done={};
    for(const s of sides){const p=S.ps[s],back=p.h.filter(c=>c!==x.c);x.done[s]=back.length;for(const c of back)p.d.push(take(p.h,c.id));shuffle(p.d);if(n)draw(s,+n);}x.back=back_(x);finish(x,sum(sides,s=>x.done[s]));},{val:x=>/opponent|that/i.test(w||'')?x.q.h.length*4-(n||0)*4:(n||6)*7-handOf(x).length*9-(/each/i.test(w||'')?((n||0)-x.q.h.length)*3:0)})],
  [/^each player shuffles their hand and puts it on the bottom of their deck$/i,()=>act(x=>{x.done={};for(const s of [x.i,1-x.i]){const p=S.ps[s],l=shuffle(p.h.filter(c=>c!==x.c));x.done[s]=l.length;for(const c of l)p.d.push(take(p.h,c.id));}finish(x,x.done[0]+x.done[1]);},val(x=>30-handOf(x).length*8+x.q.h.length*3))],
  [/^each player draws (?:a card|(\d+) cards) for each of their remaining Prize cards$/i,([n])=>act(x=>{for(const s of [x.i,1-x.i])draw(s,(+n||1)*S.ps[s].pr.length);})],
  [/^(?:shuffle the cards in your hand and put them|shuffle your hand and put it) on the bottom of your deck$/i,()=>act(x=>{const l=shuffle(handOf(x));for(const c of l)x.p.d.push(take(x.p.h,c.id));finish(x,l.length);},val(x=>-handOf(x).length*7))],
  [/^discard your hand$/i,()=>act(x=>{const l=handOf(x);for(const c of l)x.p.discard.push(take(x.p.h,c.id));x.got=l;finish(x,l.length);log(names[x.i]+' descartou a mão.');},{guess:x=>handOf(x).length,...val(x=>-9*handOf(x).length)})],
  [/^(?:your opponent|that player) discards (an?|\d+) cards? from their hand$/i,([n])=>op(function*(x){const l=yield* choose(x,x.q.h,[{f:()=>true,min:count(n),max:count(n)}],{title:'Descarte da mão',who:1-x.i,owner:x.q,pick:junk(x.q,count(n))});for(const c of l)x.q.discard.push(take(x.q.h,c.id));x.got=l;finish(x,l.length);log(names[1-x.i]+' descartou: '+listed(l)+'.');},val(x=>Math.min(count(n),x.q.h.length)*9))],
  [/^your opponent discards (\d+) more cards$/i,([n])=>clause('Your opponent discards '+n+' cards from their hand')],
  [/^your opponent discards cards from their hand until they have (\d+) cards in their hand$/i,([n])=>op(function*(x){const k=x.q.h.length-n;if(k<=0)return;const l=yield* choose(x,x.q.h,[{f:()=>true,min:k,max:k}],{title:'Descarte da mão',who:1-x.i,owner:x.q,pick:junk(x.q,k)});for(const c of l)x.q.discard.push(take(x.q.h,c.id));log(names[1-x.i]+' descartou: '+listed(l)+'.');},{can:x=>x.q.h.length>n,...val(x=>(x.q.h.length-n)*9)})],
  [/^discard random cards from your opponent's hand until they have (\d+) cards in their hand$/i,([n])=>act(x=>randomHand(x,x.q.h.length-n,'discard'),val(x=>Math.max(0,x.q.h.length-n)*9))],
  [/^(?:your opponent chooses (an?|\d+) cards? from their hand and (shuffles|puts) (?:that card|those cards|it|them) (?:into|on the bottom of) their deck)$/i,([n,v])=>op(function*(x){const l=yield* choose(x,x.q.h,[{f:()=>true,min:count(n),max:count(n)}],{title:'Da mão para o baralho: escolha',who:1-x.i,owner:x.q,pick:junk(x.q,count(n))});for(const c of l)take(x.q.h,c.id);send(x,x.q,l,v==='puts'?'bottom':'deck');finish(x,l.length);},val(x=>Math.min(count(n),x.q.h.length)*8))],
  [/^(discard|choose) (an?|\d+) random cards? from your opponent's hand$/i,([v,n])=>act(x=>randomHand(x,count(n),/^d/i.test(v)?'discard':'')  ,val(x=>x.q.h.length?12*count(n):0))],
  [/^your opponent reveals (?:that card|those cards) and (shuffles (?:it|them) into|puts (?:it|them) on the bottom of) their deck$/i,([v])=>act(x=>{for(const c of x.got)take(x.q.h,c.id);send(x,x.q,x.got,/bottom/.test(v)?'bottom':'deck');log(names[1-x.i]+' mostrou '+listed(x.got)+' e devolveu ao baralho.');})],
  [/^(?:your opponent reveals|look at|have your opponent reveal|reveal) (?:their|your opponent's) hand$/i,()=>act(x=>{x.seen=[...x.q.h];x.zone='q.h';log(names[1-x.i]+' mostrou a mão: '+listed(x.q.h)+'.');if(!isBot(x.i))x.note=x.q.h;},val(4))],
  [/^put 1 cards you find there back$/i,()=>op(function*(x){const l=(x.seen||[]).filter(c=>seenPile(x).includes(c)),[c]=yield* ask(x,askCards('Qual carta fica no topo?',l,1,{need:1,pick:x.zone==='q.d'?junk(x.q,1):best(x.p,1)}));x.seen=l.filter(z=>z!==c);},val(4))],
  [/^attach (.+?) you find there to (.+?)( in any way you like)?$/i,([w,to])=>{const g=groupsOf(w),t=targetOf(to);return g&&t&&op(x=>attachTo(x,seenPile(x),g.map(y=>({...y,min:0,f:c=>(x.seen||[]).includes(c)&&y.f(c)})),t),{quiet:true,...val(x=>targets(t,x).length?25:0)});}],
  [/^(?:you )?(?:may )?(discard|choose|put|shuffle|reveal) ((?:up to \d+|an?|\d+|all|any number of)(?: of)? .*?)(?:cards? )?(?:you find )?there( and (?:put|shuffle|discard) (?:it|them|that card|those cards|those Pokémon) .+| into .+| onto .+| on (?:the|top) .+)?$/i,([v,w,to])=>{
    const g=groupsOf(/ (?:cards?)?$/.test(w)&&!/Pokémon $|Energy $/.test(w)?w.trim()+(/cards?$/.test(w.trim())?'':' cards'):w.trim());if(!g||/^(?:choose|put|shuffle|reveal)$/i.test(v)&&!to)return null;
    const dest=/discard/i.test((to||'')+(/^discard/i.test(v)?' discard':''))?'discard':/bench/i.test(to)?'bench':/hand/i.test(to)?'hand':/bottom/i.test(to)?'bottom':/top/i.test(to)?'top':/lost/i.test(to)?'lost':'deck';
    return op(x=>fromSeen(x,g,dest),{soft:true,quiet:true,...val(x=>14)});}],
  [/^put (the other cards|the rest|them|those cards|the cards|the revealed cards|the other card|it|that card)(?: back)?(?: (in any order|on top of your deck|on the top of your deck|on the bottom of your deck|on top of their deck|on the bottom of their deck|into your hand|in your discard pile|in any order on top of your deck|on top of your deck in any order|on the bottom of your deck in any order|into your deck|in the Lost Zone))?$/i,([w,to])=>restOfSeen(to||'in any order')],
  [/^(shuffle|discard|return) (?:the other cards|the rest|those cards|them|the revealed cards|the other card|any revealed [\wé]+|that card|those (?!Pokémon and )[\wé{}]+(?: [\wé{}]+)*)(?: (?:back )?into (?:your|their|your opponent's) deck)?$/i,([v])=>restOfSeen(/^d/i.test(v)?'discard':'shuffle')],
  [/^(?:your opponent|they|that player) shuffles the other cards(?: back)? into their deck$/i,()=>restOfSeen('shuffle')],
  [/^shuffle the other cards and put them on the bottom of your deck$/i,()=>restOfSeen('on the bottom')],
  [/^(?:look at|reveal) the (top|bottom) (?:(\d+) )?cards? of (your|your opponent's|either player's) deck(?: and put them back(?: on top of (?:your|their|that player's) deck)? in any order)?$/i,([w,n,who],all)=>/put them back/i.test(all)?op(function*(x){
      let side=/opp/i.test(who)?1-x.i:x.i;if(/either/i.test(who))side=(yield* ask(x,askOption('De qual baralho?',['Meu','Do adversário'])))?1-x.i:x.i;
      yield* reorder(x,S.ps[side],+n||1,side===x.i);},val(4)):act(x=>{const p=/opp/i.test(who)?x.q:x.p,k=+n||1;x.seen=/bottom/i.test(w)?p.d.slice(-k):p.d.slice(0,k);x.zone=p===x.q?'q.d':'p.d';x.where=w.toLowerCase();x.picked=[];log(names[x.i]+' olhou '+x.seen.length+' carta(s) do '+(/bottom/i.test(w)?'fundo':'topo')+' do baralho'+(p===x.q?' adversário':'')+'.');},{peek:true,can:x=>(/opp/i.test(who)?x.q:x.p).d.length>0,...val(6)})],
  [/^(?:you may )?have your opponent shuffle their deck$/i,()=>act(x=>shuffle(x.q.d))],
  [/^(?:any attached cards, damage counters, .+ remain on the new Pokémon|if you switched a Pokémon in this way, put this card into your deck|your opponent discards first|(?:then, )?(?:that player )?shuffles? (?:your|their) deck)$/i,()=>({nop:true})],
  [/^(?:then, )?(?:shuffle your deck|that player shuffles their deck|your opponent shuffles their deck(?: afterward)?|shuffle their deck|your opponent does this first|your opponent switches first|if this Pokémon is no longer your Active Pokémon, this effect ends)$/i,()=>({nop:true})],
  // baralho e descarte
  [new RegExp('^(?:you may )?search your deck for (.+?),?(?: and)?(?: then)? (?:put|place) (?:it|them|that card|those cards|those Pokémon|that Pokémon) ('+DEST+')$','i'),([w,to])=>{const g=groupsOf(w);return g&&op(x=>fetch(x,/bench/i.test(to)?g.map(y=>({...y,f:c=>c.k==='P'&&y.f(c)})):g,to),{can:x=>x.p.d.length>0&&(!/bench/i.test(to)||freeSlots(x.p)>0),...val(x=>x.p.d.length>5&&(!/bench/i.test(to)||freeSlots(x.p)>0)?Math.min(40,14*sum(g,y=>Math.min(3,y.max))):0)});}],
  [/^search your deck for (.+?),? and attach (?:it|them) to (.+?)( in any way you like)?$/i,([w,to])=>{const g=groupsOf(w),t=targetOf(to);return g&&t&&op(x=>attachTo(x,x.p.d,g,t,{hidden:true}),{can:x=>targets(t,x).length>0&&x.p.d.length>0,...val(x=>x.p.d.some(c=>g.some(y=>y.f(c)))&&targets(t,x).length?16*Math.min(3,g[0].max):0)});}],
  [/^search your deck for (.+?),? and discard (?:it|them)$/i,([w])=>{const g=groupsOf(w);return g&&op(x=>fetch(x,g,'discard'),val(4));}],
  [/^search your deck for (an?|up to \d+|\d+) cards?(?: that evolves?| that evolve) from (.+?),? and put (?:it|them|each of them|that card|those cards) onto (?:.+?) to evolve (?:it|them)(?: .*)?$/i,([n,w])=>{const t=targetOf(w);return t&&op(x=>evolveFromDeck(x,t,()=>true),{can:x=>targets(t,x).length>0,...val(25)});}],
  [/^search your deck for (an?|up to \d+|\d+) (.+?) that evolves? from (.+?),? and put (?:it|them|that card) onto (?:.+?) to evolve (?:it|them)$/i,([n,k,w])=>{const t=targetOf(w),f=filterOf(k);return t&&f&&op(x=>evolveFromDeck(x,t,f),{can:x=>targets(t,x).length>0,...val(25)});}],
  [/^for each of (those Pokémon|your .+?), search your deck for an? (.+?) and attach it to (?:that|it|the).*$/i,([w,c])=>{const t=targetOf(w),g=groupsOf('a '+c);return t&&g&&op(x=>attachTo(x,x.p.d,g,{...t,k:0},{hidden:true,each:true}),{can:x=>targets(t,x).length>0,...val(x=>16*targets(t,x).length)});}],
  [/^for each of (those Pokémon|your .+?), search your deck for a card that evolves from (?:that Pokémon|it) and put it onto (?:that Pokémon|it) to evolve it$/i,([w])=>{const t=targetOf(w);return t&&op(x=>evolveFromDeck(x,{...t,k:0},()=>true),val(x=>20*targets(t,x).length));}],
  [/^(?:choose|discard) (an?|up to \d+)(?: in any combination of)? Pokémon Tools?(?: cards?)?( or Special Energy(?: cards?)?)?(?: (?:attached to|from) (any Pokémon|1 of your opponent's Pokémon))?,? (?:and|or) (?:any )?Stadiums?(?: cards?)? in play(?: «\w+»)?,?(?: and (put|discard) (?:it|them|those cards)(?: in the Lost Zone)?)?$/i,([n,sp,who_,how])=>{
    const max=count(n.replace(/up to /i,'')),foe=/opponent/i.test(who_||''),f=c=>c.k==='T'||!!sp&&c.special;
    const some=(x,i)=>unitsOf(S.ps[i]).some(u=>pieces(u.b,f).length);
    return op(x=>wreck(x,max,/up to/i.test(n),foe,!!sp,/put/i.test(how||'')),{can:x=>!!S.stadium||some(x,1-x.i)||!foe&&some(x,x.i),...val(x=>some(x,1-x.i)?12:S.stadium?3:0)});}],
  [/^search your deck for (an? .+? card) for each of your Benched (.+?) and attach it to that Pokémon$/i,([w,who_])=>{
    const g=groupsOf(w),f=filterOf(who_);if(!g||!f)return null;
    const spots=(x,had=[])=>unitsOf(x.p,(b,j)=>j>0&&f(b.c,b)&&!had.includes(b));
    return op(function*(x){
      begin(x);const n=spots(x).length,l=yield* choose(x,x.p.d,[{...g[0],min:0,max:n}],{title:'Busque',of:'no baralho',hidden:true,pick:l=>l.slice(0,n)}),had=[];
      for(const c of l){
        const free=spots(x,had),same=new Set(l.map(c=>c.n)).size===1&&l.length===n;
        const u=free.length===1||same?free[0]:yield* ask(x,askUnit('Quem recebe '+show(c.n)+'?',free,{pick:fuel(x.p)}));
        had.push(u.b);take(x.p.d,c.id);u.b.en.push(c);log(show(u.b.c.n)+' recebeu '+show(c.n)+'.');
      }
      shuffle(x.p.d);finish(x,l.length);
    },{can:x=>spots(x).length>0&&x.p.d.length>0,...val(x=>spots(x).length*15)});}],
  [/^search your deck for (an?|\d+) cards?$/i,([n])=>op(function*(x){begin(x);const l=yield* choose(x,x.p.d,[{f:()=>true,min:count(n),max:count(n)}],{title:'Busque',of:'no baralho'});x.got=l;finish(x,l.length);},val(14))],
  [/^shuffle your deck, then put (?:that card|those cards) on top of it(?: in any order)?$/i,()=>op(function*(x){const l=yield* arrange(x,x.got,best(x.p,1));for(const c of l)take(x.p.d,c.id);shuffle(x.p.d);x.p.d.unshift(...l);})],
  [new RegExp('^(put|shuffle|return|discard) (.+?) (?:from (your|your opponent\'s) (discard pile|hand)(?: or your hand)?) ?('+DEST+')?(?: in any order)?$','i'),([v,w,who,from,to])=>{
    const g=groupsOf(w),foe=/opp/i.test(who);if(!g||!to&&!/^discard/i.test(v))return null;const src=foe?'opponent '+from:from,dest=to||'discard';
    return op(function*(x){
      const p=foe?x.q:x.p,pile=pileOf(x,src),room=/bench/i.test(dest)?freeSlots(p):99;
      if(/discard/i.test(from)&&/hand/i.test(dest)&&!foe&&x.src!=='attack'&&noRecover(p)){log('O adversário impede cartas do descarte de irem para a mão.');finish(x,0);return;}
      const all=g.length===1&&g[0].min>=99,l=all?pile.filter(c=>c!==x.c&&g[0].f(c)):yield* choose(x,pile,/bench/i.test(dest)?g.map(y=>({...y,f:c=>c.k==='P'&&y.f(c)})):g,{title:/hand/i.test(from)?'Da mão, escolha':'Do descarte, escolha',room,owner:p,pick:/hand/i.test(from)?l=>g[0].min<g[0].max&&!x.greedy?[]:junk(p,g[0].max)(l):undefined});
      for(const c of l)take(pile,c.id);send(x,p,l,dest);x.got=l;if(!foe&&/hand/i.test(from)&&dest==='discard'&&/can.t choose a card you discarded/i.test((x.src==='ability'?x.b?.c.abilityText:trainerText[x.c?.n])||''))x.paid=l;finish(x,l.length);log(names[foe?1-x.i:x.i]+': '+listed(l)+' '+zone(dest)+'.');
      if(/bench/i.test(dest))x.last=unitsOf(p,b=>l.includes(b.c));
    },{soft:true,cost:/hand/i.test(from)&&!foe,guess:x=>Math.min(g[0].max,pileOf(x,src).filter(c=>c!==x.c&&g[0].f(c)).length),can:x=>(!/hand/i.test(from)||foe||g[0].min!==g[0].max||g[0].min>=99||g[0].count||pileOf(x,src).filter(c=>c!==x.c&&g[0].f(c)).length>=g[0].min)&&pileOf(x,src).some(c=>c!==x.c&&g.some(y=>y.f(c)))&&!(/discard/i.test(from)&&/hand/i.test(dest)&&!foe&&x.src!=='attack'&&noRecover(x.p))&&(!/bench/i.test(dest)||freeSlots(foe?x.q:x.p)>0),need:g[0].count?0:sum(g,y=>y.min),
      val:x=>/hand/i.test(from)?foe?10:-7*sum(g,y=>y.min>=99?handOf(x).length:y.min):pileOf(x,src).some(c=>g.some(y=>y.f(c)))?(foe?3:/hand|bench/i.test(dest)?13:x.p.d.length<10?15:3)*Math.min(3,g[0].max):0});}],
  [/^attach (.+?) from your ((?:opponent's )?(?:hand|discard pile)) to (.+?)( in any way you like)?$/i,([w,from,to])=>{if(/^opp/i.test(from))to=to.replace(/^their /i,"your opponent's ");const g=groupsOf(w),each=/^each of /i.test(to),t=targetOf(to.replace(/^each of (?=them|those)/i,''));return g&&t&&op(x=>attachTo(x,pileOf(x,from),g,t,{each:each||/^each of/i.test(to)}),
    {soft:true,can:x=>pileOf(x,from).some(c=>g.some(y=>y.f(c)))&&targets(t,x).length>0,...val(x=>pileOf(x,from).some(c=>g.some(y=>y.f(c)))&&targets(t,x).length?18*Math.min(3,g[0].max):0)});}],
  [/^choose (.+?) from your discard pile(?: up to (?:the (?:number|amount) of )?(.+?))? and attach them to (.+?)(?: in any way you like)?$/i,([w,n,to])=>{const f=filterOf(w),a=n&&amountOf(n),t=targetOf(to);return f&&t&&(!n||a)&&op(x=>attachTo(x,x.p.discard,[{f,min:0,max:99,count:a}],t),{can:x=>x.p.discard.some(c=>f(c)),...val(30)});}],
  [/^choose (up to )?(\d+) of your (.+?) and attach (.+?) from your (hand|discard pile) to each of them$/i,([up,n,w,c,from])=>{const t=targetOf('1 of your '+w),g=groupsOf(c);return t&&g&&op(x=>attachTo(x,pileOf(x,from),g,t,{each:true,max:+n}),val(30));}],
  [/^(?:discard|put) the (top|bottom) (?:(\d+) )?cards? of (your|your opponent's|each player's) deck(?: (in(?:to)? the Lost Zone|into your hand))?$/i,([b,n,who,to])=>act(x=>{const k=+n||1;
    if(to){const p=/opp/i.test(who)?x.q:x.p,l=p.d.splice(0,k);send(x,p,l,to);x.got=l;finish(x,l.length);return;}
    if(/each/i.test(who)){mill(x,x.i,k);mill(x,1-x.i,k);}else mill(x,/opp/i.test(who)?1-x.i:x.i,k,/bottom/i.test(b));},{guess:()=>+n||1,...val(/opp/i.test(who)?8*Math.min(3,+n||1):-6)})],
  [/^discard (an? .+?) and (an? .+?)(?: attached to| from) this Pokémon$/i,([a,b])=>{const fs=[a,b].map(w=>filterOf(w.replace(/^an? /i,''))),t=targetOf('this Pokémon');return fs.every(Boolean)&&op(function*(x){let n=0;const got=[];for(const f of fs){yield* strip(x,t,f,[1,1],'discard');n+=x.n;got.push(...x.got);}x.got=got;finish(x,n);},{soft:true,need:2,cost:true,drop:2,guess:()=>2,can:x=>fs.every(f=>pieces(x.b,f).length),...val(0)});}],
  // Energias e Ferramentas em jogo
  [new RegExp('^(discard|put|shuffle) (.+?)(?: attached to| from)(?: among)? (.+?)(?: ('+DEST+')(?: in any way you like)?)?$','i'),([v,w,who,to])=>{
    const m=w.match(/^(up to \d+|an?|\d+|all|any (?:amount|number) of|as many)(?: of)? (.+?)(?: cards?)?(?: as you like)?$/i),q=m&&span(m[1]),t=targetOf(who);if(!q||!t||!to&&!/^discard/i.test(v)||!/Energy|Tools?|Capsules?|attached/i.test(w))return null;
    const f=/^cards?$/i.test(m[2])?()=>true:filterOf(m[2].replace(/ and /,' and '));if(!f)return null;
    const mine=!t.foe&&!/«|opponent/.test(who);
    return op(x=>strip(x,t,(c)=>c.k==='E'&&/^Energy$/i.test(m[2])||f(c),q,to||'discard',{share:mine&&!t.self||!!q[0]!==!!q[1]||/^your opponent's Pokémon$/i.test(who)&&q[1]<99,want:()=>true}),{soft:true,need:q[0],cost:mine&&!t.that,drop:mine&&!q[0]?0:mine?Math.min(q[1],99):0,
      guess:x=>Math.min(q[1],sum(targets(t,x),u=>pieces(u.b,c=>c.k==='E'&&/^Energy$/i.test(m[2])||f(c)).length)),can:x=>targets(t,x).some(u=>pieces(u.b,c=>c.k==='E'&&/^Energy$/i.test(m[2])||f(c)).length),
      val:x=>mine?0:targets(t,x).some(u=>!blocked(u.b,x)&&pieces(u.b,c=>c.k==='E'&&/^Energy$/i.test(m[2])||f(c)).length)?15*Math.min(2,q[1]):0});}],
  [/^discard all Pokémon Tools and Special Energy (?:attached to|from) (.+)$/i,([w])=>{const t=targetOf(w);return t&&op(x=>strip(x,t,c=>c.k==='T'||c.special,[99,99],'discard'),{can:x=>targets(t,x).some(u=>pieces(u.b,c=>c.k==='T'||c.special).length),...val(x=>targets(t,x).some(u=>pieces(u.b,c=>c.k==='T'||c.special).length)?15:0)});}],
  [/^discard a Pokémon Tool and a Special Energy from (.+)$/i,([w])=>{const t=targetOf(w);return t&&op(function*(x){const [u]=yield* units(x,t,{f:u=>pieces(u.b,c=>c.k==='T'||c.special).length});if(!u)return;x.last=[u];const that=targetOf('that Pokémon');yield* strip(x,that,c=>c.k==='T',[1,1],'discard');x.last=[u];yield* strip(x,that,c=>c.special,[1,1],'discard');},{can:x=>targets(t,x).some(u=>pieces(u.b,c=>c.k==='T'||c.special).length),...val(x=>targets(t,x).some(u=>pieces(u.b,c=>c.k==='T'||c.special).length)?20:0)});}],
  [/^move (up to \d+|an?|\d+|all|any (?:amount|number) of|as many)(?: of)? (.*?)(?:Energy|Energy cards?)(?: attached to| from) (.+?) to (.+?)( in any way you like)?$/i,([n,w,a,b,any])=>{
    const q=span(n),f=w.trim()?filterOf(w.trim()+' Energy'):c=>c.k==='E',s=targetOf(a),t=targetOf(b.replace(/^another of (your opponent's|your|their)/i,'1 of $1 other').replace(/^(1 of )?their /i,(m,o)=>(o||'')+"your opponent's ").replace(/^your other Pokémon$/i,'your Pokémon'));return q&&f&&s&&t&&moveEnergy(s,t,f,q,!!any);}],
  // Estádio
  [/^discard (?:a|any|that|the) Stadium(?: card)?(?: in play)?$|^discard (?:it|that Stadium)$/i,()=>act(x=>{finish(x,S.stadium?1:0);dropStadium();},{can:()=>!!S.stadium,...val(()=>S.stadium?3:0)})],
  // troca de lugar
  [/^(?:switch this Pokémon|switch it|switch that Pokémon|switch your Active Pokémon|switch (?:your|their) Active (.+?)) with (?:1 of )?(?:your|their) Benched (.+)$/i,([a,w])=>{const f=filterOf(w),g=a?filterOf(a):()=>true;return f&&g&&op(function*(x){if(!x.p.b[0]||!g(x.p.b[0].c,x.p.b[0])){finish(x,0);return;}yield* replaceActive(x,x.i,x.i,f);},{soft:true,can:x=>benched(x.p,b=>f(b.c,b)).length>0&&g(x.p.b[0].c,x.p.b[0]),val:x=>{const l=benched(x.p,b=>f(b.c,b)),v=x.v;return l.length?Math.max(...l.map(u=>activeScore(x.p,u.b,v)))-activeScore(x.p,x.p.b[0],v)>30?25:0:0;}});}],
  [/^switch (?:1 of your|this) Benched (.+?) with your Active Pokémon$/i,([w])=>clause('Switch your Active Pokémon with 1 of your Benched '+w)],
  [/^switch (?:this Pokémon|it|that Pokémon|in that Pokémon) (?:with your Active Pokémon|to the Active Spot)$/i,(_,all)=>act(x=>{const b=/this|it /.test(all)&&!(/it /.test(all)&&x.last)?x.b:x.last?.[0]?.b||x.b,i=sideOf(b),j=i<0?-1:S.ps[i].b.indexOf(b);if(j>0){x.old=S.ps[i].b[0];swap(S.ps[i],j);finish(x,1);log(show(b.c.n)+' virou o Pokémon ativo.');}else finish(x,0);},{can:x=>!/this/.test(all)||x.p.b.indexOf(x.b)>0,val:x=>activeScore(x.p,x.b,x.v)-activeScore(x.p,x.p.b[0],x.v)>30?20:0})],
  [/^each player switches their Active Pokémon with 1 of their Benched Pokémon$/i,()=>op(function*(x){yield* replaceActive(x,1-x.i,1-x.i);yield* replaceActive(x,x.i,x.i);},{can:x=>benched(x.p).length+benched(x.q).length>0,...val(5)})],
  [/^switch out your opponent's Active Pokémon to the Bench$|^your opponent (?:chooses 1 of their Benched Pokémon and )?switches (?:it with )?their Active Pokémon(?: with 1 of their Benched Pokémon)?$|^your opponent chooses 1 of their Benched Pokémon and switches it with their Active Pokémon$|^your opponent switches their Active Pokémon with 1 of their Benched Pokémon$/i,()=>op(x=>replaceActive(x,1-x.i,1-x.i),{can:x=>benched(x.q).length>0,...val(x=>benched(x.q).length?5:0)})],
  [/^(?:switch in|switch) 1 of your opponent's Benched (.+?)(?: to the Active Spot| with (?:their Active|your opponent's Active) Pokémon)$/i,([w])=>{const f=filterOf(w);return f&&op(x=>replaceActive(x,1-x.i,x.i,f),{soft:true,can:x=>benched(x.q,b=>f(b.c,b)).length>0,val:x=>x.src==='attack'?10:gust(x.p).length&&chance(AGGRO)?45:0});}],
  // Pokémon que saem de jogo
  [new RegExp('^(?:put|shuffle|discard) (.+?)( and all (?:attached cards|cards attached to (?:it|them|those Pokémon)))?(?: ('+DEST+'))?$','i'),([w,all,to])=>{const t=targetOf(w);if(!t||!to&&!all||!all&&t.that&&!t.self)return null;return op(function*(x){const l=yield* units(x,t,{title:'Qual Pokémon?',pick:t.foe?prey(60):wounded});for(const u of [...l])leave(x,u,to||'discard',all?'':'mons');x.got=l.map(u=>u.b.c);finish(x,l.length);yield* fillActive(x);},{soft:true,can:x=>targets(t,x).length>0&&(t.foe||x.p.b.filter(Boolean).length>1),...val(x=>t.foe?40:x.p.b.filter(Boolean).length>1&&targets(t,x).some(u=>left(u.b)<40)?10:-25)});}],
  [/^devolve (each of your opponent's evolved Pokémon|1 of your opponent's evolved Pokémon|it) by (?:putting|shuffling) the highest Stage Evolution card on it (into .+)$/i,([w,to])=>{const t=targetOf(w);return t&&op(function*(x){for(const u of yield* units(x,t,{f:u=>u.b.stack.length>1}))devolve(x,u,/shuff/i.test(to)||/deck/i.test(to)?'deck':'hand');},val(x=>18*targets(t,x).length));}],
  [/^(?:knock out (.+)|(it|that Pokémon|.+?) (?:is|are|will be) Knocked Out)$/i,([a,b])=>{const t=targetOf(a||b);return t&&op(function*(x){let k=0;for(const u of yield* units(x,t,{title:'Nocautear qual Pokémon?',pick:prey(999)}))k+=kill(x,u);finish(x,k);},{can:x=>targets(t,x).length>0,...val(x=>t.foe||t.that?120:t.self?-60:30)});}],
  // prêmios
  [/^take (an?|\d+)(?: more)? Prize cards?$/i,([n])=>act(x=>{const l=x.p.pr.splice(0,count(n));x.p.h.push(...l);log(names[x.i]+' pegou '+l.length+' prêmio(s) pelo efeito.');},val(80))],
  [/^(?:look at your face-down Prize cards|look at 1 of your (?:opponent's )?face-down Prize cards|turn (?:1|all|up to \d+) of your (?:face-down )?Prize cards face up)$/i,(_,all)=>act(x=>{if(/^turn 1 /i.test(all)){const c=anyOf(x.p.pr);x.got=c?[c]:[];if(c)log('Prêmio virado: '+show(c.n)+'.');}else tell(x.i,'Seus prêmios: '+listed(x.p.pr)+'.');},val(1))],
  // formas com redação própria
  [/^this attack does (\d+) damage to your opponent's Pokémon (\d+) times$/i,([n,k])=>op(function*(x){const m=new Map();for(let z=0;z<k;z++){const u=yield* ask(x,askUnit('Dano '+(z+1)+' de '+k+': em qual Pokémon?',unitsOf(x.q),{pick:l=>l.find(u=>left(u.b)-(m.get(u.b)||0)<=(k-z)*n&&left(u.b)>(m.get(u.b)||0))||l[0]}));m.set(u.b,(m.get(u.b)||0)+ +n);}for(const [b,d] of m)hit(x,unitOf(b),d);},val(n*k*.8))],
  [/^(?:put|during Pokémon Checkup, put) (\d+) more damage counters on (.+)$/i,([n,w])=>clause('Put '+n+' damage counters on '+w)],
  [/^reveal (.+?) from your hand$/i,([w])=>{const g=groupsOf(w);return g&&op(function*(x){const l=yield* choose(x,x.p.h,g,{title:'Mostre da mão: escolha',pick:l=>l});x.got=l;finish(x,l.length);log(names[x.i]+' mostrou: '+listed(l)+'.');},{guess:x=>handOf(x).filter(c=>g[0].f(c)).length});}],
  [/^switch a card from your hand with the top card of your deck$/i,()=>op(function*(x){const [c]=yield* ask(x,askCards('Qual carta vai para o topo do baralho?',handOf(x),1,{need:1,pick:junk(x.p,1)}));if(!c)return;const t=x.p.d.shift();x.p.d.unshift(take(x.p.h,c.id));if(t)x.p.h.push(t);},{can:x=>handOf(x).length>0&&x.p.d.length>0,...val(5)})],
  [/^(?:choose|put) an? card in your hand that evolves from this Pokémon and put it onto this Pokémon to evolve it$/i,()=>op(function*(x){const [c]=yield* ask(x,askCards('Qual evolução?',handOf(x).filter(c=>c.k==='P'&&comesFrom(c.prev,x.b.c)),1,{need:1}));if(!c){finish(x,0);return;}take(x.p.h,c.id);evolveOnto(x,x.b,c);x.last=[unitOf(x.b)];finish(x,1);},{can:x=>handOf(x).some(c=>c.k==='P'&&comesFrom(c.prev,x.b.c)),...val(25)})],
  [/^search your deck for (.+?) and switch it with this Pokémon$/i,([w])=>{const g=groupsOf(w);return g&&op(x=>replaceCard(x,x.p.d,g,unitOf(x.b),'deck'),val(20));}],
  [/^choose (an? .+?) in your discard pile,? and switch it with (1 of your .+)$/i,([w,to])=>{const g=groupsOf(w),t=targetOf(to);return g&&t&&op(function*(x){const [u]=yield* units(x,t,{title:'Trocar qual Pokémon?'});if(u)yield* replaceCard(x,x.p.discard,g,u,'discard');},{can:x=>x.p.discard.some(c=>g[0].f(c))&&targets(t,x).length>0,...val(6)});}],
  [/^search your deck for (.+?) and put it onto this Pokémon to evolve it$/i,([w])=>{const g=groupsOf(w);return g&&op(function*(x){begin(x);const [c]=yield* choose(x,x.p.d,g,{title:'Busque',of:'no baralho',hidden:true});if(c){take(x.p.d,c.id);evolveOnto(x,x.b,c);}shuffle(x.p.d);finish(x,c?1:0);},val(25));}],
  [/^search your deck for a card that has no Abilities and evolves from (.+?),? and put it onto that Pokémon to evolve it$/i,([w])=>{const t=targetOf(w);return t&&op(x=>evolveFromDeck(x,t,c=>!c.ability),{can:x=>targets(t,x).length>0,...val(25)});}],
  [/^search your deck for (an?|\d+) cards?, shuffle your deck, then put (?:that card|those cards) on top of it(?: in any order)?$/i,([n])=>({seq:[clause('Search your deck for '+n+' cards'),clause('Shuffle your deck, then put those cards on top of it')]})],
  [/^search your deck for (up to \d+ .+?|an? .+?) or (up to \d+ .+?|\d+ .+?|an? .+?),? (?:and )?put (it|them) into your hand$/i,([a,b])=>{const l=[a,b].map(w=>clause('Search your deck for '+w+', put them into your hand'));return l.every(Boolean)&&{options:l.map(o=>[o]),labels:['Buscar a primeira opção','Buscar a segunda opção']};}],
  [/^(?:you )?may search for an additional Pokémon in this way$/i,()=>clause('Search your deck for a Pokémon, put it into your hand')],
  [/^draw cards until you have as many cards in your hand as (?:you have )?(.+?)(?: you have)?(?: in play)?$/i,([w])=>{const f=amountOf('of your '+w.replace(/^your /i,''));return f&&act(x=>draws(x,f(x)-handOf(x).length),{can:x=>f(x)>handOf(x).length-1,...val(x=>Math.max(0,f(x)-handOf(x).length)*8)});}],
  [/^count the cards in your hand, shuffle those cards into your deck, then draw that many cards plus (\d+)$/i,([n])=>act(x=>{const l=handOf(x);for(const c of l)x.p.d.push(take(x.p.h,c.id));shuffle(x.p.d);draws(x,l.length+ +n);},val(8))],
  [/^your opponent counts the cards in their hand, shuffles those cards, and puts them on the bottom of their deck$/i,()=>act(x=>{const l=shuffle([...x.q.h]);for(const c of l)x.q.d.push(take(x.q.h,c.id));finish(x,l.length);},val(8))],
  [/^they draw that many cards$/i,()=>act(x=>draws(x,x.n,1-x.i))],
  [/^your opponent shuffles their hand and puts it on the bottom of their deck$/i,()=>act(x=>{const l=shuffle([...x.q.h]);for(const c of l)x.q.d.push(take(x.q.h,c.id));finish(x,l.length);},val(x=>x.q.h.length*4))],
  [/^each player discards cards from their hand until they have (\d+) cards in their hand$/i,([n])=>op(function*(x){for(const s of [1-x.i,x.i]){const p=S.ps[s],l0=p.h.filter(c=>c!==x.c),k=l0.length-n;if(k<=0)continue;const l=yield* choose(x,l0,[{f:()=>true,min:k,max:k}],{title:'Descarte da mão',who:s,owner:p,pick:junk(p,k)});for(const c of l)p.discard.push(take(p.h,c.id));}},val(x=>Math.max(0,x.q.h.length-n)*8-Math.max(0,handOf(x).length-n)*8))],
  [/^your opponent may draw a card$/i,()=>act(x=>draws(x,1,1-x.i))],
  [/^ask your opponent if each player may take a Prize card$/i,()=>op(function*(x){x.yes=(yield* ask(x,askOption('Cada jogador pega um prêmio?',['Sim','Não'],{who:1-x.i,pick:()=>S.ps[1].pr.length<=S.ps[0].pr.length?0:1})))===0;},val(20))],
  [/^each player takes a Prize card$/i,()=>act(x=>{for(const p of [x.p,x.q])p.h.push(...p.pr.splice(0,1));})],
  [/^choose a player$/i,()=>op(function*(x){x.who=(yield* ask(x,askOption('Qual jogador?',['Eu','O adversário'],{pick:()=>1})))?1-x.i:x.i;})],
  [/^count your Prize cards, shuffle them, and put them on the bottom of your deck$/i,()=>act(x=>{const l=shuffle(x.p.pr.splice(0));finish(x,l.length);x.prizes=l.length;x.p.d.push(...l);},val(5))],
  [/^take that many cards from the top of your deck and put them face down as your Prize cards$/i,()=>act(x=>{x.p.pr.push(...x.p.d.splice(0,x.prizes));})],
  [/^discard (\d+) more cards in this way$/i,([n])=>act(x=>mill(x,x.zone==='p.discard'?x.i:1-x.i,+n))],
  [/^discard this card$/i,()=>act(x=>{const p=x.p,b=x.b;if(x.card&&b&&(b.tool===x.card||b.en.includes(x.card))){detach(b,x.card);p.discard.push(x.card);log(show(x.card.n)+' foi descartada.');}})],
  [/^shuffle this [\w' ]+ into your deck instead of discarding it$/i,()=>act(x=>{const c=x.c&&take(x.p.discard,x.c.id);if(c){x.p.d.push(c);shuffle(x.p.d);}})],
  [/^at the end of this turn, (.+)$/i,([w])=>{const o=clause(cap(w));return o&&act(x=>timedAura(x,{type:'onCheckup',ops:[o],mine:true},S.round));}],
  [/^devolve 1 of your evolved (.+?) by putting any number of Evolution cards on it into your hand$/i,([w])=>{const t=targetOf('1 of your '+w);return t&&op(function*(x){const [u]=yield* units(x,t,{f:u=>u.b.stack.length>1});if(!u)return;const k=u.b.stack.length>2?yield* ask(x,askOption('Quantas evoluções voltam para a mão?',['1','2'])):0;devolve(x,u,'hand',k===1);},{can:x=>targets(t,x).some(u=>u.b.stack.length>1),...val(2)});}],
  [/^choose an attack from an? (.+?) you find there and use it as this attack$/i,([w])=>{const f=filterOf(w);return f&&{copy:x=>(x.seen||[]).filter(c=>c.k==='P'&&f(c)).flatMap(c=>c.att.map(unfx).filter(a=>!a.fx).map(a=>({u:{b:{c}},a}))),uses:true,dmg0:true};}],
  [/^(?:discard|choose) (any amount of|up to \d+|all) (Basic \{\w\}) Energy or (?:any amount of|up to \d+|all) (Basic \{\w\}) Energy (?:from|attached to) this Pokémon$/i,([n,a,b])=>{const q=span(n),fs=[a,b].map(w=>filterOf(w+' Energy')),t=targetOf('this Pokémon');const most=x=>Math.max(...fs.map(f=>x.b.en.filter(c=>f(c)).length));return q&&fs.every(Boolean)&&op(function*(x){const open=fs.filter(f=>x.b.en.some(c=>f(c)));if(!open.length){x.got=[];finish(x,0);return;}const k=open.length>1?yield* ask(x,askOption('Descartar qual tipo?',open.map(f=>x.b.en.find(c=>f(c)).n))):0;yield* strip(x,t,open[k||0],q,'discard');},{soft:true,cost:true,guess:x=>Math.min(q[1],most(x))});}],
  [/^search your deck for (up to \d+ .+?), put 1 cards you find there into your hand$/i,([w])=>{const g=groupsOf(w);return g&&op(function*(x){begin(x);const l=yield* choose(x,x.p.d,g,{title:'Busque',of:'no baralho',hidden:true});for(const c of l)take(x.p.d,c.id);shuffle(x.p.d);const [k]=l.length>1?yield* ask(x,askCards('Qual vai para a mão?',l,1,{need:1})):l;if(k)x.p.h.push(k);x.other=l.filter(c=>c!==k);finish(x,l.length);log(names[x.i]+' buscou: '+listed(l)+'.');},{can:x=>x.p.d.length>0,...val(25)});}],
  [/^attach the other to (.+)$/i,([w])=>{const t=targetOf(w);return t&&op(function*(x){const l=x.other||[];if(!l.length)return;const [u]=yield* units(x,t,{title:'Quem recebe a Energia?',pick:fuel(x.p)});if(!u){x.p.h.push(...l);return;}u.b.en.push(...l);log(listed(l)+' foi para '+show(u.b.c.n)+'.');});}],
  [/^attach the (.+?) cards you discarded in this way to (.+?)( in any way you like)?$/i,([w,to])=>{const f=filterOf(w),t=targetOf(to);return f&&t&&op(function*(x){const l=(x.got||[]).filter(c=>f(c)&&x.p.discard.includes(c));for(const c of l){const u=(yield* units(x,t.k||targets(t,x).length<2?t:{...t,k:1},{title:'Quem recebe '+show(c.n)+'?',pick:fuel(x.p)}))[0];if(!u)return;u.b.en.push(take(x.p.discard,c.id));log(show(c.n)+' foi ligada a '+show(u.b.c.n)+'.');}},val(12));}],
  [/^choose a Pokémon(?: in play)? «either» that has the least HP remaining, except for this Pokémon, and it is Knocked Out$/i,()=>op(function*(x){const l=inPlay().filter(u=>u.b!==x.b&&left(u.b)>0),m=Math.min(...l.map(u=>left(u.b)));const u=yield* ask(x,askUnit('Nocautear qual Pokémon?',l.filter(u=>left(u.b)===m),{pick:l=>l.find(u=>u.i!==x.i)||l[0]}));if(u)kill(x,u);},val(60))],
  [/^shuffle all of your opponent's Benched Pokémon that you didn't choose, and all cards attached to those Pokémon, into their deck$/i,()=>act(x=>{const keep=(x.last||[]).map(u=>u.b);for(const u of benched(x.q).filter(u=>!keep.includes(u.b)))leave(x,u,'deck');},val(x=>Math.max(0,benched(x.q).length-3)*30))],
  [/^your opponent chooses an attack from 1 of their Pokémon and you use it as this attack$/i,()=>({copy:x=>unitsOf(x.q).flatMap(u=>u.b.c.att.map(unfx).filter(a=>!a.fx&&!(a.sim?.ops||[]).some(o=>o.copy)).map(a=>({u,a}))),foe:true,pre:true})],
  [/^your opponent shuffles all Energy from all of their Pokémon into their deck$/i,()=>act(x=>{const l=unitsOf(x.q).filter(u=>!blocked(u.b,x)).flatMap(u=>u.b.en.splice(0));send(x,x.q,l,'deck');log(l.length+' Energia(s) voltaram para o baralho.');},val(x=>sum(unitsOf(x.q),u=>u.b.en.length)*12))],
  [/^your opponent shuffles all of their Benched Pokémon and all cards attached to them into their deck$/i,()=>act(x=>{for(const u of benched(x.q))if(!blocked(u.b,x))leave(x,u,'deck');},val(x=>benched(x.q).length*40))],
  [/^attach (\d+) Energy cards from your discard pile to each Pokémon that you put onto your Bench in this way$/i,([n])=>op(function*(x){
    for(const c of [...(x.got||[])]){const u=unitsOf(x.p,b=>b.c===c)[0];if(!u)continue;
      const l=yield* choose(x,x.p.discard,[{f:z=>z.k==='E',min:+n,max:+n}],{title:'Energias para '+show(c.n)+':',of:'do descarte'});
      for(const z of l){take(x.p.discard,z.id);u.b.en.push(z);}}
  },{uses:true,...val(20)})],
  [/^when your opponent's Active Pokémon is Knocked Out by damage from those attacks, take (\d+) more Prize cards?$/i,([n])=>act(x=>{x.p.morePrize=(x.p.morePrize||0)+ +n;},val(40))],
  [/^for the rest of this game, your opponent can't use any GX attacks$/i,()=>act(x=>{(x.q.limits||=[]).push(['GX',0]);log(names[1-x.i]+' não pode mais usar ataques GX.');},val(25))],
  [/^discard (\d+|an?) cards? from it$/i,([n])=>op(function*(x){const l=yield* choose(x,x.q.h,[{f:()=>true,min:count(n),max:count(n)}],{title:'Descarte',of:'da mão do adversário'});for(const c of l)take(x.q.h,c.id);send(x,x.q,l,'discard');log('Descartou: '+listed(l)+'.');},val(x=>Math.min(x.q.h.length,count(n))*9))],
  [/^discard 1 of your Prize cards$/i,()=>act(x=>{const l=x.p.pr.splice(0,1);x.p.discard.push(...l);x.got=l;log('Prêmio descartado: '+listed(l)+'.');},val(70))],
  [/^add a card (you find there|from your opponent's discard pile) to their Prize cards face down$/i,([w])=>op(function*(x){const pile=/there/.test(w)?x.q.h:x.q.discard,l=yield* choose(x,pile,[{f:()=>true,min:1,max:1}],{title:'Vira prêmio do adversário:',owner:x.q});for(const c of l)x.q.pr.push(take(pile,c.id));},val(35))],
  [/^you may discard any number of cards from your hand until you have (\d+) or fewer$/i,([n])=>op(function*(x){const k=x.p.h.length-n,l=k>0?yield* ask(x,askCards('Descarte '+k+' ou mais cartas.',x.p.h,x.p.h.length,{need:k,pick:l=>junk(x.p,k)(l)})):[];for(const c of l)take(x.p.h,c.id);send(x,x.p,l,'discard');},val(0))],
  [/^count your Prize cards and put them into your hand$/i,()=>act(x=>{const k=x.p.pr.length;if(x.p.d.length<k){x.stop=true;return;}x.p.h.push(...x.p.pr.splice(0));x.p.pr.push(...x.p.d.splice(0,k));log(names[x.i]+' trocou os prêmios: os antigos foram para a mão.');},val(x=>x.p.pr.length*5))],
  [/^(?:then, take that many cards from the top of your deck and put them face down as your Prize cards|if you don't have that many cards in your deck, this attack does nothing)$/i,()=>act(x=>{if(x.src==='trainer'&&x.prizes){x.p.pr.push(...x.p.d.splice(0,x.prizes));x.prizes=0;}},val(0))],
  [/^choose 1 of your opponent's Pokémon-GX or Pokémon-EX (\d+) times$/i,([n])=>op(function*(x){
    for(let k=1;k<=n;k++){const l=open(x,unitsOf(x.q,b=>/ (?:GX|EX)$/.test(evoName(b.c))&&left(b)>0));if(!l.length)return;
      const u=yield* ask(x,askUnit('30 de dano ('+k+' de '+n+'): em quem?',l,{pick:z=>[...z].sort((a,b)=>left(a.b)-left(b.b))[0]}));if(u)strike(x,u.b,30);}
  },val(x=>unitsOf(x.q,b=>/ (?:GX|EX)$/.test(evoName(b.c))).length?120:0))],
  [/^for each time you chose a Pokémon, do 30 damage to it$/i,()=>act(()=>{},val(0))],
  [/^return only this Pokémon to the top of your deck$/i,()=>op(function*(x){const u=unitOf(x.b);if(u.i<0)return;leave(x,u,'top','one');yield* fillActive(x);},val(2))],
  [/^replace this Pokémon with a (.+?) from your deck, except any (.+)$/i,([w,no])=>{const f=filterOf(w);return f&&op(function*(x){begin(x);const [c]=yield* choose(x,x.p.d,[{f:c=>f(c)&&evoName(c)!==no,min:0,max:1}],{title:'Busque',of:'no baralho',hidden:true});if(c){const u=unitOf(x.b);take(x.p.d,c.id);leave(x,u,'discard');x.p.h.push(c);place(u.i,c,u.j);}shuffle(x.p.d);},val(8));}],
  [/^evolve 1 of your Basic Pokémon into a Stage 2 card from your hand$/i,()=>{const fit=(x,u)=>handOf(x).filter(c=>c.k==='P'&&c.stage===2&&comesFrom(c.basic,u.b.c)),list=x=>unitsOf(x.p,b=>!b.c.stage&&b.stack.length===1&&b.born!==x.p.turn&&!any('noEvolve',b)).filter(u=>fit(x,u).length);return op(function*(x){const u=yield* ask(x,askUnit('Qual Pokémon Básico evolui?',list(x),{pick:l=>l[0]}));if(!u)return;const [c]=fit(x,u).length>1?yield* ask(x,askCards('Para qual carta?',fit(x,u),1,{need:1})):fit(x,u);take(x.p.h,c.id);evolveOnto(x,u.b,c);x.last=[unitOf(u.b)];},{can:x=>x.p.turn>1&&list(x).length>0,...val(45)});}],
  [/^each player puts (.+?) from their discard pile onto their Bench$/i,([w])=>{const g=groupsOf(w);return g&&op(function*(x){for(const s of [x.i,1-x.i]){const p=S.ps[s];if(!freeSlots(p))continue;const l=yield* choose(x,p.discard.filter(c=>c.k==='P'),g,{title:'Do descarte para o banco:',who:s,owner:p,room:freeSlots(p)});for(const c of l)take(p.discard,c.id);send(x,p,l,'bench');}},val(6));}],
  [/^search your deck for an? (.+?) with the same name as 1 of your opponent's Pokémon(?: in play)?, put it into your hand$/i,([w])=>{const f=filterOf(w);return f&&op(x=>fetch(x,[{f:c=>f(c)&&unitsOf(x.q).some(u=>evoName(u.b.c)===evoName(c)),min:0,max:1}],'hand'),{can:x=>x.p.d.length>0,...val(6)});}],
  [/^put (.+?) from your hand onto this Pokémon and heal all damage from this Pokémon$/i,([n])=>op(function*(x){const [c]=yield* ask(x,askCards('Evoluir para:',handOf(x).filter(c=>c.k==='P'&&evoName(c)===n),1,{need:1}));if(!c)return;x.b.dmg=0;take(x.p.h,c.id);evolveOnto(x,x.b,c);},{can:x=>handOf(x).some(c=>c.k==='P'&&evoName(c)===n),...val(25)})],
  [/^look at the top (\d+) cards of your deck and put them back in any order, or shuffle them and put them on the bottom of your deck$/i,([n])=>({options:[[op(x=>reorder(x,x.p,+n,true),val(3))],[act(x=>{const l=shuffle(x.p.d.splice(0,n));x.p.d.push(...l);},val(2))]],labels:['Arrumar o topo na ordem que quiser','Mandar para o fundo do baralho']})],
  [/^reveal cards until you find an? (.+)$/i,([w])=>{const f=filterOf(w);return f&&act(x=>{const k=x.p.d.findIndex(c=>f(c));log(names[x.i]+' revelou: '+listed(x.p.d.slice(0,k<0?99:k+1))+'.');if(k>=0)x.p.h.push(...x.p.d.splice(k,1));shuffle(x.p.d);finish(x,k>=0?1:0);},{can:x=>x.p.d.length>0,...val(14)});}],
  [/^your opponent discards Pokémon from their Bench until they have (\d+)(?: Benched Pokémon)?$/i,([n])=>op(function*(x){while(benched(x.q).length>n){const u=yield* ask(x,askUnit('Descarte um Pokémon do banco.',benched(x.q),{who:1-x.i,pick:l=>[...l].sort((a,b)=>left(a.b)-left(b.b))[0]}));if(!u)break;leave(x,u,'discard');}},{can:x=>benched(x.q).length>n,...val(x=>Math.max(0,benched(x.q).length-n)*25)})],
  [/^add the top (\d+) cards of your opponent's deck to their Prize cards$/i,([n])=>act(x=>x.q.pr.push(...x.q.d.splice(0,n)),val(40))],
  [/^switch all damage counters on this Pokémon with those on your opponent's Active Pokémon$/i,()=>act(x=>{if(blocked(x.v,x))return;[x.b.dmg,x.v.dmg]=[x.v.dmg,x.b.dmg];log('Os contadores de dano dos dois ativos trocaram de lugar.');},val(x=>x.b.dmg-x.v.dmg))],
  [/^both players shuffle their Prize cards into their decks$/i,()=>act(x=>{for(const p of S.ps){p.d.push(...p.pr.splice(0));shuffle(p.d);}})],
  [/^each player puts the top (\d+) cards of their deck face down as their Prize cards$/i,([n])=>act(x=>{for(const p of S.ps)p.pr.push(...p.d.splice(0,n));})],
  [/^take another turn after this one$/i,()=>act(x=>{S.again=x.i;},val(60))],
  [/^you can't play any more Trainer cards this turn$/i,()=>act(x=>timedAura(x,{type:'noPlay',side:'self',f:c=>c.k==='T'},S.round),val(-6))],
  [/^each player flips a coin for (\d+) or (\d+) cards$/i,([a,b])=>act(x=>{for(const s of [x.i,1-x.i]){const up=flip({i:s});log(names[s]+': '+(up?'cara':'coroa')+'.');draws(x,up?+a:+b,s);}})],
  // escolher alvo para a frase seguinte
  [/^choose (?!a Special|a random)((?:up to )?\d+ of (?:your|your opponent's) .+?|a Pokémon .+)$/i,([w])=>{const t=targetOf(w);return t&&op(function*(x){const l=yield* units(x,t,{title:'Escolha o Pokémon.'});finish(x,l.length);},{can:x=>targets(t,x).length>0,guess:()=>t.k,chosen:true});}],
  [/^(your|their) turn ends$/i,([w])=>act(x=>{if(/^your/i.test(w)&&x.c&&auras('goOn').some(({e,x:y})=>y.i===x.i&&e.f(x.c))){log('O turno continua.');return;}S.ps[/^your/i.test(w)?x.i:S.t].over=S.round;},val(-25))],
  [/^you win this game$/i,()=>act(x=>win(x.i,'Efeito de ataque'),val(999))],
  // travas do próprio Pokémon
  [/^during your next turn, this Pokémon can't (?:attack|use attacks)$|^this Pokémon can't attack during your next turn$/i,()=>act(x=>{x.b.block=x.p.turn+1;},{lock:true})],
  [/^during your next turn, this Pokémon can't use (.+)$/i,([n])=>act(x=>{mark(x.b).ban=[/^this attack$/i.test(n)?x.at.n:n,S.round+2];},{mild:true})],
  [/^this Pokémon can't use (.+?) again until it leaves the Active Spot$/i,([n])=>act(x=>{mark(x.b).ban=[/^this attack$/i.test(n)?x.at.n:n,Infinity];},{mild:true})],
  [/^during your next turn, this Pokémon's (.+?) attack(?:'s base damage is (\d+)| does (\d+) more damage)(?: to .+)?$/i,([n,a,b])=>act(x=>{mark(x.b).stronger=[n,S.round+2,a?+a:null,+b||0];},val(12))],
  [/^at the end of your opponent's next turn, put (\d+) damage counters on (?:your opponent's Active Pokémon|that Pokémon)$/i,([n])=>act(x=>{if(!blocked(x.v,x))mark(x.v).doom=[n*10,S.round+1];},val(n=>30))],
  [/^at the end of your opponent's next turn, your opponent's Active Pokémon (?:will be|is) Knocked Out$/i,()=>act(x=>{if(!blocked(x.v,x))mark(x.v).doom=[9999,S.round+1];},val(60))],
  [/^at the end of your opponent's next turn, discard your opponent's Active Pokémon and all attached cards$/i,()=>act(x=>{if(!blocked(x.v,x))mark(x.v).vanish=S.round+1;},val(60))],
  [/^during your next turn, if your opponent's Active Pokémon is Knocked Out, take (\d+) more Prize cards$/i,([n])=>act(x=>{if(!blocked(x.v,x))mark(x.v).extra=[+n,S.round+2];},val(15))],
  [/^you can use this attack only if (.+)$/i,([w])=>{const f=conditionOf(w);return f&&{only:(p,i,b)=>f(contextOf(i,b||p.b[0],{src:'attack'}))};}],
  [/^you can use this attack only when (.+)$/i,([w])=>clause('You can use this attack only if '+w)],
  [/^you can use this attack only if you go second, and only during your first turn$/i,()=>({only:(p,i)=>S.first!==i&&p.turn===1})],
  [/^if you go first, you can use this attack during your first turn$/i,()=>({early:true})],
  [/^if you go second, you can't use this attack during your first turn$/i,()=>({only:(p,i)=>!(S.first!==i&&p.turn===1)})],
  [/^if (.+?), (?:this attack can't be used|you can't use this attack)$/i,([w])=>{const f=conditionOf(w);return f&&{only:(p,i,b)=>!f(contextOf(i,b||p.b[0],{src:'attack'}))};}],
  [/^if (.+?), (?:this attack can be used for ((?:\{\w\})+|no Energy)|ignore all Energy in this attack's cost|this attack can be used for no Energy)$/i,([w,c])=>{const f=conditionOf(w);const cost={};for(const [,t] of (c||'').matchAll(/\{(\w)\}/g)){const k=t==='C'?'C':LETTER[t];cost[k]=(cost[k]||0)+1;}return f&&{cheap:(p,i,b)=>f(contextOf(i,b,{src:'attack'}))?cost:null};}],
  // cópia de ataque
  [/^choose (?:1 of )?(.+?)'s attacks?(?: and use it as this attack)$/i,([w])=>copier(w)],
  [/^choose an attack from 1 of (your opponent's Pokémon)(?: in play)? and use it as this attack$/i,([w])=>copier(w)],
  [/^choose (?:1 of|an?) (.+?)'s attacks?$/i,([w])=>{const t=targetOf(w);return t&&op(function*(x){const u=targets(t,x)[0];if(!u||!u.b.c.att.length||blocked(u.b,x))return;const k=yield* ask(x,askOption('Qual ataque?',u.b.c.att.map(a=>show(a.n)),{pick:()=>u.b.c.att.reduce((m,a,j,l)=>a.d>l[m].d?j:m,0)}));x.last=[u];x.chosen=u.b.c.att[k||0].n;},val(10));}],
  [/^during your opponent's next turn, (?:that Pokémon|your opponent's Active Pokémon) can't use that attack$/i,()=>act(x=>{const u=x.last?.[0];if(u&&x.chosen)mark(u.b).ban=[x.chosen,S.round+1];},val(10))],
  [/^during your opponent's next turn, if (?:your opponent's Active Pokémon|that Pokémon) tries to (?:attack|use an attack), your opponent flips (a coin|2 coins)$/i,([w])=>act(x=>{if(!blocked(x.v,x))mark(x.v).shaky=[/2/.test(w)?2:1,S.round+1];},val(20))],
  [/^if (?:tails|either of them is tails), that attack doesn't happen$/i,()=>({nop:true})],
  [/^during your opponent's next turn, they can't play any of the chosen cards from their hand$/i,()=>act(x=>timedAura(x,{type:'noPlay',side:'foe',f:x.banned||(()=>false)},S.round+1),val(12))],
  [/^choose (Item) cards or (Supporter) cards$/i,([a,b])=>op(function*(x){const j=yield* ask(x,askOption('Impedir o quê?',['Itens','Apoiadores']));x.banned=kinds[(j?b:a).toLowerCase()];})]
];
const back_=x=>x.done[x.i];
function randomHand(x,n,to){
  const l=[];for(let k=0;k<n;k++){const rest=x.q.h.filter(c=>!l.includes(c));if(!rest.length)break;l.push(anyOf(rest));}
  if(to)for(const c of l){take(x.q.h,c.id);x.q.discard.push(c);}
  x.got=l;finish(x,l.length);if(l.length)log(names[1-x.i]+(to?' descartou da mão: ':' mostrou: ')+listed(l)+'.');
}
function damageTo(n,t,f){
  return op(function*(x){const k=u=>{const keep=x.last;x.last=[u];const z=n*(f?f(x):1);x.last=keep;return z;};let done=0;
    for(const u of yield* units(x,t,{foe:false,title:'Causar dano em qual Pokémon?',f:u=>left(u.b)>0,pick:l=>[...l].sort((a,b)=>prey(k(a))([a,b])===a?-1:1)[0]})){const d=k(u);done+=hit(x,u,d);}finish(x,done);
  },{val:x=>{const list=targets(t,x).filter(u=>u.b!==x.b);const d=n*(f&&!t.that?f(x):1);return t.self?-d/4:(t.foe||t.that?1:-.7)*.8*d*(t.k?Math.min(t.k,list.length):list.length);},self:t.self||/this/.test(t)?n:0});
}
function moveCounters(s,t,n,upto){
  return op(function*(x){let done=0;
    for(let k=0;k<n;k++){const a=yield* ask(x,askUnit('Mover contador: de qual Pokémon?',targets(s,x).filter(u=>u.b.dmg>0&&!blocked(u.b,x)),{skip:upto||x.opt?'Parar':'',pick:l=>done>=6?null:s.foe?l[0]:wounded(l)}));if(!a)break;
      const b=yield* ask(x,askUnit('Para qual Pokémon?',targets(t,x).filter(u=>u.b!==a.b&&left(u.b)>0&&!blocked(u.b,x)),{pick:l=>l[0].i===x.i?[...l].sort((u,w)=>left(w.b)-left(u.b))[0]:prey(10)(l)}));if(!b)break;
      if(x.src==='ability'&&b.i===x.i&&left(b.b)<=10)break;
      a.b.dmg-=10;b.b.dmg+=10;done++;}
    finish(x,done);},{soft:true,can:x=>targets(s,x).some(u=>u.b.dmg>0),...val(x=>targets(s,x).some(u=>u.b.dmg>0)&&t.foe?12:2)});
}
function moveEnergy(s,t,f,[min,max],share){
  return op(function*(x){let done=0;
    if(max>=99&&min>=99&&!share){const [a]=yield* units(x,s,{f:u=>u.b.en.some(z=>f(z))}),[b]=a?yield* units(x,t,{f:u=>u.b!==a.b}):[];if(b){const l=a.b.en.filter(e=>f(e));for(const e of l)b.b.en.push(take(a.b.en,e.id));done=l.length;log('Energias de '+show(a.b.c.n)+' foram para '+show(b.b.c.n)+'.');x.last=[b];}finish(x,done);return;}
    const single=t=>t.k===1||t.self||t.active||t.that;let a=null,b=null;
    if(single(s)&&single(t)){
      const from=targets(s,x).filter(u=>u.b.en.some(e=>f(e))&&!blocked(u.b,x));
      a=from.length>1||x.opt?yield* ask(x,askUnit('De qual Pokémon sai a Energia?',from,{skip:x.opt?'Nenhum':'',pick:l=>l.find(u=>u.j>0)||l[0]})):from[0];
      const to=a?targets(t,x).filter(u=>u.b!==a.b):[];b=to.length>1?yield* ask(x,askUnit('Para qual Pokémon vai?',to,{pick:l=>l[0].i===x.i?fuel(x.p)(l):l[0]})):to[0];
      const l=b?yield* choose(x,a.b.en,[{f,min,max}],{title:'Mover',pick:l=>l.slice(0,max)}):[];
      for(const c of l){b.b.en.push(take(a.b.en,c.id));log(show(c.n)+' foi de '+show(a.b.c.n)+' para '+show(b.b.c.n)+'.');}
      if(l.length)x.last=[b];finish(x,l.length);return;
    }
    for(let k=0;k<max;k++){
      if(!a||s.k!==1&&!s.self&&!s.active||!a.b.en.some(z=>f(z))){if(a&&(s.k===1||s.self||s.active))break;a=yield* ask(x,askUnit('De qual Pokémon sai a Energia?',targets(s,x).filter(u=>u.b.en.some(z=>f(z))&&!blocked(u.b,x)),{skip:min<max||x.opt?'Parar':'',pick:l=>max>=99?null:l.find(u=>u.j>0)||l[0]}));}if(!a)break;
      if(!b||t.k!==1)b=yield* ask(x,askUnit('Para qual Pokémon vai?',targets(t,x).filter(u=>u.b!==a.b),{pick:l=>l[0].i===x.i?fuel(x.p)(l):l[0]}));if(!b)break;
      const pool=a.b.en.filter(e=>f(e)),[c]=new Set(pool.map(e=>e.n)).size<2?pool:yield* ask(x,askCards('Qual Energia?',pool,1,{need:1}));
      b.b.en.push(take(a.b.en,c.id));done++;log(show(c.n)+' foi de '+show(a.b.c.n)+' para '+show(b.b.c.n)+'.');
    }x.last=b?[b]:x.last;finish(x,done);},{soft:true,can:x=>targets(s,x).some(u=>u.b.en.some(z=>f(z)))&&targets(t,x).some(u=>!s.self||u.b!==x.b),...val(x=>s.foe?10:benched(x.p,b=>b.en.length).length&&!attacks(x.p).some(a=>payable(x.p.b[0],a))&&!t.bench?15:0)});
}
// Cartas olhadas ou reveladas: uma parte vai para algum lugar, o resto volta.
const seenPile=x=>x.zone==='q.h'?x.q.h:x.zone==='q.d'?x.q.d:x.zone==='q.discard'?x.q.discard:x.zone==='p.discard'?x.p.discard:x.p.d;
function* fromSeen(x,groups,to){
  const f=c=>groups.some(g=>g.f(c)),max=sum(groups,g=>g.max),min=sum(groups,g=>g.min);
  const pile=seenPile(x),owner=x.zone?.[0]==='q'?x.q:x.p,here=(x.seen||[]).filter(c=>pile.includes(c)),room=/bench/.test(to)?freeSlots(owner):99;
  const ok=c=>f(c)&&(!/bench/.test(to)||c.k==='P');
  const got=min>=99?here.filter(ok):yield* choose(x,here.filter(ok),groups.length>1?groups:[{f:()=>true,min,max}],{title:'Entre as cartas vistas, escolha',seen:here,hidden:min<max||x.zone==='p.d'&&!x.forced,room,owner,pick:l=>owner===x.q&&to==='bench'?l.slice(0,1):best(owner,Math.min(max,room))(l)});
  if(!here.some(ok))log('Nenhuma carta serve entre: '+listed(here)+'.');
  for(const c of got)take(pile,c.id);send(x,owner,got,to);x.got=got;x.seen=here.filter(c=>!got.includes(c));finish(x,got.length);
  if(to==='bench')x.last=unitsOf(owner,b=>got.includes(b.c));
  log(listed(got)+' '+zone(to)+'.');
}
function restOfSeen(to){
  return op(function*(x){
    const pile=seenPile(x),rest=(x.seen||[]).filter(c=>pile.includes(c)),owner=x.zone?.[0]==='q'?x.q:x.p;
    if(/shuffle|into your deck/.test(to)){if(x.zone!=='q.h')shuffle(pile);return;}
    if(/lost/i.test(to)){for(const c of rest)(owner.lost||=[]).push(take(pile,c.id));return;}
    if(/discard/.test(to)){for(const c of rest)owner.discard.push(take(pile,c.id));x.got=rest;finish(x,rest.length);log(listed(rest)+' para o descarte.');return;}
    if(/hand/.test(to)){for(const c of rest)owner.h.push(take(pile,c.id));if(!x.got?.length)x.got=rest;return;}
    if(/bottom/.test(to)){for(const c of rest)take(pile,c.id);pile.push(...(/order/.test(to)?rest:shuffle(rest)));return;}
    yield* reorder(x,owner,rest.length,owner===x.p);
  },{quiet:true});
}
function* arrange(x,top,pick){
  const order=[];
  for(let k=0;k<top.length-1;k++){const [c]=yield* ask(x,askCards('Escolha a '+(k+1)+'ª carta do topo.',top.filter(c=>!order.includes(c)),1,{need:1,pick}));order.push(c);}
  return [...order,...top.filter(c=>!order.includes(c))];
}
function* reorder(x,p,n,good){begin(x);const top=p.d.slice(0,n);p.d.splice(0,top.length,...yield* arrange(x,top,good?best(p,1):junk(p,1)));}
function copier(w){
  const t=targetOf(w.replace(/ in play$/,''));
  return t&&{copy:(x)=>targets(t,x).filter(u=>u.b!==x.b&&!blocked(u.b,x)).flatMap(u=>u.b.c.att.map(unfx).filter(a=>!a.fx&&!(a.sim?.ops||[]).some(o=>o.copy)).map(a=>({u,a}))),pre:true};
}
function dropStadium(lost){
  if(!S.stadium)return;
  // A carta do Estádio já está no descarte de quem jogou: para a Zona Perdida, sai de lá.
  const p=S.ps[S.stadiumBy],c=S.stadiumCard||(p&&p.discard.findLast(c=>c.n===S.stadium)&&take(p.discard,p.discard.findLast(c=>c.n===S.stadium).id));S.stadiumCard=null;if(c&&p)(lost?p.lost||=[]:p.discard).push(c);
  log((lost?'Estádio para a Zona Perdida: ':'Estádio descartado: ')+show(S.stadium)+'.');S.stadium='';
}
// Tira Ferramentas (ou Energias especiais) e o Estádio da mesa, uma carta por vez.
function* wreck(x,max,few,foe,special,lost){
  const f=c=>c.k==='T'||special&&c.special;let n=0;
  const found=()=>[1-x.i,-1,...(foe?[]:[x.i])].flatMap(i=>i<0?(S.stadium?[{}]:[]):unitsOf(S.ps[i]).filter(u=>!blocked(u.b,x)).flatMap(u=>pieces(u.b,f).map(c=>({c,u}))));
  for(let l=found();n<max&&l.length;l=found()){
    const names_=l.map(({c,u})=>c?show(c.n)+' em '+show(u.b.c.n)+(u.i===x.i?' (seu)':''):'Estádio '+show(S.stadium)),stop=few&&n>0||x.opt;
    const k=l.length===1&&!stop?0:yield* ask(x,askOption('Tirar qual carta?',[...names_,...(stop?['Parar']:[])],{pick:()=>stop&&l[0].u?.i===x.i?l.length:0}));
    const z=l[k];if(!z)break;n++;
    if(!z.c){dropStadium(lost);continue;}
    detach(z.u.b,z.c);send(x,S.ps[z.u.i],[z.c],lost?'the Lost Zone':'discard');log(show(z.u.b.c.n)+' perdeu '+show(z.c.n)+'.');
  }
  finish(x,n);
}

// Troca a carta do Pokémon por outra; Energias, dano e condições ficam.
function* replaceCard(x,pile,groups,u,back){
  if(back==='deck')begin(x);
  const [c]=yield* choose(x,pile,groups,{title:'Escolha quem entra no lugar de '+show(u.b.c.n)+':',hidden:back==='deck'});
  if(c){take(pile,c.id);const b=u.b,old=b.stack.pop();b.stack.push(c);b.c=c;send(x,x.p,[old],back);log(show(c.n)+' entrou no lugar de '+show(old.n)+'.');}
  if(back==='deck')shuffle(x.p.d);finish(x,c?1:0);
}
// ---- Efeitos contínuos ("recebe 30 a menos de dano", "não pode recuar") ----
const who=w=>{const t=targetOf(w.replace(/^all (?=opposing)/i,''));return t&&((u,x)=>t.test(u,x));};
const byOf=w=>{if(!w)return ()=>true;const s=w.replace(/^(?:an? )/i,'');const foe=s.match(/^opposing (.+)$/i);if(foe){const f=filterOf(foe[1].replace(/^(?:Active|Benched) /i,''));return f&&((a,x,u)=>(!u||a.i!==u.i)&&f(a.b.c,a.b));}return /^(?:your opponent's|your) /i.test(s)?who(s):(f=>f&&((u,x)=>u.i!==x.i&&f(u.b.c,u.b)))(filterOf(s.replace(/«both»/,'').trim()));};
const colorless=w=>(w.match(/\{C\}/g)||[]).length;
const withCond=(list,f)=>list.map(e=>({...e,cond:e.cond?x=>f(x)&&e.cond(x):f}));
const statics=[
  [/^(.+?)(?: gets?| has| have)? ([+-]\d+) HP(?: for each (.+))?$/i,([w,n,e])=>{const t=who(w),f=e&&amountOf(e);return t&&(!e||f)&&[{type:'hp',test:t,n:f?x=>n*f(x):+n}];}],
  [/^(?:each of )?(.+?) takes? (\d+) (less|more) damage from (?:attacks|the attack)(?: (?:from|used by) (.+?))?(?: for each (.+))?$/i,([w,n,k,by,e])=>{const t=who(w),b=byOf(by),f=e&&amountOf(e);return t&&b&&(!e||f)&&[{type:k.toLowerCase(),test:t,by:b,n:f?x=>n*f(x):+n}];}],
  [/^any damage done to (.+?) by attacks(?: from (.+?))? is reduced by (\d+)$/i,([w,by,n])=>{const t=who(w),b=byOf(by);return t&&b&&[{type:'less',test:t,by:b,n:+n}];}],
  [/^(?:the )?attacks (?:used by|of|that) (.+?)(?: uses)? do (\d+) (more|less) damage(?: to (.+?))?(?: for each (.+))?$/i,([w,n,k,to,e])=>addRule(w,n,k,to,e)],
  [/^(.+?)'s attacks do (\d+) (more|less) damage(?: to (.+?))?(?: for each (.+))?$/i,([w,n,k,to,e])=>addRule(w,n,k,to,e)],
  [/^prevent all damage from attacks (?:from|used by) (.+?) done to (.+)$/i,([by,w])=>{const t=who(w),f=byOf(by);return t&&f&&[{type:'prevent',test:t,by:f}];}],
  [/^prevent all damage (?:done to (.+?) by attacks|from attacks done to (.+?))(?: from (.+?))?(?: if that damage is (\d+) or (less|more))?$/i,([a,b,by,n,k])=>{const t=who(a||b),f=byOf(by);return t&&f&&[{type:'prevent',test:t,by:by?f:null,amt:n?d=>k==='less'?d<=n:d>=n:null}];}],
  [/^prevent all (?:damage from and effects of|effects of|effects, including damage, of) attacks(,? including damage,)?(?: (?:from|used by) (.+?))? done to (.+)$/i,([inc,by,w],all)=>{const t=who(w),f=byOf(by);if(!t||!f)return null;const foe=(u,x)=>u.i!==x.i;
    return [{type:'noFx',src:['attack'],test:t,by:by?f:null},...(/damage/i.test(all.split(' done to ')[0])?[{type:'prevent',test:t,by:by?f:foe}]:[])];}],
  [/^prevent all effects of (?:any )?(?:(.+?)'s )?(Abilities|Items?(?: cards)?|Supporter cards|Item and Supporter cards|Trainer cards|attacks and Abilities)(?: (?:used by|from) (.+?))? done to (.+)$/i,([a,k,by,w])=>{const t=who(w);return t&&[{type:'noFx',test:t,src:[/attack/i.test(k)?'attack':'',/Abil/i.test(k)?'ability':'',/Item|Supp|Trainer/i.test(k)?'trainer':''].filter(Boolean)}];}],
  [/^(?:(.+?) (?:has|have) no Retreat Cost|the Retreat Cost (?:for|of) (.+?) is 0|(.+?)'s Retreat Cost is 0)$/i,([a,b,c])=>{const t=who(a||b||c);return t&&[{type:'retreat',test:t,n:-99}];}],
  [/^(?:the Retreat Cost (?:for|of) (.+?)|(.+?)'s Retreat Cost) is ((?:\{C\})+) (less|more)(?: for each (.+))?$/i,([a,b,n,k,e])=>{const t=who(a||b),z=colorless(n)*(k==='less'?-1:1),f=e&&amountOf(e);return t&&(!e||f)&&[{type:'retreat',test:t,n:f?x=>z*f(x):z}];}],
  [/^(this Pokémon)'s maximum HP is (\d+)$/i,([w,n])=>{const t=who(w);return t&&[{type:'hp',test:t,n:x=>n-x.b.c.h}];}],
  [/^all Energy attached to (.+?) are \{(\w)\} Energy instead of their usual type$/i,([w,k])=>{const t=who(w);return t&&[{type:'paint',test:t,t:LETTER[k]}];}],
  [/^(this Pokémon) may attack twice a turn$/i,([w])=>[{type:'twice',test:who(w)}]],
  [/^you can't attach (\{\w\} )?Energy cards from your hand to (.+)$/i,([k,w])=>{const t=who(w);return t&&[{type:'noEnergy',test:t,f:k?c=>c.t===LETTER[k[1]]:null}];}],
  [/^you may play this card from your hand to evolve a Pokémon during your first turn or the turn you play that Pokémon$/i,()=>[{type:'quickCard',test:()=>false}]],
  [/^this Pokémon can evolve into any (.+?) that evolves from (.+?) if you play it from your hand onto this Pokémon$/i,([w,n])=>{const f=filterOf(w);return f&&[{type:'evolveAs',test:(u,x)=>u.b===x.b,f:c=>f(c)&&c.prev===n}];}],
  [/^(.+?) can use the attacks of any (.+?) (in play «both»|on your Bench or in your discard pile|in your discard pile|on your Bench)(?:,? except (?:for )?(.+))?$/i,([w,k,from,no])=>{const t=who(w),f=filterOf(k),g=no&&filterOf(no);return t&&f&&(!no||g)&&[{type:'borrow',test:t,list:u=>{const p=S.ps[u.i],c=/both/.test(from)?inPlay().filter(v=>v.b!==u.b).map(v=>v.b.c):[...(/Bench/.test(from)?benched(p).map(v=>v.b.c):[]),...(/discard/.test(from)?p.discard:[])];return c.filter(z=>z.k==='P'&&f(z)&&!(g&&g(z))).flatMap(z=>z.att);}}];}],
  [/^when your opponent's Active Pokémon retreats, your opponent flips a coin\. If tails, Energy for its Retreat Cost is not discarded, and they don't switch Pokémon$/i,()=>[{type:'slip'}]],
  [/^damage counters on (.+?) can't be moved.*$/i,([w])=>{const t=who(w);return t&&[{type:'fixed',test:t}];}],
  [/^(.+?) don't recover from (?:that Special Condition|.+?) when they evolve or devolve$/i,([w])=>{const t=who(w),k=w.match(new RegExp(statusWord));return t&&k&&[{type:'keep',test:t,kind:STATUS[k[0].toLowerCase()]}];}],
  [/^if (this Pokémon) is Asleep, flip 2 coins instead of 1 during Pokémon Checkup\. If either of them is tails, this Pokémon is still Asleep$/i,([w])=>[{type:'deep',test:who(w)}]],
  [/^your opponent can't play any (.+?) from their hand, except (?:for )?(.+)$/i,([a,b])=>{const f=filterOf(a),g=filterOf(b);return f&&g&&[{type:'noPlay',side:'foe',f:c=>f(c)&&!g(c)}];}],
  [/^ignore all Energy in the cost of (.+?) used by (this Pokémon)$/i,([a,w])=>/^attacks$/i.test(a)?[{type:'cost',test:who(w),n:-99,all:true}]:[{type:'cost',test:who(w),at:a,n:-99,all:true}]],
  [/^(.+?) can't (retreat|attack|use attacks|evolve|be healed)$/i,([w,k])=>{const t=who(w);return t&&[{type:/retreat/.test(k)?'noRetreat':/evolve/.test(k)?'noEvolve':/heal/.test(k)?'noHeal':'noAttack',test:t}];}],
  [new RegExp("^(.+?)(?: recovers? from .+? and)? can't be (?:(?:affected by (?:any|those) Special Conditions)|((?:(?:"+statusWord+")(?:,? or |, )?)+))$",'i'),([w,k])=>{const t=who(w),l=k&&statusList(k);return t&&(!k||l)&&[{type:'noStatus',test:t,kinds:l}];}],
  [/^(.+?) recovers from being (.+?) and can't be affected by those Special Conditions$/i,([w,k])=>{const t=who(w),l=statusList(k);return t&&l&&[{type:'noStatus',test:t,kinds:l}];}],
  [/^(.+?) (?:has|have) no Abilit(?:y|ies)(?:, except (?:for )?(.+))?$/i,([w,x])=>{const t=who(w);return t&&[{type:'mute',test:(u,c)=>t(u,c)&&u.b.c.ability!==x}];}],
  [/^(.+?) (?:has|have) no Resistance$/i,([w])=>{const t=who(w);return t&&[{type:'noResist',test:t}];}],
  [/^Special Energy cards provide (only \{C\}|1 \{C\} at most)$/i,([w])=>[{type:'plainEnergy',all:/^only/i.test(w)}]],
  [/^(.+?) (?:has|have) no Weakness$/i,([w])=>{const t=who(w);return t&&[{type:'weak',test:t,n:''}];}],
  [/^(?:the Weakness of (.+?)|(.+?)'s Weakness) is now \{(\w)\}$/i,([a,b,n])=>{const t=who(a||b);return t&&[{type:'weak',test:t,n:LETTER[n]}];}],
  [/^(?:(?:the )?attacks (?:used by|of) (.+?)|(.+?)'s attacks?) costs? ((?:\{\w\})+) (less|more)(?: for each (.+))?$/i,([w1,w2,n,k,e])=>{const t=who(w1||w2),f=e&&amountOf(e),c=[...n.matchAll(/\{(\w)\}/g)].map(m=>m[1]),z=c.length*(k==='less'?-1:1);return t&&(!e||f)&&[{type:'cost',test:t,n:f?x=>z*f(x):z,t:c[0]==='C'?'':LETTER[c[0]]}];}],
  [/^ignore all (\{C\} )?Energy in the costs? of (?:(.+?) )?attacks (?:used by|of) (.+)$/i,([k,a,w])=>{const t=who(w);return t&&!a&&[{type:'cost',test:t,n:-99,all:!k}];}],
  [/^when (.+?) uses an attack, that attack costs 1 Energy less$/i,()=>null],
  [/^(.+?) can use the ((?:(?! attack for ).)+) attack for ((?:\{\w\})+)$/i,([w,n,c])=>{const t=who(w);return t&&[{type:'cost',test:t,at:n,fixed:costMap(c)}];}],
  [/^(your opponent|they|neither player|each player|players) can(?:'t|not)? play any (.+?) from (?:their|your opponent's) hands?(?: to evolve (.+))?$/i,([w,k,e])=>{const f=e?c=>c.k==='P'&&c.stage>0:orFilter(k);return f&&[{type:'noPlay',side:/opponent|they/i.test(w)?'foe':'both',f}];}],
  [/^Pokémon can't be played from your opponent's hand to evolve (.+)$/i,([w])=>{const t=who(w);return t&&[{type:'noEvolve',test:t}];}],
  [/^Energy(?: cards)? can't be attached from your opponent's hand to (.+)$/i,([w])=>{const t=who(w);return t&&[{type:'noEnergy',test:t}];}],
  [/^whenever they flip a coin, treat it as tails$/i,()=>[{type:'tails'}]],
  [/^damage from attacks used by (.+?) isn't affected by any effects on .+$/i,([w])=>{const t=who(w);return t&&[{type:'pierce',test:t}];}],
  [/^((?!attacks? |if |while |as long )[^,]+?) used by (this Pokémon) costs? ((?:\{C\})+) (less|more)(?: for each (.+))?$/i,([a,w,n,k,e])=>{const t=who(w),f=e&&amountOf(e),z=colorless(n)*(k==='less'?-1:1);return t&&(!e||f)&&[{type:'cost',test:t,at:a,n:f?x=>z*f(x):z}];}],
  [/^if (.+?) is damaged by an attack from (.+?), it takes (\d+) less damage(?: from that attack)?$/i,([w,by,n])=>{const t=who(w),b=byOf(by);return t&&b&&[{type:'less',test:t,by:b,n:+n}];}],
  [/^whenever your opponent plays an? (.+?)(?: card)?(?: from their hand)?, prevent all effects of that card done to (.+)$/i,([,w])=>{const t=who(w);return t&&[{type:'noFx',src:['trainer'],test:t}];}],
  [/^if (your opponent's .+?) is Knocked Out by damage from an attack used by (.+?), take (\d+) more Prize cards?$/i,([w,by,n])=>{const t=who(w),b=who(by);return t&&b&&[{type:'prize',test:t,by:b,n:+n}];}],
  [/^(?:if|when) (.+?) is Knocked Out, flip a coin\. If heads, (?:take (\d+) more Prize cards?|your opponent takes (\d+) fewer Prize cards?|your opponent can't take any Prize cards for it)$/i,([w,a,b])=>{const t=who(w.replace(/ is in the Active Spot and$/i,''));return t&&[{type:'prize',test:t,coin:true,n:a?+a:b?-b:-99}];}],
  [/^if (?:any damage is done to )?(.+?) (?:and )?is damaged by an attack, flip a coin\. If heads, prevent that damage$/i,([w])=>{const t=who(w),m=!t&&w.match(/^(this Pokémon) (.+)$/i),f=m&&conditionOf(w.replace(/ and$/,''));return t?[{type:'prevent',test:t,coin:true}]:f&&[{type:'prevent',test:(u,x)=>u.b===x.b,coin:true,cond:f}];}],
  [/^if (.+?) would be Knocked Out by damage from an attack(?: from .+?)?, flip a coin\. If heads, .+? is not Knocked Out,? and its remaining HP becomes (\d+)(?: instead)?$/i,([w,n])=>{const t=who(w);return t&&[{type:'sturdy',test:t,coin:true,n:+n}];}],
  [/^(this Pokémon|.+?) can use the attacks of any of your Benched Pokémon$/i,([w])=>{const t=who(w);return t&&[{type:'borrow',test:t,list:u=>benched(S.ps[u.i],b=>b!==u.b).flatMap(v=>v.b.c.att)}];}],
  [/^(.+?) can use any attack from (?:its|their) previous Evolutions$/i,([w])=>{const t=who(w);return t&&[{type:'borrow',test:t,list:u=>u.b.stack.slice(0,-1).flatMap(c=>c.att||[])}];}],
  [/^(.+?) can use the attack on this card$/i,([w])=>{const t=who(w);return t&&[{type:'borrow',test:t,list:(u,x)=>cardAttacks(x.card)}];}],
  [/^(.+?) can use attacks during your first turn$/i,([w])=>{const t=who(w);return t&&[{type:'early',test:t}];}],
  [/^(.+?) can evolve during your first turn$/i,([w])=>{const t=who(w);return t&&[{type:'quick',test:t,first:true}];}],
  [/^each player's (.+?) can evolve into (.+?) during the turn they play those Pokémon, except during their first turn$/i,([a,b])=>{const f=filterOf(a),g=filterOf(b);return f&&g&&[{type:'quick',test:u=>f(u.b.c,u.b),into:g,late:true}];}],
  [/^put this Pokémon into play only with the effect of .+$/i,()=>[{type:'onlyBy',test:()=>false}]],
  [/^Pokémon(?: in play)? «both» lose (?:any|all) Abilit(?:y|ies) that requires? .+ to (?:Knock Out itself|be Knocked Out)$/i,()=>[{type:'mute',test:u=>/this Pokémon is Knocked Out/i.test(u.b.c.abilityText||'')}]],
  [/^apply Weakness for (?:(both Active Pokémon)|your opponent's Active Pokémon) as ×(\d)(?: instead)?$/i,([b,n])=>[{type:'weakTimes',test:(u,x)=>u.j===0&&(!!b||u.i!==x.i),n:+n}]],
  [/^prevent all damage counters from being placed on (.+?) by effects of attacks(?: and Abilities)?(?: (?:used by|from) (.+))?$/i,([w,by],all)=>{const t=who(w),b=byOf(by);return t&&b&&[{type:'noCounters',test:t,by:b,src:/Abilities/.test(all)?['attack','ability']:['attack']}];}],
  [/^cards in your opponent's discard pile can't be put into their hand by .+$/i,()=>[{type:'noRecover'}]],
  [/^cards in your deck can't be discarded by .+$/i,()=>[{type:'noMill'}]],
  [/^(.+?) can evolve during (?:your first turn or the turn you play (?:it|them)|the turn (?:you|it).+)$/i,([w])=>{const t=who(w);return t&&[{type:'quick',test:t}];}],
  [/^(.+?) may use an attack (?:it has|they have) twice$/i,([w])=>{const t=who(w);return t&&[{type:'twice',test:t}];}],
  [/^(?:your opponent|they|each player) can't have more than (\d) Benched Pokémon$/i,([n],all)=>[{type:'bench',side:/each/i.test(all)?'both':'foe',n:+n}]],
  [/^each player (?:who has any (.+?) in play )?can have (?:up to )?(\d) (?:Benched Pokémon|Pokémon on (?:their|his or her) Bench)$/i,([w,n])=>{const f=w&&filterOf(w);return w&&!f?null:[{type:'room',side:'both',n:+n,f}];}],
  [/^Pokémon Tools attached to (.+?) have no effect$/i,()=>[{type:'noTools'}]],
  [/^each Basic \{(\w)\} Energy attached to (.+?) provides? (\{\w\}\{\w\}) Energy$/i,([t,w])=>{const f=who(w);return f&&[{type:'double',test:f,t:LETTER[t],once:'x'}];}],
  [/^(.+?) (?:is|are) (?:now )?(?:both |an? )?((?:\{\w\}(?:, (?:and )?| and )?)+)(?: type| Pokémon)?$/i,([w,k])=>{const t=who(w);return t&&!/^(?:the|apply)/i.test(w)&&[{type:'types',test:t,n:[...k.matchAll(/\{(\w)\}/g)].map(m=>LETTER[m[1]])}];}],
  [/^«nunca»$/,()=>null]
];
const costMap=s=>{const c={};for(const [,t] of s.matchAll(/\{(\w)\}/g)){const k=t==='C'?'C':LETTER[t];c[k]=(c[k]||0)+1;}return c;};
const orFilter=w=>{const l=w.split(/,? (?:or|and) |, /).map(k=>/^ACE SPEC/i.test(k)?(c=>!!customCards[c.n]?.ace):filterOf(k));return l.every(Boolean)?c=>l.some(f=>f(c)):null;};
function addRule(w,n,k,to,e){
  const t=who(w),v=to?who(to.replace(/ (?:and|or) (?:Active )?Pokémon V$/i,''))||(g=>g&&(u=>g(u.b.c,u.b)))(filterOf(to)):()=>true,f=e&&amountOf(e);
  return t&&v&&(!e||f)&&[{type:'add',test:t,vs:v,n:f?x=>(k==='less'?-n:+n)*f(x):k==='less'?-n:+n}];
}
// "Se isto for danificado por um ataque, ..." -> gatilhos
const triggers=[
  [/^if (this Pokémon) (.+?), is in the Active Spot,? and (is|takes) (.+)$/i,([p,c,v,rest])=>{const f=conditionOf(p+' '+c),l=f&&staticOf('If this Pokémon is in the Active Spot and '+v+' '+rest);return l&&withCond(l,f);}],
  [/^if (this Pokémon) is in the Active Spot, (.+?), and (is damaged .+)$/i,([p,c,rest])=>{const f=conditionOf(p+' '+c),l=f&&staticOf('If this Pokémon is in the Active Spot and '+rest);return l&&withCond(l,f);}],
  [/^if (.+?) (is in the Active Spot and )?takes (\d+) or more damage from an attack(?: from (.+?))?, (.+)$/i,([w,spot,n,by,rest])=>{const t=who(w),b=byOf(by),run=readSeq(rest);return t&&b&&run&&[{type:'onHurt',test:spot?(u,x)=>u.j===0&&t(u,x):t,by:b,least:+n,ops:run}];}],
  [/^when(?: you play this Pokémon from your hand to evolve 1 of your Pokémon(?: during your turn)?, you must| 1 of your Pokémon becomes this Pokémon,) (.+)$/i,([rest])=>{const run=readSeq(rest.replace(/ from it$/i,' from this Pokémon'));return run&&[{type:'onEvolve',self:true,ops:run}];}],
  [/^(?:if|when) (.+?) is Knocked Out by damage from an attack(?: from (.+?))?, put it into your hand instead of the discard pile$/i,([w,by])=>{const t=who(w),b=byOf(by);return t&&b&&[{type:'onKO',test:t,by:b,ops:[act(x=>{x.last[0].b.salvage=true;})]}];}],
  [/^if this card is attached to 1 of your Pokémon, discard it at the end of your turn$/i,()=>[{type:'onCheckup',mine:true,ops:[clause('Discard this card')]}]],
  [/^whenever your opponent's Active Pokémon moves to the Bench during their turn, (.+)$/i,([rest])=>{const run=readSeq(rest);return run&&[{type:'onLeave',ops:run}];}],
  [/^whenever (your opponent|any player) plays a Pokémon from their hand to evolve 1 of their Pokémon, (.+)$/i,([w,rest])=>{const run=readSeq(rest);return run&&[{type:'onEvolve',foe:/opp/i.test(w),ops:run}];}],
  [/^whenever (your opponent|any player) puts an? (.+?)(?: from their hand)? onto their Bench(?: from their hand)?(?: during their turn)?, (.+)$/i,([w,k,rest])=>{const f=filterOf(k),run=readSeq(rest);return f&&run&&[{type:'onBench',foe:/opp/i.test(w),f,ops:run}];}],
  [/^whenever any player attaches an? (.*?)Energy card from their hand to 1 of their (.+?), (.+)$/i,([k,w,rest])=>{const f=k.trim()?filterOf(k.trim()+' Energy'):()=>true,g=filterOf(w),run=readSeq(rest);return f&&g&&run&&[{type:'onEnergy',test:u=>g(u.b.c,u.b),f,ops:run}];}],
  [/^once at the end of your turn, (?:if (.+?), )?you (may|must) (.+)$/i,([c,m,rest])=>{const f=c&&conditionOf(c),run=readSeq(rest);return (!c||f)&&run&&[{type:'onCheckup',mine:true,cond:f||undefined,ops:/may/i.test(m)?[{may:true,then:run,label:'usar no fim do turno'}]:run}];}],
  [/^(put \d+ more damage counters? on .+?) during Pokémon Checkup$/i,([w])=>{const o=clause(cap(w));return o&&[{type:'onCheckup',ops:[o]}];}],
  [/^if (.+?) is (?:in the Active Spot and is )?damaged by an attack(?: from (.+?))?(?:, even if (?:it|this Pokémon) is Knocked Out)?, (.+)$/i,([w,by,rest],all)=>{const t=who(w),b=byOf(by);if(!t||!b)return null;
    const run=/^(?:put|place) damage counters on the Attacking Pokémon equal to the damage done to .+$/i.test(rest)?[act(x=>counters(x,unitOf(x.attacker),x.d/10))]:readSeq(rest);return run&&[{type:'onHurt',test:/Active Spot/i.test(all)?(u,x)=>u.j===0&&t(u,x):t,by:b,ops:run}];}],
  [/^(?:if|when) (.+?) (?:is in the Active Spot and is|is|would be) Knocked Out(?: by damage from an attack(?: from (.+?))?)?(?:, even .+?)?, (.+)$/i,([w0,by,rest],all)=>{const w=w0.replace(/^1 of /i,'').replace(/ has no Rule Box$/,''),t=who(w),b=byOf(by);if(!t||!b)return null;let m;
    if(m=rest.match(/^and if (.+?), (.+)$/i)){const f=conditionOf(m[1]),l=f&&staticOf(all.slice(0,all.length-rest.length)+m[2]);return l&&withCond(l,f);}
    rest=rest.replace(/ instead of the discard pile$/i,'');
    if(m=rest.match(/^(?:your opponent|that player|they) (?:can't take any Prize cards for it|takes? (\d+) (fewer|more) Prize cards?)$/i))return [{type:'prize',test:t,by:by?b:null,n:m[1]?(/fewer/.test(m[2])?-1:1)*m[1]:-99}];
    const run=readSeq(rest);return run&&[{type:'onKO',test:/Active Spot/i.test(all)?(u,x)=>u.j===0&&t(u,x):t,by:b,ops:run}];}],
  [/^when(?:ever)? (your opponent|they|you) attach(?:es)? an? (.*?)Energy card from (?:their|your) hand to (.+?), (.+)$/i,([w,k,to,rest])=>{const f=k.trim()?filterOf(k.trim()+' Energy'):()=>true,t=who(to.replace(/^1 of (?:their|your opponent's) Pokémon$/i,w==='you'?'your Pokémon':"your opponent's Pokémon").replace(/^1 of /i,'').replace(/^their /i,"your opponent's ")),run=readSeq(rest);return f&&t&&run&&[{type:'onEnergy',test:t,f,ops:run}];}],
  [/^(?:during Pokémon Checkup|between turns|at the end of each turn), (.+)$/i,([rest])=>{const run=readSeq(rest);return run&&[{type:'onCheckup',ops:run}];}],
  [/^at the end of your turn(?: \(.+?\))?, (.+)$/i,([rest])=>{const run=readSeq(rest);return run&&[{type:'onCheckup',ops:run,mine:true}];}]
];
const staticMemo=new Map();
function staticOf(s){s=s.trim().replace(/\.$/,'');if(!staticMemo.has(s)){staticMemo.set(s,null);staticMemo.set(s,readStatic(s));}return staticMemo.get(s);}
function readStatic(s){
  for(const [p,b] of [...triggers,...statics]){const m=s.match(p);if(!m)continue;const l=b(m.slice(1),s);if(l)return l;}
  let m;
  if(m=s.match(/^(?:if|as long as|while) (.+)$/i))for(const [a,b] of splits(m[1],/, /g)){const f=conditionOf(a),l=f&&staticOf(cap(b.replace(/^(?:it|that Pokémon) /i,x=>/^this Pokémon/i.test(a)?'this Pokémon ':x)));if(l)return withCond(l,f);}
  if(m=s.match(/^(.+?) unless (.+)$/i)){const l=staticOf(m[1]),f=conditionOf(m[2]);if(l&&f)return withCond(l,x=>!f(x));}
  for(const [a,b] of splits(s,/,? and (?:the )?/g)){
    const subject=(a.match(/^(.+?) (?:gets?|takes?|has|have|can't|recovers?|costs?)\b/i)||[])[1],l=staticOf(a),used=subject&&subject.replace(/^(?:the )?attacks used by /i,''),r=l&&(staticOf(cap(b.replace(/^if it /i,'if this Pokémon ').replace(/^its /i,(used||'this Pokémon')+"'s ")))||subject&&staticOf(subject+' '+b)||subject&&staticOf(b.replace(/\bit uses\b/i,'used by '+subject).replace(/^attacks used by/i,'attacks used by')));
    if(l&&r)return [...l,...r];
  }
  for(const [a,b] of splits(s,/, /g)){const subject=(a.match(/^(.+?) (?:gets?|takes?|has|have) /i)||[])[1],l=subject&&staticOf(a),r=l&&staticOf(subject+' '+b);if(r)return [...l,...r];}
  return null;
}
function splits(s,by){return [...s.matchAll(by)].map(m=>[s.slice(0,m.index),s.slice(m.index+m[0].length)]);}
// ---- Uma frase ----
const clauseMemo=new Map();
function clause(s){s=s.trim().replace(/\.$/,'');if(!clauseMemo.has(s)){clauseMemo.set(s,null);clauseMemo.set(s,readClause(s)||null);}return clauseMemo.get(s);}
const timedOp=(list,when,hint)=>act(x=>{
  // Efeito preso a um Pokémon vale só enquanto ele continuar ativo; proteção do adversário impede.
  for(const e of list){const b=e.foe?x.v:x.src==='attack'?x.b:null;if(e.foe&&blocked(x.v,x)){log(show(x.v.c.n)+' está protegido desse efeito.');continue;}for(const r of when())timedAura(x,{...e,test:e.foe?u=>u.b===b:e.test,self:x.b},r,r===Infinity?null:b);}
},hint);
function readClause(s){
  for(const [p,b] of clauses){const m=s.match(p);if(!m)continue;const o=b(m.slice(1),s);if(o)return o;}
  let m,o;
  if(m=s.match(/^(?:then|and|also),? (.+)$/i))return clause(cap(m[1]));
  if(m=s.match(/^have your opponent (.+)$/i)&&0)return null;
  if(m=s.match(/^have your opponent (\w+) (.+)$/i))return clause('Your opponent '+m[1]+(/ch$/.test(m[1])?'es ':'s ')+(/ you /.test(m[2])?m[2]:m[2].replace(/ and (draw|put|shuffle|discard)\b/g,' and $1s')));
  if(m=s.match(/^you (?!may |and |can|win|draw that)(.+)$/i))return clause(cap(m[1]));
  if(m=s.match(/^choose 1: (.+?)[;,] or (.+)$/i)){const l=[m[1],m[2]].map(z=>readSeq(z));return l.every(Boolean)&&{options:l,labels:['Primeira opção: '+optionLabel(m[1],0).slice(3),'Segunda opção: '+optionLabel(m[2],1).slice(3)]};}
  if(m=s.match(/^before doing damage, (.+)$/i)){o=clause(cap(m[1]));return o&&{...o,pre:true};}
  if(m=s.match(/^after doing damage, (.+)$/i))return clause(cap(m[1]));
  if(m=s.match(/^(?:(?:your opponent|that player|they) )?flips? (an?|\d+) coins?(?: for each (.+?))?( until (?:you|they) get tails)?$/i)){const f=m[2]&&amountOf(m[2].replace(/^of their /i,"of your opponent's "));return (!m[2]||f)&&{flip:m[3]?()=>Infinity:x=>count(m[1])*(f?f(x):1),uses:f&&f.uses};}
  if(m=s.match(/^flip a number of coins equal to the (?:number|amount) of (.+)$/i)){const f=amountOf(m[1]);return f&&{flip:f,uses:f.uses};}
  if(/^if .+, .+ (?:during (?:your opponent's|your|their) next turn|(?:during )?this turn|until the end of (?:your opponent's|your) next turn)$/i.test(s))for(const [a,b] of splits(s.slice(3),/, /g)){const f=conditionOf(a);o=f&&clause(cap(b.replace(/^then /i,'')));if(o)return {when:f,then:[o]};}
  if(m=s.match(/^(during your opponent's next turn|during your next turn|during this turn|until the end of your opponent's next turn|until the end of your next turn|this turn|for the rest of this game), (.+)$/i)||(m=s.match(/^(.+?) (during your opponent's next turn|during your next turn|during their next turn|until the end of your opponent's next turn|until the end of your next turn|this turn|during this turn)$/i))&&(m=[m[0],m[2],m[1]])){
    const l=staticOf(cap(m[2].replace(/\btheir (?=(?:Active|Benched|Basic|Evolution|\{\w\}|Pokémon)\b)/i,"your opponent's ")));
    if(l){const next=/game/i.test(m[1])?Infinity:/opponent|their/i.test(m[1])?1:/next/i.test(m[1])?2:0,span_=/^until/i.test(m[1])?Array.from({length:next+1},(_,k)=>k):[next],t=m[2].match(/(?:^|by |of |to )(your opponent's Active Pokémon|that Pokémon)/i),about=l.map(e=>({...e,foe:!!t&&['add','noAttack','noRetreat','cost','retreat','noEvolve','noEnergy','more','weak','noHeal','less'].includes(e.type)&&!/^(?:the )?attacks used by (?:this|your) /i.test(m[2])}));
      const worthy=x=>l.some(e=>e.type==='prevent')?30:l.some(e=>e.type==='noAttack')?40:l.some(e=>e.type==='noPlay')?12:l.some(e=>e.type==='noRetreat')?8:l.some(e=>e.type==='add')?(next===0?attacks(x.p).some(a=>attackOK(x.i,a))?12:0:12):7;
      return timedOp(about,()=>span_.map(k=>S.round+k),{...val(worthy),timed:true});}
  }
  if(m=s.match(/^if heads, (.+?)[;,] (?:but |and )?if tails, (.+)$/i)){const l=[m[1],m[2]].map(z=>readSeq(z));if(l.every(Boolean))return {when:conditionOf('heads'),then:l[0],else:l[1]};}
  if(m=s.match(/^if (.+)$/i))for(const [a,b] of splits(m[1],/, /g)){const f=conditionOf(a);o=f&&clause(cap(b.replace(/^then /i,'')));if(o)return {when:f,then:[o]};}
  if(m=s.match(/^for each (.+)$/i))for(const [a,b] of splits(m[1],/, /g)){const f=amountOf(a);o=f&&clause(cap(b));if(o)return {times:f,then:[o],uses:f.uses};}
  if(m=s.match(/^(?:you|they) may (.+)$/i)){o=readSeq(m[1]);if(o)return {may:true,then:o,label:'aplicar o efeito opcional'};}
  if(m=s.match(/^(.+?)(?: to| and) (?:have this attack do|do) (\d+) more damage$/i)){o=clause(m[1]);return o&&{seq:[{...o,pre:true},{when:usesDid(x=>x.did),then:[dealt(+m[2],' more')]}]};}
  if(m=s.match(/^(.+?)(?: to| and) (make .+)$/i)){o=clause(m[1]);const z=o&&clause(m[2]);return z&&{seq:[o,{when:usesDid(x=>x.did),then:[z]}]};}
  if(m=s.match(/^(.+?) in order to (?!use )(.+)$/i)){o=clause(m[1]);const z=o&&clause(cap(m[2]));return z&&{seq:[{...o,cost:true},{when:usesDid(x=>x.did),then:[z]}]};}
  if(m=s.match(/^(discard .+?), or (discard .+)$/i)){const l=[clause(m[1]),clause(cap(m[2]))];if(l.every(Boolean))return {options:l.map(o=>[o]),labels:['Primeira opção','Segunda opção']};}
  const parts=readSeq(s,true);return parts&&{seq:parts};
}
// "A, e B" -> [A, B]
function readSeq(s,split){
  if(!split){const o=clause(cap(s));if(o)return [o];}
  for(const [a,b] of splits(s,/, and then |, then |, and |; |\. | and then | and /g)){const x=clause(cap(a)),y=x&&(clause(cap(b))||(/^(?:discard|put|heal|draw|shuffle)/i.test(a)&&null));if(y)return [x,y];}
  return null;
}
// ---- Texto inteiro ----
const hasFlip=o=>!!(o.flip||o.flags||[...(o.then||[]),...(o.seq||[])].some(hasFlip)),early_=o=>hasDmg(o)||hasFlip(o);
const hasDmg=o=>!!(o.dmg||o.copy||[...(o.then||[]),...(o.else||[]),...(o.seq||[])].some(hasDmg));
const needsPrev=o=>(o.uses||o.keep)&&!!(o.dmg||o.copy||o.flip)||o.when?.did&&hasDmg(o)||[...(o.then||[]),...(o.seq||[])].some(needsPrev)||o.times&&o.uses&&hasDmg(o);
// Quem depende do passo anterior ("para cada carta descartada") obriga o anterior a acontecer antes do dano.
function inOrder(list){
  const ops=list.map(o=>o.seq?{...o,seq:inOrder(o.seq)}:o.then&&!o.times?{...o,then:inOrder(o.then)}:o);
  for(let k=1;k<ops.length;k++)if(needsPrev(ops[k]))for(let j=k-1;j>=0;j--){if(ops[j].nop||ops[j].flags||ops[j].flip)continue;if(!ops[j].dmg)ops[j]={...ops[j],pre:true};if(ops[j].when&&ops[j-1]?.when)continue;break;}
  return ops;
}
const plain=new Map(),unfx=a=>{
  if(!a.fx||a.fx==='joker')return a;
  if(!plain.has(a.n)){const c=allCards().find(c=>c.attacks?.some(z=>z.name===a.n&&z.effect)),z=c?.attacks.find(z=>z.name===a.n);plain.set(a.n,z?{...a,fx:'',d:parseInt(z.damage)||0,dmg:'',eff:z.effect,sim:parseAttack(z.effect,c.name)}:a);}
  return plain.get(a.n);
};
// "Para cada Pokémon, jogue uma moeda. Se der cara, ... aquele Pokémon".
function eachFlip(w,v,s){
  const t=targetOf(w.replace(/^(?=your opponent's)/i,'each of ').replace(/^of /i,'each of ').replace(/^(?=.*«both»)/,'each ')),y=clause(cap(s));
  return t&&y&&op(function*(x){let h=0,k=0;for(const u of targets(t,x)){toss(x,1);k++;if(!x.heads)continue;h++;x.last=[u];yield* exec([y],x);}x.heads=h;x.flips=k;},{flips:true,...val(x=>sum(targets(t,x),u=>valueOf([y],{...x,last:[u]}))/2)});
}
const sentences=t=>t.split(/(?<=[.)"•]) (?=[A-Z•])/).filter(Boolean);
function readOps(list){
  const ops=[];
  for(let k=0;k<list.length;k++){
    let s=list[k].trim(),o=null,m;
    // "Compre 8 em vez disso": troca a operação anterior.
    if(m=s.match(/^If (.+?), (.+) instead\.$/i)){const f=conditionOf(m[1]),them=/^put \d+ damage counters on them$/i.test(m[2])&&list[k-1]?.match(/^Put \d+ damage counters on (.+)\.$/i),y=f&&clause(cap(them?m[2].replace(/them$/,them[1]):m[2])),last=y?.flip?ops.findLastIndex(z=>z.flip):-1,at=last<0?ops.findLastIndex(z=>!z.nop):last;if(!y||at<0)return null;ops[at]={when:f,then:[y],else:[ops[at]]};continue;}
    if(m=s.match(/^If (.+?), flip (\d+) coins instead, and (.+)\.$/i)){const f=conditionOf(m[1]),y=[clause('Flip '+m[2]+' coins'),clause(cap(m[3]))];if(!f||!y.every(Boolean))return null;ops.push({when:f,then:y,else:ops.splice(0)});continue;}
    if(m=s.match(/^You can't add more than (\d+) damage in this way\.$/i)){const at=ops.findLastIndex(z=>z.dmg),z=ops[at];if(!z)return null;ops[at]={...z,dmg:(d,x)=>Math.min(d+ +m[1],z.dmg(d,x))};continue;}
    if((m=s.match(/^For each (.+), flip a coin\.$/i))&&/Pokémon/.test(m[1])){const z=list[k+1]?.trim().match(/^(If|For each) heads, (.*\bthat Pokémon\b.*)\.$/i);if(z&&(o=eachFlip(m[1],z[1],z[2]))){ops.push(o);k++;continue;}}
    if(/^If you (?:can't|don't)(?: discard \d+ cards in this way)?, this attack does nothing\.$/i.test(s)&&ops.at(-1)?.cost&&ops.at(-1).need>0&&ops.at(-1).can){const z=ops.pop();ops.push({when:x=>!!z.can(x),then:[z],else:[clause('This attack does nothing')],pre:true});continue;}
    if(/^Or, if /.test(s)&&ops.at(-1)?.when){const y=clause(s.slice(4).replace(/^if/,'If'));if(!y)return null;ops.push({...ops.pop(),else:[y]});continue;}
    if(/^If yes, |^If no, /.test(s)){const y=clause(cap(s.replace(/^If (?:yes|no), /,''))),yes=/^If yes/.test(s);if(!y)return null;ops.push({when:x=>!!x.yes===yes,then:[y]});continue;}
    o=clause(s);if(!o)return null;
    ops.push(o);
  }
  return ops.some(o=>!o.nop)?inOrder(ops):null;
}
const walk=function*(ops){for(const o of ops){yield o;yield* walk([...(o.then||[]),...(o.else||[]),...(o.seq||[])]);}};
function parseAttackBase(text,name=''){
  if(!String(text||'').trim())return null;
  const clean=norm(text,name).trim(),ops=clean?readOps(sentences(clean)):[];if(!ops)return null;
  if(ops[0]?.chosen)ops[0]={...ops[0],pre:true};
  // Quem volta para o baralho sai por último: o resto do texto ainda precisa dele em jogo.
  if(/Choose 1 of your opponent's Pokémon\. This attack does \d+ damage to that Pokémon|^This attack does \d+ damage to 1 of your opponent's [^.]+? for each [^.]*?attached to that Pokémon\./.test(clean))ops.unshift({dmg:()=>0});
  if(/^Shuffle this Pokémon and all cards attached to it into your deck\. If /.test(clean))ops.push(ops.shift());
  const all=[...walk(ops)],flags={};for(const o of ops.flatMap(o=>o.seq||[o]))if(o.flags)Object.assign(flags,Object.fromEntries(Object.entries(o.flags).filter(([,v])=>v)));
  return {ops,flags,coins:all.some(o=>o.flip||o.flips)?1:0,self:sum(all,o=>o.self||0),lock:all.some(o=>o.lock),drop:sum(all,o=>o.drop||0),
    bonus:x=>valueOf(ops,x),only:all.find(o=>o.only)?.only,cheap:all.find(o=>o.cheap)?.cheap,early:all.some(o=>o.early)};
}
// Quanto vale para quem joga, sem executar nada.
function valueOf(ops,x){
  let n=0;
  for(const o of ops){
    if(o.flip){x={...x,heads:1,flips:1,coin:.5};continue;}
    if(o.when){let ok=true;try{ok=o.when.did||o.when.late||x.coin?true:o.when(x);}catch{ok=false;}n+=valueOf(ok?o.then:o.else||[],x)*(x.coin||1);continue;}
    if(o.may){n+=Math.max(0,valueOf(o.then,x));continue;}
    if(o.seq){n+=valueOf(o.seq,x);continue;}
    if(o.times){let k=1;try{k=o.uses?1:o.times(x);}catch{}n+=k*valueOf(o.then,x);continue;}
    if(o.options){n+=Math.max(...o.options.map(l=>valueOf(l,x)));continue;}
    if(o.guess)x={...x,n:o.guess(x),did:true};
    if(o.val)n+=o.val(x)||0;
  }
  return n;
}
// Dano esperado antes das moedas: média dos resultados possíveis.
function estimate(ops,x,depth=0){
  const go=(list,d,y)=>{
    if(!list.length||y.stop)return y.stop?0:d;
    const [o,...rest]=list;
    if(o.copy)return depth?d:Math.max(0,...o.copy(y).map(({a})=>estimate(a.sim?.ops||[],{...y,at:a,base:a.d},1)));
    if(o.dmg){const z={...y};return go(rest,Math.max(0,o.dmg(d,z)),z);}
    if(o.flip){
      const k=o.flip(y),table=k===Infinity?[[0,.5],[1,.25],[2,.125],[3,.125]]:k>4?[[Math.round(k/2),1]]:Array.from({length:k+1},(_,h)=>[h,[1,1,2,6,24][k]/[1,1,2,6,24][h]/[1,1,2,6,24][k-h]/2**k]);
      return sum(table,([h,w])=>w*go(rest,d,{...y,heads:h,flips:k===Infinity?h+1:k}));
    }
    if(o.when){if(o.when.late)return go(rest,d,y);const z={...y},ok=o.when.did?z.did===undefined?!o.when.not:o.when(z):o.when(z);return go([...(ok?o.then:o.else||[]),...rest],d,z);}
    if(o.may)return go([...o.then,...rest],d,o.then[0]?.guess?{...y,n:o.then[0].guess(y),did:o.then[0].guess(y)>0}:{...y,did:true});
    if(o.seq)return go([...o.seq,...rest],d,y);
    if(o.times)return hasDmg(o)?go([...Array(Math.min(20,o.times(y))).fill(o.then).flat(),...rest],d,y):go(rest,d,y);
    if(o.guess){const n=o.guess(y);return go(rest,d,{...y,n,did:n>0,got:y.got||[]});}
    return go(rest,d,y);
  };
  return go(ops,x.base,x);
}
// Executa em ordem. Com fila, o que não muda o dano espera o dano ser causado.
function* exec(ops,x,queue){
  for(const o of ops){
    if(x.stop&&queue||S.winner!==null)return;
    if(o.flags){Object.assign(x.flags,Object.fromEntries(Object.entries(o.flags).filter(([,v])=>v)));continue;}
    if(o.nop||o.only||o.cheap||o.early)continue;
    if(o.dmg){x.base=Math.max(0,o.dmg(x.base,x));continue;}
    if(o.copy){yield* copyAttack(o,x,queue);continue;}
    if(o.flip){begin(x);toss(x,o.flip(x));continue;}
    if(o.when){
      if(queue&&(o.when.did&&!hasDmg(o)||o.when.late)){queue.push(o);continue;}
      yield* exec(o.when(x)?o.then:o.else||[],x,o.pre?null:queue);continue;
    }
    if(o.seq&&!(queue&&!o.pre&&!early_(o))){yield* exec(o.seq,x,o.pre?null:queue);continue;}
    if(queue&&!o.pre&&!(o.may&&early_(o))&&!(o.times&&hasDmg(o))){queue.push(o);continue;}
    if(o.seq){yield* exec(o.seq,x);continue;}
    if(o.times){const k=o.times(x);for(let z=0;z<Math.min(k,60);z++)yield* exec(o.then,x);continue;}
    if(o.options){const open=o.options.map((l,k)=>k).filter(k=>usable(o.options[k],x));const k=yield* ask(x,askOption('Escolha um efeito.',open.map(k=>o.labels[k]),{pick:()=>open.map((z,j)=>[valueOf(o.options[z],x),j]).sort((a,b)=>b[0]-a[0])[0][1]}));yield* exec(o.options[open[k||0]],x);continue;}
    if(o.may){
      if(!usable(o.then,x)){x.did=false;x.n=0;continue;}
      if(o.then[0].soft&&!o.sure){x.opt=true;x.greedy=isBot(x.i)&&valueOf(o.then,x)>=0;yield* exec(o.then.slice(0,1),x);x.opt=false;if(o.then.length>1&&x.did)yield* exec(o.then.slice(1),x);continue;}
      const yes=yield* ask(x,askOption((x.at?.n||x.b?.c.ability||x.c?.n||'Efeito')+': '+(o.label||'aplicar o efeito opcional')+'?',['Sim','Não'],{pick:()=>valueOf(o.then,x)>=0?0:1}));
      x.did=yes===0;if(x.did){yield* exec(o.then,x);if(o.then.every(z=>z.dmg))x.did=true;}continue;
    }
    x.counted=false;
    yield* o.run(x);
    if(!x.counted){x.n=1;x.did=true;}
    if(!o.quiet)begin(x);
  }
}
const usable=(ops,x)=>{const l=[...ops].filter(o=>!o.nop);if(l.some(o=>o.gate&&!o.gate(x)))return false;const must=l.find(o=>o.cost);if(must&&must.can&&!must.can(x))return false;return !l.length||l.some(o=>o.when?.did&&!o.when.not?!!o.else&&usable(o.else,x):o.when?usable(o.then,x)||!!o.else&&usable(o.else,x):o.seq?usable(o.seq,x):o.may?usable(o.then,x):o.options?o.options.some(z=>usable(z,x)):!o.can||o.can(x));};
function* copyAttack(o,x,queue){
  const list=o.copy(x);if(!list.length){x.base=0;log('Não há ataque para copiar.');return;}
  const k=yield* ask(x,askOption('Qual ataque copiar?',list.map(({u,a})=>show(a.n)+' · '+show(u.b.c.n)),{who:o.foe?1-x.i:x.i,pick:()=>list.map(({a},j)=>[attackDamage(x.p,x.b,x.v,a),j]).sort((a,b)=>o.foe?a[0]-b[0]:b[0]-a[0])[0][1]}));
  const a=list[k||0].a;log(show(x.b.c.n)+' copiou '+show(a.n)+'.');x.at=a;x.base=a.d;x.flags={...x.flags,...(a.sim?.flags||{})};
  if(a.eff&&!a.sim)log('Efeito não simulado de '+show(a.n)+': '+pt(a.eff));
  yield* exec(a.sim?.ops||[],x,queue);
}
// ---- Gatilhos ----
function* fire(type,info,test){
  for(const {e,x} of auras(type)){
    if(test&&!test(e,x))continue;
    const y=contextOf(x.i,x.b,{src:'ability',card:x.card,...info,quiet:true});yield* exec(e.ops,y);useUp(e,x);
  }
}
function* onAttach(i,b,c){
  if(c.special){const r=energyRule(c);if(r.attach&&(!r.fits||r.fits(b.c,b)))yield* exec(r.attach,contextOf(i,b,{src:'trainer',c,last:[unitOf(b)]}));}
  if(sideOf(b)>=0)yield* fire('onEnergy',{last:[unitOf(b)]},(e,x)=>e.f(c)&&e.test(unitOf(b),x));
}
// Depois do dano: quem foi atingido reage, e quem foi nocauteado também.
function* afterHit(x,struck){
  for(const [b,d] of struck){const u=unitOf(b);if(u.i<0||u.i===x.i)continue;yield* fire('onHurt',{attacker:x.b,d,last:[u]},(e,o)=>e.test(u,o)&&e.by(unitOf(x.b),o)&&d>=(e.least||0));}
  for(const [b] of struck){const u=unitOf(b);if(u.i<0||left(b)>0)continue;yield* fire('onKO',{attacker:x.b,last:[u]},(e,o)=>e.test(u,o)&&e.by(unitOf(x.b),o));}
}
// ---- Habilidades ----
const CAN={evolve:x=>x.b.evo===x.p.turn&&x.b.evoHand!==false,bench:x=>x.b.born===x.p.turn&&x.b.evo<0&&x.b.played!==false&&x.p.turn>0&&unitOf(x.b).j>0,arrive:x=>x.p.b[0]===x.b&&x.b.arrived===x.p.turn,retreat:x=>unitOf(x.b).j>0&&x.b.wentBack===x.p.turn};
// Habilidades antigas (Poké-Power e Poké-Body) de custo, recuo e ataque emprestado: mesma regra, redação que os leitores conhecem.
const typeRun='(?:(?:'+typeNames+') ?)+',braces=w=>w.match(new RegExp(typeNames,'g')).map(t=>'{'+TYPE_CODE[t]+'}').join('');
const steady=x=>!['Adormecido','Confuso','Paralisado'].includes(x.b.cond);
const mineOnly=(u,x)=>u.b===x.b;
const attacksOf=c=>(c.att||[]).filter(a=>a.fx!=='joker');
const lentRules=[
  [/^Once during your turn, instead of .+? normal attack, you may choose 1 of your opponent's Pokémon's attacks\./,()=>[{type:'borrow',test:mineOnly,cond:x=>!conditionsOf(x.b).length,list:(u,x)=>S.ps[1-x.i].b.filter(Boolean).flatMap(b=>attacksOf(b.c))}]],
  [/it copies all of the Defending Pokémon's attacks, including their costs\./,()=>[{type:'borrow',test:(u,x)=>u.b===x.b&&u.j===0,cond:steady,list:(u,x)=>{const b=S.ps[1-x.i].b[0];return b?attacksOf(b.c):[];}}]],
  [/^Whenever an Evolved Pokémon attacks .+?, it can use any attack from its Basic card or any Evolution card attached to it\./,()=>[{type:'borrow',test:u=>u.b.stack.length>1,cond:steady,list:u=>u.b.stack.slice(0,-1).flatMap(attacksOf)}]],
  [/ always has a copy of every attack your Psychic Pokémon in play have /,()=>[{type:'borrow',test:mineOnly,cond:steady,list:(u,x)=>S.ps[x.i].b.filter(b=>b&&b!==x.b&&typesOf(b).includes('Psíquica')).flatMap(b=>attacksOf(b.c))}]],
  [/^\S+ can use any attack from its Basic Pokémon\. .+ that attack does 30 more damage to the Active Pokémon/,()=>[{type:'borrow',test:mineOnly,list:u=>u.b.stack.slice(0,-1).filter(c=>!c.stage).flatMap(attacksOf).map(a=>a.d>0?{...a,d:a.d+30}:a)}]],
  [/^Unown L can use any attack from any Unown in play/,()=>[{type:'borrow',test:mineOnly,list:(u,x)=>S.ps.flatMap(p=>p.b.filter(b=>b&&b!==x.b&&/^Unown\b/.test(evoName(b.c)))).flatMap(b=>attacksOf(b.c))}]],
  [/^If any basic Energy card attached to \S+ is the same type as any of your Pokémon, the Retreat Cost for those Pokémon is 0/,()=>[{type:'retreat',n:-99,test:(u,x)=>u.i===x.i&&x.b.en.some(e=>!e.special&&typesOf(u.b).includes(e.t))}]],
  [/^You may make Floodlight do 10 more damage for each Water Energy attached to Lanturn but not used to pay/,()=>[{type:'add',test:mineOnly,vs:()=>true,cond:steady,n:x=>{const at=x.b.c.att.find(a=>a.n==='Floodlight');if(!at)return 0;const c=costOf(x.b,at),need=Object.values(c).reduce((s,n)=>s+n,0),water=energyCount(x.b,'Água');return 10*Math.max(0,Math.min(water-(c['Água']||0),energyCount(x.b)-need));}}]]
];
const reworded=[
  [/["”]$/,''],[/colorless colorless (?=less|more)/,'{C}{C} '],[/^Entei's Retreat Cost is Colorless Energy less for each Fire Energy attached to Entei/,"This Pokémon's Retreat Cost is {C} less for each Fire Energy attached to this Pokémon"],
  [/You can't use more than 1 (.+?) Poké-Body each turn/,"You can't apply more than 1 $1 Poké-Body at a time"],
  [/^As long as your opponent has any Pokémon-ex as his or her Active Pokémon,/,"If your opponent's Active Pokémon is a Pokémon ex,"],
  [/^As long as there is an? (\w+) Energy card attached to (.+?), its Retreat Cost/,"If $2 has any $1 Energy attached, $2's Retreat Cost"],
  [/^(As long as this Pokémon is your Active Pokémon), its Retreat Cost/,"$1, this Pokémon's Retreat Cost"],
  [/^If your opponent's Active Pokémon is a Basic Pokémon, its Retreat Cost/,"Your opponent's Active Basic Pokémon's Retreat Cost"],
  [/^If you have any (\w+) Energy attached to your Active Pokémon, the Retreat Cost for that Pokémon is 0/,'Your Active Pokémon that has any $1 Energy attached has no Retreat Cost'],
  [/^As long as Nidoqueen is in play, the Retreat Cost for (.+?) is 0/,'The Retreat Cost for $1 «both» is 0'],
  [/^As long as Unown Z is Benched, you pay no Energy cost to retreat a Pokémon with Unown in its name/,'As long as this Pokémon is on your Bench, each of your Pokémon that has "Unown" in its name has no Retreat Cost'],
  [/^During your first turn, this Pokémon has/,"If it's your first turn, this Pokémon has"],
  [/^If (\S+) is anywhere under \S+, the Retreat Cost for each of your Water Pokémon/,'If $1 is anywhere under this Pokémon, the Retreat Cost for each of your {W} Pokémon'],
  [/^(Once during your turn)(?: \(before your attack\))?, if \S+ is on your Bench, you may reduce your Active Pokémon's Retreat Cost to 0/,'$1, if this Pokémon is on your Bench, you may use this Ability. During this turn, your Active Pokémon has no Retreat Cost'],
  // shortcut: só pergunta quando sai do Ativo no seu turno; trocar se aparecer caso de saída forçada no turno do adversário.
  [/^If Magcargo is your Active Pokémon and moves to the Bench, remove 1 Fire Energy card .+$/,'Once during your turn, when this Pokémon moves from the Active Spot to your Bench, you may move a Fire Energy from this Pokémon to your Active Pokémon.'],
  [/any Energy attached to (?:it|him|her)\b/,'any Energy attached'],[/any React Energy cards attached to it/,'any React Energy attached'],[/ has 1 Energy or less attached to it/,' has 1 or less Energy attached'],
  [/ each Pokémon in play \(except for (.+?)\)/,' each Pokémon «both» except $1'],[/ each player's Pokémon \(excluding (.+?)\)/,' each Pokémon «both» except $1'],[/ \(excluding Pokémon-ex\)/,' except Pokémon ex'],
  [/(?<=for )each (?=[^.,]+ you have in play)/,'each of your '],[/(?<=for )each (?=[^.]+,[^.]+ you have in play)/,'your '],[/ you have in play/,''],
  [/Energy in the attack costs? of (.+?) that has the (.+?) attack$/,'Energy in the cost of attacks used by $1 that has the $2 attack'],[/Energy in the attack costs? of (?:each of (?=this))?(.+?)'s attacks/,'Energy in the cost of attacks used by $1'],
  [/the attack cost of (.+?) is (?:now )?0/i,(_,w)=>'ignore all Energy in the cost of attacks used by '+w.replace(/^each of /,'').replace(/'s attacks?$/,'')],
  [/the attack cost of (.+?)'s attacks? is /i,'attacks used by $1 cost '],
  [/the attack cost of (\S+(?: ex)?)'s (.+?) is now (.+?)(?: and \1's (.+?) is now (.+?))?(?=\.|$)/i,(all,w,a,c,a2,c2)=>'this Pokémon can use the '+a+' attack for '+braces(c)+(a2?' and this Pokémon can use the '+a2+' attack for '+braces(c2):'')]
];
// Numa lista de nomes, o próprio nome é um nome, não "este Pokémon".
const listed_=(s,name)=>s.replace(/(?<=Retreat Cost for (?:each |your )?)[^.]+?(?= is | \(both)/,w=>w.includes(',')?w.replaceAll(name,name.split('').join('\u200b')):w);
const modern=(text,name)=>/cost/i.test(text)||/^If Magcargo/.test(text)?listed_(reworded.reduce((s,[p,to])=>s.replace(p,to),String(text).replace(/[’‘]/g,"'").replace(/\.(["”])$/,'.').trim().replace(/\.$/,''))+'.',name).replaceAll('used by '+name+' cost','used by this Pokémon cost'):text;
function parseAbilityBase(text,name=''){
  if(!String(text||'').trim())return null;
  const lent=lentRules.find(([p])=>p.test(String(text).replace(/[’‘]/g,"'")));if(lent)return {auras:lent[1]()};
  text=modern(text,name);
  let list=sentences(norm(text,name)),limit='',once='';
  list=list.filter(s=>{
    let m;
    if(m=s.match(/^You can't use more than 1 (.+?) (?:Ability|Poké-Power)(?: (?:during|each|in) .+)?\.$/i)){limit=m[1].replace(/^Ability that has "(.+?)" in its name$/i,'$1');return false;}
    if(m=s.match(/^You can't use more than 1 Ability that has "(.+?)" in its name each turn\.$/i)){limit=m[1];return false;}
    if(m=s.match(/^(?:The effect of (.+?) doesn't stack|You can't apply more than 1 (.+?) (?:Ability|Poké-Body)(?: .+)?)\.$/i)){once=m[1]||m[2];return false;}
    return !/^(?:You can't use this Ability on a Pokémon that would be Knocked Out|If they have \d+ or more Benched Pokémon, they discard .+|If more than one effect changes .+|You can apply only 1 .+|If the first attack Knocks Out .+, you may attack again after .+)\.$/i.test(s);
  });
  if(!list.length)return null;
  // "Também pode usar quando for Nocauteado": a mesma ação vira um gatilho extra.
  const also=list.findIndex(s=>/^You may also use this Ability if this Pokémon is in the Active Spot and is Knocked Out by damage from an attack from your opponent's Pokémon\.$/i.test(s));
  if(also>0){const rest=list.filter((s,k)=>k!==also),a=parseAbility(rest.join(' ')),ops=readOps(rest.slice(1));return a&&ops&&{...a,auras:[{type:'onKO',test:(u,x)=>u.b===x.b&&u.j===0,by:(u,x)=>u.i!==x.i,ops:[{may:true,then:ops,label:'usar a habilidade'}]}]};}
  const inPile=list.join(' ').match(/^Once during your turn, if this Pokémon is in your discard pile, you may put (?:it|this Pokémon) onto your Bench\.(?: (.+))?$/i);
  if(inPile){const ops=inPile[1]?readOps(sentences(inPile[1].replace(/^(?:If you do|Then), (\w)/i,(_,w)=>w.toUpperCase()))):[];return ops&&{fromDiscard:ops};}
  const inPile2=list.join(' ').match(/^Once during your turn, if this Pokémon is in your discard pile, you may (?:put (?:it|this Pokémon) (into your hand|on the bottom of your deck)|(flip a coin)\. If heads, put this Pokémon onto your Bench and attach (\d+) Basic Energy cards of different types from your discard pile to this Pokémon)\.$/i);
  if(inPile2)return {fromDiscard:[],home:inPile2[1]?/hand/i.test(inPile2[1])?'hand':'deck':'',rebirth:+inPile2[3]||0};
  const inHand=list.join(' ').match(/^Once during your turn, if this Pokémon is in your hand,? and (?:if )?(.+?), you may (?:use this Ability\. Put|put) this Pokémon onto your Bench\.$/i);
  if(inHand){const f=conditionOf(inHand[1]);return f&&{fromHand:f};}
  const stops=[];
  if(!/^(?:Once|As often|When you play|You must)/i.test(list[0]))list=list.filter(s=>{const z=s.match(/^This power (?:can't be used|doesn't work|stops working) (?:if|while) (.+)\.$/i),f=z&&conditionOf(z[1]);if(f)stops.push(f);return !f;});
  let extraIf='';
  let moment='',cost=[],often=false,can=[],m=list[0].match(/^You must (.+?) in order to use this (?:Ability|Poké-Power)\.$/i);
  if(m){const c=readSeq(m[1]);if(!c)return null;cost=c;list.shift();}
  if(list[0]&&(m=list[0].match(/^(When|Once during your turn, when) (you play .+?|this Pokémon moves .+?)(?: during your turn)?, (?:if (.+?), )?you may (.+)$/i))&&(extraIf=m[3],m=[m[0],'Once','when',m[2],m[4]])||list[0]&&(m=list[0].match(/^(Once|As often as you like|) ?during your turn,? (?:(if|when) (.+?), )?you may (.+)$/i))){
    often=/^As/i.test(m[1]);
    if(extraIf){const f=conditionOf(extraIf);if(!f)return null;can.push(f);}
    const order=m[4].match(/^(.+?) in order to use this Ability\.$/i);if(order){const c=readSeq(order[1]);if(!c)return null;cost=c;m[4]='use this Ability.';}
    const head=m[0],start=head.match(/ during your turn,? (?:if|when) /i)||head.match(/^When /i);let rest=m[4],cond=m[3]||'';
    if(m[2]){
      const w=/^when$/i.test(m[2]);
      if(w){const k=/to evolve/i.test(cond)?'evolve':/onto your Bench/i.test(cond)?'bench':/moves? from (?:your|the) Bench to (?:the Active Spot|become your Active Pokémon)/i.test(cond)?'arrive':/moves? from the Active Spot to (?:your|the) Bench/i.test(cond)?'retreat':'';if(!k)return null;moment=k;can.push(CAN[k]);const extra=cond.match(/to evolve (?:1 of )?your (.+)$/i);if(extra&&/^Active Pokémon(?: during your turn)?$/i.test(extra[1]))can.push(x=>x.b===x.p.b[0]);else if(extra&&!/^Pokémon(?: during your turn)?$/i.test(extra[1]))return null;}
      else{const f=conditionOf(cond);if(!f)return null;can.push(f);}
    }
    if(/^During your turn/i.test(head))limit='VSTAR';
    const use=/^use this (?:Ability|Poké-Power)\.$/i.test(rest);
    const tail=list.slice(1).filter(s=>{const z=s.match(/^(?:If (.+?), you can't use this Ability|This power can't be used (?:if|while) (.+?)|You can't use this Ability (?:if|during) (.+?))\.$/i);if(!z)return true;const w=z[1]||z[2]||z[3],f=/^your first turn$/i.test(w)?x=>x.p.turn===1:conditionOf(w);if(f)can.push(x=>!f(x));return !f;});
    if(use&&tail[0]&&!cost.length)tail[0]=tail[0].replace(/^If you do, (\w)/i,(_,w)=>w.toUpperCase());const ops=readOps([...(use?[]:[cap(rest)]),...tail]);if(!ops)return null;
    // "Pode" já foi respondido ao apertar o botão.
    const all=[...cost.map(o=>({...o,cost:true})),...ops.map((o,k)=>k===0&&!cost.length&&o.may?{...o,sure:false}:o)];
    return {spare:/on a Pokémon that would be Knocked Out\./i.test(text)?10*(text.match(/put (\d+) damage counter/i)?.[1]||0):0,many:often,moment,limit,game:/^During your turn/i.test(head),ops:all,can:x=>can.every(f=>f(x))&&cost.every(o=>!o.can||o.can(x)&&(!o.need||!o.guess||o.guess(x)>=o.need))&&usable(ops,x),want:x=>valueOf(all,x)>4,run:x=>exec(all,x),label:text};
  }
  const auras=chain(list);
  return auras?.length?{auras:(stops.length?withCond(auras,x=>!stops.some(f=>f(x))):auras).map(e=>once?{...e,once}:e)}:null;
}
function chain(list){
  const auras=[];
  for(let k=0;k<list.length;k++){
    let l=null,used=0;
    // Gatilho com continuação: "jogue uma moeda. Se sair cara, ..."
    for(let z=list.length;z>k&&!l;z--){l=z===k+1?heldStatic(list[k]):longStatic(list.slice(k,z));used=z-k;}
    if(!l)return null;
    auras.push(...l);k+=used-1;
  }
  return auras;
}
// Duas ou mais frases que formam um efeito contínuo só.
function longStatic(list){
  const s=list.join(' ');let m;
  if(/^(?:Then, )?discard this card\.$/i.test(list.at(-1))){const l=list.length>2?longStatic(list.slice(0,-1)):staticOf(list[0]);if(l)return l.map(spent1);}
  const whole=staticOf(s);if(whole)return whole;
  if(m=s.match(/^(?:If any damage is done to (.+?) by attacks|(?:If|When) (.+?) would be damaged by an attack), flip a coin\. If heads, prevent that damage\.$/i)){const t=who(m[1]||m[2]);return t&&[{type:'prevent',test:t,coin:true}];}
  const first=triggers.map(([p])=>list[0].replace(/\.$/,'').match(p)).find(Boolean);
  if(first){const rest=first[first.length-1],start=list[0].replace(/\.$/,'').slice(0,-rest.length),ops=readOps([cap(rest)+'.',...list.slice(1)]),base=ops&&staticOf(start+'draw a card');return base&&base.map(e=>({...e,ops}));}
  return null;
}
// Frases inteiras com forma própria.
statics.push(
  [/^if (.+?) has full HP and would be Knocked Out by damage from an attack(?: from .+?)?, (?:it|that Pokémon) is not Knocked Out,? and its remaining HP becomes (\d+)$/i,([w,n])=>{const t=who(w);return t&&[{type:'sturdy',test:t,full:true,n:+n}];}],
  [/^if (.+?) would be Knocked Out by damage from an attack(?: from .+?)?, (?:it|that Pokémon|this Pokémon) is not Knocked Out,? and its remaining HP becomes (\d+)(?: instead)?$/i,([w,n])=>{const t=who(w);return t&&[{type:'sturdy',test:t,n:+n}];}]
);
// ---- Regras extras: só entram quando as principais não reconheceram o trecho ----
const ultraNames=/^(?:Dawn Wings |Dusk Mane |Ultra )?(?:Nihilego|Buzzwole|Pheromosa|Xurkitree|Celesteela|Kartana|Guzzlord|Poipole|Naganadel|Stakataka|Blacephalon)\b/;
const isUltra=c=>c.k==='P'&&ultraNames.test(evoName(c).replace(/^.+ & /,''))||c.k==='P'&&ultraNames.test(evoName(c));
const tagTrainers=new Set(['Bellelba & Brycen-Man','Cynthia & Caitlin','Guzma & Hala','Mallow & Lana','Misty & Lorelei','Red & Blue','Sabrina & Brycen']);
const isTagTeam=c=>c.k==='P'?/ & .+ GX$/.test(evoName(c)):tagTrainers.has(evoName(c));
const curly=s=>s.replace(/'/g,'’');
const kindWord=w=>!w||/^cards?$/i.test(w)?()=>true:filterOf(w);
const babies=new Set(['Pichu','Cleffa','Igglybuff','Smoochum','Tyrogue','Elekid','Magby','Azurill','Wynaut','Togepi']);
moreFilters.push(
  [/^Pokémon LV\.X$/i,()=>c=>c.k==='P'&&/ LV\.X$/.test(evoName(c))],
  [/^Baby Pokémon$/i,()=>c=>c.k==='P'&&!c.stage&&c.h<=50&&babies.has(evoName(c).replace(/ δ$/,''))],
  [/^Owned(?: or (\w+))? Pokémon$/i,([w])=>c=>c.k==='P'&&(/['’]s /.test(evoName(c))||!!w&&evoName(c).includes(w))],
  [/^(Pokémon.+?) and (Baby Pokémon|Owned (?:or \w+ )?Pokémon)$/i,([a,b])=>{const f=filterOf(a),g=filterOf(b);return f&&g&&((c,z)=>f(c,z)||g(c,z));}],
  [/^Ultra Beasts?(?: (Pokémon.*|cards?))?$/i,([w])=>{const f=kindWord(w);return f&&((c,b)=>isUltra(c)&&f(c,b));}],
  [/^non-Ultra Beast (.+)$/i,([w])=>{const f=filterOf(w);return f&&((c,b)=>!isUltra(c)&&f(c,b));}],
  [/^TAG TEAMs?(?: (.+))?$/,([w])=>{const f=kindWord(w);return f&&((c,b)=>isTagTeam(c)&&f(c,b));}],
  [/^(Single|Rapid|Fusion) Strike Energy$/,([w])=>c=>c.k==='E'&&evoName(c)===w+' Strike Energy'],
  [/^(Single|Rapid|Fusion) Strike(?: (.+))?$/,([w,k])=>{const f=kindWord(k);return f&&((c,b)=>sealed(c,w[0])&&f(c,b));}],
  [/^(?:\{\*\}|◇)(?: (.+))?$/,([w])=>{const f=kindWord(w);return f&&((c,b)=>/◇/.test(evoName(c))&&f(c,b));}],
  [/^(.+?) that (?:has|have) (?:an? )?Abilit(?:y|ies)$/i,([w])=>{const f=filterOf(w);return f&&((c,b)=>f(c,b)&&has(c,b));}],
  [/^(.+?) that (?:has|have) ([A-Z]\w+) in (?:its|their) names?$/,([w,n])=>{const f=filterOf(w);return f&&(c=>f(c)&&evoName(c).includes(n));}],
  [/^(.+?) that (?:is|are) affected by (?:a |any )?Special Conditions?$/i,([w])=>{const f=filterOf(w);return f&&((c,b)=>!!b&&f(c,b)&&conditionsOf(b).length>0);}],
  [/^(.+) (?:ex|GX|V)$/,([w],s)=>cardNames().has(w)&&(c=>evoName(c)===s)],
  [/^[A-Z].*'.+$/,(_,s)=>cardNames().has(curly(s))&&(c=>curly(evoName(c))===curly(s))]
);
moreTargets.push(
  [/^the (?:new Active Pokémon|Pokémon you (?:moved|attached|put) .+? (?:to|on))$/i,()=>targetOf('that Pokémon')]
);
const lostOf=p=>p.lost||[],kindsIn=l=>new Set(l).size;
moreAmounts.push(
  [/^(?:of )?your (.+?),? in the Lost Zone$/i,([w])=>{const f=filterOf(w);return f&&(x=>lostOf(x.p).filter(c=>f(c)).length);}],
  [/^(.+?)(?: cards?)? in the Lost Zone «both»$/i,([w])=>{const f=filterOf(w);return f&&(x=>[...lostOf(x.p),...lostOf(x.q)].filter(c=>f(c)).length);}],
  [/^Special Condition affecting this Pokémon$/i,()=>x=>conditionsOf(x.b).length],
  [/^other Pokémon «both»$/i,()=>x=>inPlay().length-1],
  [/^(.+? Energy)(?: cards?)? attached to all of your Pokémon$/i,([w])=>{const f=filterOf(w);return f&&(x=>sum(unitsOf(x.p),u=>u.b.en.filter(e=>f(e)).length));}],
  [/^Pokémon fewer you have$/i,()=>x=>Math.max(0,unitsOf(x.q).length-unitsOf(x.p).length)],
  [/^of their (?:remaining )?Prize cards$/i,()=>x=>x.q.pr.length],
  [/^different types of Pokémon you have$/i,()=>x=>kindsIn(unitsOf(x.p).flatMap(u=>typesOf(u.b)))]
);
const usedLast=(x,f)=>(x.p.usedLast?.[x.p.turn-1]||[]).some(f);
const usedPower=(p,w)=>(p.limits||[]).some(([n,t])=>n===w&&t>0);
moreConditions.push(
  [/^(you have|your opponent has)(?: already)? used (?:your|their) (GX attack|VSTAR Power)(?: during this game)?$/i,([w,k])=>x=>usedPower(/^you have/i.test(w)?x.p:x.q,k.split(' ')[0])],
  [/^the total of both players' remaining Prize cards is exactly (\d+)$/i,([n])=>x=>x.p.pr.length+x.q.pr.length===+n],
  [/^each player has exactly (\d+) Prize cards? remaining$/i,([n])=>x=>x.p.pr.length===+n&&x.q.pr.length===+n],
  [/^you have at least (\d+) more Prize cards remaining than your opponent$/i,([n])=>x=>x.p.pr.length>=x.q.pr.length+ +n],
  [/^you have any (.+?)(?: cards?)? in the Lost Zone$/i,([w])=>{const f=filterOf(w);return f&&(x=>lostOf(x.p).some(c=>f(c)));}],
  [/^(you have|your opponent has) (\d+) or more (.+?)(?: cards?)? in the Lost Zone$/i,([s,n,w])=>{const f=filterOf(w);return f&&(x=>lostOf(/^you h/i.test(s)?x.p:x.q).filter(c=>f(c)).length>=n);}],
  [/^(?:there are )?(\d+) or more damage counters on your Benched Pokémon$/i,([n])=>x=>sum(benched(x.p),u=>u.b.dmg/10)>=n],
  [/^there are (\d+) or more damage counters on your Benched Pokémon$/i,([n])=>x=>sum(benched(x.p),u=>u.b.dmg/10)>=n],
  [/^you have fewer Pokémon(?: in play)? than your opponent$/i,()=>x=>unitsOf(x.p).length<unitsOf(x.q).length],
  [/^you don't have more Pokémon(?: in play)? than your opponent$/i,()=>x=>unitsOf(x.p).length<=unitsOf(x.q).length],
  [/^you and your opponent have the same number of Benched Pokémon$/i,()=>x=>benched(x.p).length===benched(x.q).length],
  [/^1 of your opponent's Pokémon(?: in play)? has the same name as 1 of your Pokémon(?: in play)?$/i,()=>x=>unitsOf(x.p).some(u=>unitsOf(x.q).some(v=>evoName(u.b.c)===evoName(v.b.c)))],
  [/^your opponent's Active Pokémon has (less|more) remaining HP than this Pokémon$/i,([w])=>x=>!!x.v&&(w==='less'?left(x.v)<left(x.b):left(x.v)>left(x.b))],
  [/^your opponent's Active Pokémon's maximum HP is (\d+) or more$/i,([n])=>x=>!!x.v&&hpOf(x.v)>=n],
  [/^this Pokémon has (\d+) or more different types of basic Energy attached(?: to it)?$/i,([n])=>x=>kindsIn(x.b.en.filter(basicEnergy).map(e=>e.t))>=n],
  [/^(?:1 of )?your (.+?) used an attack during your last turn$/i,([w])=>{const f=filterOf(w);return f&&(x=>usedLast(x,u=>f(u.c)));}],
  [/^(?:1 of )?your (.+?) used (.+?) during your last turn$/i,([w,n])=>{const f=filterOf(w);return f&&(x=>usedLast(x,u=>u.n===n&&f(u.c)));}],
  [/^1 of your opponent's Pokémon used a GX attack during their last turn$/i,()=>x=>(x.q.limits||[]).some(([n,t])=>n==='GX'&&t>0&&t===x.q.turn)],
  [/^your opponent's Active Pokémon moved from the Bench to the Active Spot during your opponent's last turn$/i,()=>x=>!!x.v&&x.v.arrived===x.q.turn],
  [/^any of your (.+?) (?:was|were) healed during this turn$/i,([w])=>{const f=filterOf(w);return f&&(x=>unitsOf(x.p,b=>f(b.c,b)&&b.healed===S.round).length>0);}],
  [/^both Active Pokémon are the same type$/i,()=>x=>!!x.v&&!!x.p.b[0]&&typesOf(x.p.b[0]).some(t=>typesOf(x.v).includes(t))],
  [/^you have (\d+) or more Pokémon that have the (.+?) Ability in your discard pile$/i,([n,w])=>x=>x.p.discard.filter(c=>c.ability===w).length>=n],
  [/^(?:that card|the card you discarded|it)(?: is|'s) an? (.+?)(?: card)?$/i,([w])=>{const f=filterOf(w);return f&&usesDid(x=>!!x.got?.length&&x.got.every(c=>f(c)));}],
  [/^you find (?:an?|any) (.+?)(?: cards?)? (?:there|in (?:it|their hand))$/i,([w])=>{const f=filterOf(w);return f&&usesDid(x=>(x.seen||[]).some(c=>f(c)));}],
  [/^a card in your opponent's hand has the same name as a card in your hand$/i,()=>x=>handOf(x).some(c=>x.q.h.some(d=>evoName(c)===evoName(d)))],
  [/^you win$/i,()=>usesDid(x=>!!x.won)],
  [/^they have (\d+) or more cards in their hand$/i,([n])=>x=>x.q.h.length>=n],
  [/^any of those cards are (.+?) cards$/i,([w])=>{const f=filterOf(w);return f&&usesDid(x=>(x.got||[]).some(c=>f(c)));}],
  [/^(?:the |all )?(?:both )?1 of your opponent's Pokémon is Knocked Out by damage from this attack$/i,()=>late(x=>(x.struck||[]).some(([b])=>sideOf(b)===1-x.i&&left(b)<=0))],
  [/^your opponent's Active Pokémon is Knocked Out by damage from an attack from your (.+)$/i,()=>null]
);
const sayWon=(x,up)=>{x.won=up;log('Pedra, papel ou tesoura: '+names[up?x.i:1-x.i]+' ganhou.');};
const guessed=x=>x.guess===true;
// Adivinhação: quem joga separa um Pokémon da mão e o adversário responde sem ver.
const hidden_=x=>(x.got||[])[0];
const wrongs=(right,list,n)=>{const l=[...new Set(list)].filter(z=>z!==right);while(l.length>=n)l.splice(Math.floor(rnd()*l.length),1);l.splice(Math.floor(rnd()*(l.length+1)),0,right);return l;};
clauses.push(
  [/^this (?:attack's )?damage isn't affected by Weakness and Resistance$/i,()=>({flags:{noWeak:true,noResist:true}})],
  [/^also apply Weakness and Resistance for Benched Pokémon$/i,()=>({flags:{benchToo:true}})],
  [/^this attack does (\d+) damage to 1 of your opponent's Benched Pokémon, or (\d+) damage if that Pokémon retreated from the Active Spot during your opponent's last turn$/i,([a,b])=>{const t=targetOf("1 of your opponent's Benched Pokémon"),k=(x,u)=>u.b.wentBack===x.q.turn&&x.q.retreated?+b:+a;
    return op(function*(x){for(const u of yield* units(x,t,{foe:false,title:'Causar dano em qual Pokémon?',pick:l=>[...l].sort((u,v)=>k(x,v)-k(x,u))[0]}))finish(x,hit(x,u,k(x,u)));},val(x=>benched(x.q).length?+a:0));}],
  [/^you and your opponent play Rock-Paper-Scissors(?: until someone wins)?$/i,()=>act(x=>sayWon(x,rnd()<.5),{pre:true,...val(1)})],
  [/^the Pokémon this card is attached to recovers from all Special Conditions$/i,()=>clause('This Pokémon recovers from all Special Conditions')],
  [/^you can't do more than (\d+) damage(?: to a Benched Pokémon)? in this way$/i,()=>null],
  [/^put damage counters on your opponent's Active Pokémon equal to the number of damage counters on 1 of your Benched Pokémon$/i,()=>op(function*(x){const [u]=yield* units(x,targetOf('1 of your Benched Pokémon'),{title:'Copiar os contadores de qual Pokémon?',f:u=>u.b.dmg>0,pick:wounded});if(u&&x.v)finish(x,counters(x,unitOf(x.v),u.b.dmg/10));},val(x=>Math.max(0,...benched(x.p).map(u=>u.b.dmg))))],
  [/^choose (\d+) of your opponent's Pokémon and quadruple the number of damage counters on each of them$/i,([n])=>op(function*(x){for(const u of yield* units(x,targetOf(n+" of your opponent's Pokémon"),{f:u=>u.b.dmg>0,pick:wounded}))counters(x,u,u.b.dmg/10*3);},val(x=>3*sum(unitsOf(x.q),u=>u.b.dmg)))],
  [/^discard cards from the top of your deck until only (\d+) card remains$/i,([n])=>act(x=>mill(x,x.i,Math.max(0,x.p.d.length-n)),{guess:x=>x.p.d.length/3,...val(-40)})],
  [/^discard (?:up to )?(\d+) cards? from the top of your deck$/i,([n])=>op(function*(x){const k=yield* ask(x,askOption('Descartar quantas cartas do topo do baralho?',Array.from({length:Math.min(+n,x.p.d.length)+1},(_,j)=>String(j)),{pick:l=>x.p.d.length>14?l.length-1:Math.min(1,l.length-1)}));mill(x,x.i,k||0);},{pre:true,guess:x=>x.p.d.length>14?+n:1,...val(-6)})],
  [/^discard (?:a|the top) card from the top of your opponent's deck for each (.+)$/i,([w])=>{const f=amountOf(w);return f&&{...act(x=>mill(x,1-x.i,f(x)),val(10)),uses:f.uses};}],
  [/^each player discards (an?|\d+) cards? from their hand$/i,([n])=>op(function*(x){for(const s of [1-x.i,x.i]){const p=S.ps[s],l=yield* choose(x,p.h.filter(c=>c!==x.c),[{f:()=>true,min:count(n),max:count(n)}],{title:'Descarte',of:'da mão',who:s,owner:p,pick:junk(p,count(n))});for(const c of l)p.discard.push(take(p.h,c.id));log(names[s]+' descartou: '+listed(l)+'.');}},val(x=>x.q.h.length?6:1))],
  [/^each player reveals their hand$/i,()=>act(x=>{x.got=S.ps.flatMap(p=>p.h.filter(c=>c!==x.c));for(const p of S.ps)log(names[S.ps.indexOf(p)]+' mostrou a mão: '+listed(p.h.filter(c=>c!==x.c))+'.');},{...val(1)})],
  [/^each player (?:counts the cards in their hand, )?shuffles (?:those cards|their hand) into their deck,? (?:and |then )?draws? that many cards$/i,()=>act(x=>{for(const s of [x.i,1-x.i]){const p=S.ps[s],l=p.h.filter(c=>c!==x.c);for(const c of l)p.d.push(take(p.h,c.id));shuffle(p.d);draw(s,l.length);}},val(8))],
  [/^your opponent counts the cards in their hand, shuffles those cards into their deck, then draws? that many cards$/i,()=>act(x=>{const l=[...x.q.h];for(const c of l)x.q.d.push(take(x.q.h,c.id));shuffle(x.q.d);draw(1-x.i,l.length);},val(6))],
  [/^each player reveals the top (\d+) cards of their deck and puts all (.+?) they find there into their hand$/i,([n,w])=>{const f=filterOf(w);return f&&act(x=>{for(const p of [x.p,x.q]){const l=p.d.slice(0,n);log(names[S.ps.indexOf(p)]+' revelou: '+listed(l)+'.');for(const c of l)if(f(c))p.h.push(take(p.d,c.id));shuffle(p.d);}},val(12));}],
  [/^(?:then, )?each player shuffles the other cards(?: back)? into their deck$/i,()=>({nop:true})],
  [/^each player may draw up to (\d+) cards$/i,([n])=>op(function*(x){for(const s of [x.i,1-x.i]){const p=S.ps[s],max=Math.min(+n,p.d.length);const k=max?yield* ask(x,askOption('Comprar quantas cartas?',Array.from({length:max+1},(_,j)=>String(j)),{who:s,pick:l=>p.d.length>8?l.length-1:0})):0;if(k)draw(s,k);}},val(16))],
  [/^you draw first$/i,()=>({nop:true})],
  [/^your opponent chooses 1 of their(?: own)? Pokémon$/i,()=>op(function*(x){yield* units(x,targetOf("1 of your opponent's Pokémon"),{foe:false,who:1-x.i,title:'Escolha 1 dos seus Pokémon.',pick:l=>[...l].sort((a,b)=>left(b.b)-left(a.b))[0]});},{chosen:true,pre:true,...val(0)})],
  [/^your opponent chooses to discard the top (\d+) cards of their deck or to discard (\d+) cards from their hand$/i,([a,b])=>{const o=clause('Your opponent discards '+b+' cards from their hand');return op(function*(x){if((yield* ask(x,askOption('Descartar o quê?',[a+' cartas do topo do baralho',b+' cartas da mão'],{who:1-x.i,pick:()=>x.q.d.length>12?0:1})))===1)yield* o.run(x);else mill(x,1-x.i,+a);},val(16));}],
  [/^put a random card from your opponent's hand in(?:to)? the Lost Zone$/i,()=>act(x=>{const c=anyOf(x.q.h);if(c){lostOf(x.q);(x.q.lost||=[]).push(take(x.q.h,c.id));log(show(c.n)+' foi para a Zona Perdida.');}finish(x,c?1:0);},val(x=>x.q.h.length?13:0))],
  [/^put a Basic Pokémon from either player's discard pile onto (?:that player's|its owner's) Bench$/i,()=>op(function*(x){const l=S.ps.flatMap(p=>findSlot(p)>0?p.discard.filter(c=>c.k==='P'&&!c.stage):[]),[c]=yield* ask(x,askCards('Qual Básico vai para o banco do dono?',l,1,{need:1,pick:z=>[z.find(c=>x.p.discard.includes(c))||z[0]]}));if(c){const p=x.p.discard.includes(c)?x.p:x.q;send(x,p,[take(p.discard,c.id)],'bench');}finish(x,c?1:0);},val(x=>x.p.discard.some(c=>c.k==='P'&&!c.stage)?10:0))],
  [/^put a Basic Pokémon from each player's discard pile onto its owner's Bench$/i,()=>op(function*(x){for(const p of [x.p,x.q]){if(findSlot(p)<0)continue;const [c]=yield* ask(x,askCards('Básico para o banco de '+names[S.ps.indexOf(p)]+':',p.discard.filter(c=>c.k==='P'&&!c.stage),1,{need:1}));if(c)send(x,p,[take(p.discard,c.id)],'bench');}},val(6))],
  [/^(?:then, )?(?:you may )?put any number of (.+?) you discarded in this way onto your Bench$/i,([w])=>{const f=filterOf(w);return f&&op(function*(x){const l=(x.got||[]).filter(c=>c.k==='P'&&f(c)&&x.p.discard.includes(c)),room=freeSlots(x.p),k=yield* ask(x,askCards('Quais vão para o banco?',l,Math.min(room,l.length),{pick:z=>z}));for(const c of k)take(x.p.discard,c.id);send(x,x.p,k,'bench');},{uses:true,...val(12)});}],
  [/^you lose this game$/i,()=>act(x=>win(1-x.i,'Efeito de ataque'),val(-400))],
  [/^if you win, (.+)$/i,([w])=>{const o=clause(cap(w));return o&&{when:usesDid(x=>!!x.won),then:[o]};}],
  [/^attach (.+?) to (this Pokémon)$/i,([w])=>/^that card$/i.test(w)?act(x=>{const c=(x.got||[])[0],p=x.p.discard;if(c&&c.k==='E'&&p.includes(c)){x.b.en.push(take(p,c.id));log(show(c.n)+' foi ligada a '+show(x.b.c.n)+'.');}},{uses:true,...val(18)}):null],
  [/^(?:then, )?(?:switch it|switch that card|you may switch that card) with 1 of your face-down Prize cards$/i,()=>op(function*(x){const c=x.p.d[0],k=x.p.pr.length?yield* ask(x,askOption('Trocar '+show(c?.n||'')+' por um prêmio virado para baixo?',['Trocar','Deixar'],{pick:()=>1})):1;if(c&&!k){const j=Math.floor(rnd()*x.p.pr.length);[x.p.d[0],x.p.pr[j]]=[x.p.pr[j],c];log(names[x.i]+' trocou a carta do topo por um prêmio.');}},val(3))],
  [/^switch 1 of your opponent's face-down Prize cards with the top card of their deck$/i,()=>act(x=>{if(!x.q.pr.length||!x.q.d.length)return;const j=Math.floor(rnd()*x.q.pr.length);[x.q.d[0],x.q.pr[j]]=[x.q.pr[j],x.q.d[0]];log(names[x.i]+' trocou um prêmio de '+names[1-x.i]+' pela carta do topo.');},{can:x=>x.q.pr.length>0&&x.q.d.length>0,...val(1)})],
  [/^put the top card of your opponent's deck on the bottom of their deck without looking at it$/i,()=>act(x=>{const c=x.q.d.shift();if(c)x.q.d.push(c);log('A carta do topo de '+names[1-x.i]+' foi para o fundo.');},{can:x=>x.q.d.length>1,...val(1)})],
  [/^(?:each player )?have each player shuffle all cards attached to their Active Pokémon into their deck$/i,()=>act(x=>{for(const p of S.ps){const b=p.b[0];if(!b||blocked(b,x))continue;const l=pieces(b,()=>true);for(const c of l)detach(b,c);send(x,p,l,'deck');if(l.length)log(show(b.c.n)+' perdeu '+listed(l)+' (para o baralho).');}},val(x=>x.v?.en.length*12-(x.b?.en.length||0)*10))],
  [/^discard every card attached to both Active Pokémon$/i,()=>act(x=>{for(const p of S.ps){const b=p.b[0];if(!b||blocked(b,x))continue;const l=pieces(b,()=>true);for(const c of l){detach(b,c);p.discard.push(c);}if(l.length)log(show(b.c.n)+' perdeu '+listed(l)+'.');}},val(x=>(x.v?.en.length||0)*14-(x.b?.en.length||0)*10))],
  [/^have each player shuffle their hand into their deck and draw (\d+) cards$/i,([n])=>clause('Each player shuffles their hand into their deck and draws '+n+' cards')],
  [/^(?:you may )?have each player shuffle their hand and put it on the bottom of their deck$/i,()=>clause('Each player shuffles their hand and puts it on the bottom of their deck')],
  [/^choose (\d+) of your Benched Pokémon\. Then, discard your other Benched Pokémon$/i,()=>null],
  [/^during your opponent's next turn, whenever (?:they play|your opponent plays) an Item or Supporter card from their hand, prevent all effects of that card done to your opponent's Active Pokémon$/i,()=>null],
  [/^put this Pokémon and all cards attached to it into your hand$/i,()=>null],
  [/^heal all damage from this Pokémon and evolve it from your hand$/i,()=>null],
  [/^remove all effects of attacks on you and each of your Pokémon$/i,()=>act(x=>{S.timed=(S.timed||[]).filter(e=>e.i===x.i||e.b&&sideOf(e.b)!==x.i);for(const u of unitsOf(x.p)){u.b.mark={};u.b.block=0;}},val(6))],
  [/^each player's? discards? their Benched Pokémon until they have (\d+) Benched Pokémon$/i,([n])=>op(function*(x){for(const s of [1-x.i,x.i])while(benched(S.ps[s]).length>n){const u=yield* ask(x,askUnit('Descarte um Pokémon do banco.',benched(S.ps[s]),{who:s,pick:l=>[...l].sort((a,b)=>a.b.en.length-b.b.en.length||a.b.c.h-b.b.c.h)[0]}));leave(contextOf(s,u.b),u,'discard');}},val(x=>benched(x.q).length>n?20:0))],
  [/^your opponent chooses (\d+) Benched Pokémon and shuffles the others, and all cards attached to them, into their deck$/i,([n])=>op(function*(x){const keep=benched(x.q).length>n?yield* units(x,targetOf(n+" of your opponent's Benched Pokémon"),{who:1-x.i,foe:false,title:'Quem fica no banco?',pick:leader(x.q)}):benched(x.q);const b=keep.map(u=>u.b);for(const u of benched(x.q))if(!b.includes(u.b)&&!blocked(u.b,x))leave(x,u,'deck');},{can:x=>benched(x.q).length>n,...val(25)})],
  [/^reveal the top (\d+) cards of your deck and have your opponent choose (\d+) cards you find there$/i,([a,b])=>op(function*(x){begin(x);x.seen=x.p.d.slice(0,a);x.zone='p.d';log(names[x.i]+' revelou: '+listed(x.seen)+'.');x.banned=yield* ask(x,askCards('Escolha '+b+' cartas para descartar.',x.seen,+b,{need:+b,who:1-x.i,pick:best(x.p,+b)}));},{can:x=>x.p.d.length>0,...val(16)})],
  [/^discard the chosen cards and put the other cards into your hand$/i,()=>act(x=>{for(const c of x.seen||[]){if(!take(x.p.d,c.id))continue;(x.banned.includes(c)?x.p.discard:x.p.h).push(c);}log('Para o descarte: '+listed(x.banned||[])+'.');})],
  [/^at the end of this turn, if you have (\d+) or more cards in your hand, shuffle cards from your hand into your deck until you have (\d+) cards in your hand$/i,([a,b])=>act(x=>timedAura(x,{type:'onCheckup',mine:true,ops:[op(function*(y){const l=y.p.h.length>=a?yield* ask(y,askCards('Escolha as cartas que voltam para o baralho.',y.p.h,y.p.h.length-b,{need:y.p.h.length-b,pick:junk(y.p,y.p.h.length-b)})):[];for(const c of l)take(y.p.h,c.id);if(l.length)send(y,y.p,l,'deck');})]},S.round))],
  [/^look at the top (\d+) cards of your deck and put them back in any order or shuffle them into your deck$/i,([n])=>({options:[[op(x=>reorder(x,x.p,+n,true))],[act(x=>shuffle(x.p.d))]],labels:['Pôr '+n+' cartas em ordem','Embaralhar'],...val(5)})],
  [/^look at the top (\d+) cards of your deck, choose (\d+) of them, shuffle the other cards back into your deck$/i,([n])=>op(function*(x){begin(x);const l=x.p.d.slice(0,n),[c]=yield* ask(x,askCards('Qual carta fica no topo?',l,1,{need:1}));if(c)take(x.p.d,c.id);shuffle(x.p.d);x.got=c?[c]:[];if(c)x.p.d.unshift(c);},{can:x=>x.p.d.length>0,...val(9)})],
  [/^(?:then, )?put the card you chose on top of (?:your|their|that) deck$/i,()=>act(x=>{const c=x.got?.[0],p=S.ps.find(p=>p.d.includes(c));if(p)p.d.unshift(take(p.d,c.id));})],
  [/^take the cards you asked for$/i,()=>act(x=>{const l=(x.got||[]).filter(c=>x.p.discard.includes(c));for(const c of l)x.p.h.push(take(x.p.discard,c.id));if(l.length)log(names[x.i]+' pegou: '+listed(l)+'.');},val(12))],
  [/^this card needs another card in your hand$/i,()=>({...act(()=>{}),gate:x=>handOf(x).length>0})],
  [/^choose only Pokémon that were already in play$/i,()=>({...act(x=>{x.oldOnly=true;}),gate:x=>unitsOf(x.p).some(u=>seasoned(x,u.b))})],
  [/^look at the top (\d+) cards of (any player's|your opponent's) deck and choose 1(?: cards you find there| of them)?$/i,([n,w])=>op(function*(x){begin(x);const p=/^any/i.test(w)&&(yield* ask(x,askOption('De qual baralho?',['Meu','Do adversário'],{pick:()=>0})))===0?x.p:x.q,l=p.d.slice(0,n),[c]=yield* ask(x,askCards('Qual carta fica no topo?',l,1,{need:1,pick:p===x.p?best(x.p,1):junk(p,1)}));if(c)take(p.d,c.id);shuffle(p.d);if(c)p.d.unshift(c);x.got=c?[c]:[];},val(7))],
  [/^(?:your opponent|that player) shuffles the other cards back into their deck$/i,()=>({nop:true})],
  [/^after counting your Prize cards, shuffle them into your deck$/i,()=>act(x=>{const l=x.p.pr.splice(0);x.prizes=l.length;x.p.d.push(...l);shuffle(x.p.d);},val(2))],
  [/^put up to (\d+) Prize cards into your hand$/i,([n])=>op(function*(x){const k=yield* ask(x,askOption('Pegar quantos prêmios?',Array.from({length:Math.min(+n,x.p.pr.length)},(_,j)=>String(j+1)),{pick:l=>l.length-1}));x.p.h.push(...x.p.pr.splice(0,(k||0)+1));finish(x,(k||0)+1);},val(10))],
  [/^(?:then, )?for each Prize card you put into your hand in this way, put a card from your hand face down as a Prize card$/i,()=>op(function*(x){const l=yield* ask(x,askCards('Escolha '+x.n+' carta(s) para virar prêmio.',handOf(x),x.n,{need:x.n,pick:junk(x.p,x.n)}));for(const c of l)x.p.pr.push(take(x.p.h,c.id));shuffle(x.p.pr);},{uses:true})],
  [/^turn 1 of your opponent's face-down Prize cards face up and choose a random card from your opponent's hand$/i,()=>act(x=>{const c=anyOf(x.q.h),j=Math.floor(rnd()*x.q.pr.length);x.got=c?[c]:[];x.prizeAt=j;if(x.q.pr[j])log('Prêmio virado: '+show(x.q.pr[j].n)+'.');if(c)log('Carta da mão: '+show(c.n)+'.');},{can:x=>x.q.h.length>0&&x.q.pr.length>0,...val(5)})],
  [/^have your opponent switch those cards$/i,()=>act(x=>{const c=x.got?.[0],q=x.q;if(!c||!q.pr[x.prizeAt])return;const z=q.pr[x.prizeAt];q.pr[x.prizeAt]=take(q.h,c.id);q.h.push(z);log(names[1-x.i]+' trocou '+show(c.n)+' por '+show(z.n)+'.');},val(3))],
  [/^your opponent reveals that card$/i,()=>act(x=>{if(x.got?.length)log(names[1-x.i]+' mostrou: '+listed(x.got)+'.');})],
  [/^discard the revealed card$/i,()=>act(x=>{for(const c of x.got||[])if(x.q.h.includes(c)){x.q.discard.push(take(x.q.h,c.id));log(show(c.n)+' foi para o descarte.');}},{uses:true})],
  [/^put the found (.+?) cards into your hand$/i,([w])=>{const f=filterOf(w);return f&&act(x=>{const l=(x.got||[]).filter(c=>f(c)&&x.p.discard.includes(c));for(const c of l)x.p.h.push(take(x.p.discard,c.id));if(l.length)log(names[x.i]+' pegou: '+listed(l)+'.');},{uses:true,...val(8)});}],
  // adivinhação
  [/^put a Pokémon from your hand face down in front of you(?: and tell your opponent the name of an attack it has)?$/i,(_,all)=>op(function*(x){const [c]=yield* ask(x,askCards('Escolha o Pokémon que o adversário vai adivinhar.',handOf(x).filter(c=>c.k==='P'&&(!/attack/.test(all)||c.att?.length)),1,{need:1}));x.got=c?[c]:[];if(c&&/attack/.test(all))log('O Pokémon escondido tem o ataque '+show(c.att[0].n)+'.');},{can:x=>handOf(x).some(c=>c.k==='P'),pre:true,...val(16)})],
  [/^tell your opponent the name of a Pokémon in your hand and put that Pokémon face down in front of you$/i,()=>op(function*(x){const [c]=yield* ask(x,askCards('Escolha o Pokémon: o adversário vai adivinhar os PV.',handOf(x).filter(c=>c.k==='P'),1,{need:1}));x.got=c?[c]:[];if(c)log('Pokémon escondido: '+show(c.n)+'.');},{can:x=>handOf(x).some(c=>c.k==='P'),...val(16)})],
  [/^your opponent guesses (the type of that Pokémon|that Pokémon's HP|the name of that Pokémon), and then you reveal it$/i,([w])=>op(function*(x){const c=hidden_(x);if(!c)return;const right=/type/.test(w)?c.t:/HP/.test(w)?String(c.h):evoName(c);
    const pool=/type/.test(w)?Object.values(LETTER).filter(t=>t!=='Fada'||c.t==='Fada'):/HP/.test(w)?['50','60','70','80','90','100','110','120','130','140','150','170','190','210','220','230','280','300','320','330','340']:[...allCards()].filter(z=>z.attacks?.some(a=>c.att?.some(o=>a.name===o.n.replace(/^.* · /,'')))||0).map(z=>z.name);
    const l=wrongs(right,pool,/type/.test(w)?99:6),k=yield* ask(x,askOption(/type/.test(w)?'Qual é o tipo do Pokémon escondido?':/HP/.test(w)?'Quantos PV tem '+show(c.n)+'?':'Quem é o Pokémon com o ataque '+show(c.att[0].n)+'?',l,{who:1-x.i,pick:l=>Math.floor(rnd()*l.length)}));
    x.guess=l[k]===right;log('Resposta: '+l[k]+'. Era '+show(c.n)+': '+(x.guess?'acertou':'errou')+'.');},{uses:true})],
  [/^if (?:your opponent|they) guessed (right|wrong), (they|you) draws? (\d+) cards$/i,([g,w,n])=>act(x=>{if(hidden_(x)&&guessed(x)===(g==='right'))draw(w==='you'?x.i:1-x.i,+n);})],
  [/^(?:then, )?return the Pokémon to your hand$/i,()=>({nop:true})],
  // perguntar ao adversário
  [/^choose (an?|\d+) (.*?)cards? from your discard pile$/i,([n,w])=>{const f=w.trim()?filterOf(w.trim()):()=>true;return f&&op(function*(x){x.got=yield* choose(x,x.p.discard,[{f,min:count(n),max:count(n)}],{title:'Escolha',of:'do descarte'});},{pre:true,can:x=>x.p.discard.some(c=>c!==x.c&&f(c)),...val(14)});}],
  [/^(?:then, )?ask your opponent if you may put (?:it|them) into your hand$/i,()=>op(function*(x){x.yes=x.got?.length?(yield* ask(x,askOption('Deixar '+names[x.i]+' pegar do descarte: '+listed(x.got)+'?',['Sim','Não'],{who:1-x.i,pick:()=>Number(rnd()<.5)})))===0:false;log(names[1-x.i]+' respondeu: '+(x.yes?'sim':'não')+'.');},{pre:true,uses:true})],
  [/^put (?:that card|those cards) into your hand$/i,()=>act(x=>{for(const c of x.got||[])if(x.p.discard.includes(c))x.p.h.push(take(x.p.discard,c.id));},{uses:true})]
);
const evens=w=>{const l=w.match(/\d+/g).map(Number);return d=>l.includes(d);};
statics.push(
  [/^prevent all damage done to (.+?) by attacks(?: from (.+?))? if that damage is exactly (.+)$/i,([w,by,l])=>{const t=who(w),f=byOf(by);return t&&f&&[{type:'prevent',test:t,by:by?f:null,amt:evens(l)}];}],
  [/^if all of your Pokémon(?: in play)? are \{(\w)\} (?:type|Pokémon), you can have up to (\d) Pokémon on your Bench, and you can't put non-\{\w\} Pokémon into play$/i,([k,n])=>{const f=x=>unitsOf(x.p).every(u=>typesOf(u.b).includes(LETTER[k]));return [{type:'room',side:'own',n:+n,cond:f},{type:'noPlay',side:'self',f:c=>c.k==='P'&&c.t!==LETTER[k],cond:f}];}],
  [/^damage from (?:attacks used by )?(.+?) isn't affected by Weakness(?: or|,) Resistance$/i,([w])=>{const t=who(w);return t&&[{type:'bare',test:t,weak:true,resist:true}];}],
  [/^damage from attacks used by (.+?) isn't affected by your opponent's Active Pokémon's Resistance$/i,([w])=>{const t=who(w);return t&&[{type:'bare',test:t,resist:true}];}],
  [/^don't apply \{(\w)\} Weakness when Pokémon «both» take damage from attacks$/i,([k])=>[{type:'bare',test:()=>true,weak:LETTER[k]}]],
  [/^each of (.+?)'s Resistance is now -(\d+)$/i,([w,n])=>{const t=who(w);return t&&[{type:'resistAs',test:t,n:+n}];}],
  [/^(.+?), apply Weakness for each Pokémon «both» as ×(\d) instead$/i,([w,n])=>{const f=conditionOf(w.replace(/^if /i,''));return f&&[{type:'weakTimes',test:()=>true,n:+n,cond:f}];}],
  [/^apply Weakness for each Pokémon «both» as ×(\d) instead$/i,([n])=>[{type:'weakTimes',test:()=>true,n:+n}]],
  [/^when applying Weakness to damage from the attacks of (.+?) done to your opponent's Active Pokémon, apply it as ×(\d)$/i,([w,n])=>{const t=who(w);return t&&[{type:'weakTimes',test:()=>true,by:t,n:+n}];}],
  [/^the maximum HP of each of (.+?) is (\d+)$/i,([w,n])=>{const t=who(w);return t&&[{type:'hp',test:t,n:(x,u)=>n-u.b.c.h}];}],
  [/^(.+?) can (attack|retreat) even if it's Asleep or Paralyzed$/i,([w,k])=>{const t=who(w);return t&&[{type:k==='attack'?'awakeAttack':'awakeRetreat',test:t}];}],
  [/^(.+?), and it can retreat even if it's Asleep or Paralyzed$/i,([w])=>{const l=staticOf(w);return l&&[...l,{type:'awakeRetreat',test:who('this Pokémon')}];}],
  [/^the Special Condition (\w+) is not removed when (your opponent's Pokémon) evolve or devolve$/i,([k,w])=>{const t=who(w);return t&&STATUS[k.toLowerCase()]&&[{type:'keep',test:t,kind:STATUS[k.toLowerCase()]}];}],
  [/^Special Conditions are not removed when Pokémon «both» evolve or devolve$/i,()=>Object.values(STATUS).map(kind=>({type:'keep',test:()=>true,kind}))],
  [/^this Pokémon is the same type as any basic Energy attached to it$/i,()=>[{type:'types',test:who('this Pokémon'),n:x=>x.b.en.some(basicEnergy)?[...new Set(x.b.en.filter(basicEnergy).map(e=>e.t))]:[x.b.c.t]}]],
  [/^as long as this Pokémon has (.+?) attached(?: to it)?, it is an? ((?:\{\w\}(?:, (?:and )?| and )?)+) Pokémon$/i,([w,l])=>[{type:'types',test:who('this Pokémon'),n:[...l.matchAll(/\{(\w)\}/g)].map(m=>LETTER[m[1]]),cond:x=>x.b.en.some(e=>evoName(e)===w)}]],
  [/^if this Pokémon is (\w+) and is Knocked Out by damage from an attack from your opponent's Pokémon, your opponent can't take any Prize cards for it$/i,([k])=>STATUS[k.toLowerCase()]&&[{type:'prize',test:who('this Pokémon'),by:byOf("your opponent's Pokémon"),n:-99,cond:x=>conditionsOf(x.b).includes(STATUS[k.toLowerCase()])}]],
  [/^your opponent puts any Prize cards they would take in the Lost Zone instead of into their hand$/i,()=>[{type:'prizeTo',side:'foe',to:'lost'}]],
  [/^if this Pokémon is Knocked Out by damage from an attack from your opponent's Pokémon, that player discards any Prize cards they would take for that Knock Out instead of putting those cards into their hand$/i,()=>[{type:'prizeTo',side:'foe',own:true,to:'discard'}]],
  [/^(\{\*\} Pokémon «both»|.+?) can't attack and have no Abilities$/i,([w])=>{const a=staticOf(w+" can't attack"),b=staticOf(w+' have no Abilities');return a&&b&&[...a,...b];}],
  [/^whenever a Pokémon is Knocked Out, put that Pokémon in the Lost Zone instead of the discard pile$/i,()=>[{type:'koLost',test:()=>true}]],
  [/^if your opponent's Pokémon is Knocked Out by damage from this Pokémon's attacks, put that Pokémon and all cards attached to it in the Lost Zone instead of the discard pile$/i,()=>[{type:'koLost',all:true,by:who('this Pokémon'),test:(u,x)=>u.i!==x.i}]],
  [/^if this Pokémon discards Energy for its Retreat Cost, put that Energy into your hand instead of the discard pile$/i,()=>[{type:'refund',test:who('this Pokémon')}]],
  [/^whenever any player's Active Pokémon retreats, put any basic Energy that would be discarded into their hand instead of the discard pile$/i,()=>[{type:'refund',test:()=>true,basic:true}]],
  [/^prevent all effects of any Stadium done to (.+)$/i,([w])=>{const t=who(w);return t&&[{type:'shade',test:t}];}],
  [/^whenever a player flips a coin for the Special Condition Burned between turns, that Special Condition isn't removed even if the result is heads$/i,()=>[{type:'ember',test:()=>true}]],
  [/^whenever your opponent flips a coin for their Burned Pokémon during Pokémon Checkup, it doesn't recover from that Special Condition even if the result is heads$/i,()=>[{type:'ember',test:(u,x)=>u.i!==x.i}]],
  [/^every Asleep Pokémon needs 2 heads to wake up$/i,()=>[{type:'deep',test:()=>true}]],
  [/^prevent all damage done to (.+?) by attacks from (TAG TEAM Pokémon|Ultra Beasts)$/i,([w,by])=>{const t=who(w),f=filterOf(by);return t&&f&&[{type:'prevent',test:t,by:(u,x)=>u.i!==x.i&&f(u.b.c,u.b)}];}],
  [/^your turn does not end when you (?:use|play) (.+)$/i,([w])=>[{type:'goOn',f:c=>[w,curly(w)].includes(evoName(c))}]],
  [/^each Supporter card in your opponent's hand has the effect "Draw 3 cards\.?"$/i,()=>[{type:'supporterAs'}]],
  [/^this Pokémon tosses against damage$/i,()=>[{type:'prevent',coin:true,test:who('this Pokémon')}]],
  [/^prevent all damage done to this Pokémon(?: by attacks)?$/i,()=>[{type:'prevent',test:who('this Pokémon')}]]
);
const readTrigger=rest=>readSeq(rest);
triggers.push(
  [/^whenever any player plays a Pokémon VMAX from their hand to evolve a Pokémon V during their turn, heal (\d+) damage from that Pokémon$/i,([n])=>[{type:'onEvolve',ops:[act(x=>{const b=x.last?.[0]?.b;if(b&&/ VMAX$/.test(evoName(b.c))&&b.evoHand)heal(b,+n);})]}]],
  [/^whenever you play a Pokémon from your hand to evolve (?:the Pokémon V this card is attached to|this Pokémon), heal (\d+) damage from that Pokémon$/i,([n])=>[{type:'onEvolve',self:true,ops:[act(x=>{const b=x.last?.[0]?.b;if(b?.evoHand&&/ V$/.test(evoName(b.stack.at(-2))))heal(b,+n);})]}]],
  [/^whenever a player's Active Pokémon moves to the Bench during their turn, put (\d+) damage counters on that Pokémon$/i,([n])=>[{type:'onBack',ops:[act(x=>{const u=x.last?.[0];if(u&&sideOf(u.b)>=0)counters({...x,i:1-u.i},unitOf(u.b),+n);})]}]],
  [/^whenever your opponent's Active Pokémon retreats, their new Active Pokémon is Poisoned$/i,()=>[{type:'onBack',foe:true,fled:true,ops:[act(x=>afflict(x,x.q.b[0],'Envenenado'))]}]],
  [/^if this Pokémon has full HP and is Knocked Out by damage from an attack from your opponent's Pokémon, put (\d+) damage counters on the Attacking Pokémon$/i,([n])=>[{type:'onKO',test:who('this Pokémon'),by:byOf("your opponent's Pokémon"),ops:[act(x=>{const b=x.last?.[0]?.b;if(b&&b.hurtRound===S.round&&b.dmg<=b.hurtBy)counters(x,unitOf(x.attacker),+n);})]}]],
  [/^at the end of your opponent's turn, if (.+?), flip a coin\. If tails, (.+)$/i,([w,rest])=>{const f=conditionOf(w),run=readSeq(rest);return f&&run&&[{type:'onCheckup',ops:[{when:x=>S.t!==x.i&&f(x),then:[{flip:()=>1},{when:x=>!x.heads,then:run}]}]}];}],
  [/^if this card is attached to 1 of your Pokémon, discard it at the end of your opponent's turn$/i,()=>[{type:'onCheckup',ops:[act(x=>{if(S.t===x.i||!x.card||sideOf(x.b)<0||x.b.toolTurn===undefined)return;detach(x.b,x.card);x.p.discard.push(x.card);log(show(x.card.n)+' foi descartada.');})]}]],
  [/^at the end of each turn, if (?:this Pokémon) is affected by any Special Conditions, it recovers from all of them, and discard this card$/i,()=>[{type:'onCheckup',ops:[act(x=>{if(!conditionsOf(x.b).length)return;cure(x.b);if(x.card){detach(x.b,x.card);x.p.discard.push(x.card);log(show(x.card.n)+' curou as condições e foi descartada.');}})]}]]
);
// ---- Regras das cartas antigas ----
const typesNamed=s=>[...s.matchAll(/\{(\w)\}/g)].map(m=>LETTER[m[1]]);
const howMany=(k,n,w)=>/more/.test(w)?k>=n:/less|fewer/.test(w)?k<=n:k===+n;
// Usa o efeito de um Apoiador como se tivesse sido jogado agora.
function* asSupporter(x,pile){
  const c=(yield* ask(x,askCards('Escolha o Apoiador para usar o efeito',pile.filter(c=>c.sup&&trainerSim[c.n]?.run),1,{who:x.i,need:1})))?.[0];if(!c)return;
  const y=contextOf(x.i,x.p.b[0],{src:'trainer',loose:true,c,used:false,use(){this.used=true;}}),sim=trainerSim[c.n];
  if(sim.can&&!sim.can(y)){log(show(c.n)+' não teria efeito agora.');return;}
  log(names[x.i]+' usou o efeito de '+show(c.n)+'.');yield* sim.run(y);begin(y);yield* fillActive(y);
}
moreFilters.push(
  [/^(.+?) that (?:has|have) δ on (?:its|their) cards?$/i,([w])=>{const f=filterOf(w);return f&&((c,b)=>f(c,b)&&/ δ$/.test(evoName(c)));}],
  [/^Supporter card that has "(.+?)" in its name$/i,([w])=>c=>!!c.sup&&evoName(c).includes(w)]
);
moreConditions.push(
  [/^this Pokémon is the only Pokémon you have$/i,()=>x=>unitsOf(x.p).length===1],
  [/^exactly (\d+) of them (?:is|are) (heads|tails)$/i,([n,w])=>x=>(w==='heads'?x.heads:x.flips-x.heads)===+n],
  [/^(\d+)( or more)? of them (?:is|are) tails$/i,([n,m])=>x=>m?x.flips-x.heads>=n:x.flips-x.heads===+n],
  [/^this Pokémon has (\d+) or more (?:different types of (?:basic )?Energy|basic Energy cards of different types) attached(?: to it)?$/i,([n])=>x=>kindsIn(x.b.en.filter(basicEnergy).map(e=>e.t))>=n],
  [/^the discarded card is an? (.+?)(?: card)?$/i,([w])=>conditionOf('that card is a '+w)],
  [/^(?:your opponent's Active Pokémon|that Pokémon) isn't Knocked Out by this attack$/i,()=>late(x=>!!x.target&&left(x.target)>0)],
  [/^there (?:is|are) (\d+) or (more|fewer|less) (.+? Pokémon|Pokémon.*?|[A-Z][\w' ]*?)(?: «both»)$/i,([n,w,k])=>{const f=filterOf(k);return f&&(x=>howMany(inPlay().filter(u=>f(u.b.c,u.b)).length,n,w));}],
  [/^the number of (Pokémon.*?) «both» that has (.+?) in its name is (\d+) or (less|more)$/i,([,w,n,k])=>x=>howMany(inPlay().filter(u=>evoName(u.b.c).includes(w)).length,n,k)]
);
clauses.push(
  [/^at the end of your opponent's next turn, (?:your opponent's Active Pokémon|that Pokémon) is now (\w+)$/i,([k])=>STATUS[k.toLowerCase()]&&act(x=>{if(!blocked(x.v,x))mark(x.v).nap=[STATUS[k.toLowerCase()],S.round+1];},val(25))],
  [/^this attack does damage equal to half your opponent's Active Pokémon's remaining HP$/i,()=>dealt(1,'',x=>x.v?Math.ceil(left(x.v)/20)*10:0)],
  [/^devolve (your opponent's Active Pokémon|1 of your evolved Pokémon) by (?:putting|shuffling) the highest Stage Evolution card on it (into .+)$/i,([w,to])=>{const t=targetOf(w);return t&&op(function*(x){for(const u of yield* units(x,t,{f:u=>u.b.stack.length>1}))devolve(x,u,/shuff|deck/i.test(to)?'deck':'hand');},{can:x=>targets(t,x).some(u=>u.b.stack.length>1),...val(18)});}],
  [/^put damage counters on your opponent's Active Pokémon until its remaining HP is half$/i,()=>null],
  [/^flip a coin for each of your opponent's Pokémon, damaging it (\d+) on heads$/i,([n])=>act(x=>{for(const u of unitsOf(x.q)){const up=flip(x);log(show(u.b.c.n)+': '+(up?'cara':'coroa')+'.');if(up)hit(x,u,+n);}},val(x=>unitsOf(x.q).length*n/2))],
  [/^choose a Supporter card from (your|your opponent's) discard pile and use its effect as the effect of this attack$/i,([w])=>op(function*(x){yield* asSupporter(x,(/opp/i.test(w)?x.q:x.p).discard);},{can:x=>(/opp/i.test(w)?x.q:x.p).discard.some(c=>c.sup),...val(20)})],
  [/^choose a Supporter card you find there and use its effect as the effect of this attack$/i,()=>op(function*(x){yield* asSupporter(x,x.seen?.length?x.seen:x.q.h);},val(20))],
  [/^heal damage from this Pokémon equal to half the damage you did to your opponent's Active Pokémon$/i,()=>act(x=>heal(x.b,Math.ceil((x.d||0)/20)*10),val(x=>Math.min(20,x.b.dmg/4)))],
  [/^return only the Basic card of 1 of your Pokémon to your hand$/i,()=>op(function*(x){
    const u=(yield* units(x,targetOf('1 of your Pokémon'),{title:'Qual Pokémon volta para a mão? O resto vai para o descarte',pick:l=>[...l].sort((a,b)=>left(a.b)/hpOf(a.b)-left(b.b)/hpOf(b.b))[0]}))[0];if(!u)return;
    const basic=u.b.stack[0];leave(x,u,'discard');const c=take(x.p.discard,basic.id);if(c){x.p.h.push(c);log(show(c.n)+' voltou para a mão.');}yield* fillActive(x);
  },{can:x=>unitsOf(x.p).length>1,want:x=>unitsOf(x.p).some(u=>left(u.b)<=hpOf(u.b)/3)})],
  [/^(?:you may )?have all basic Energy attached to your Pokémon be \{(\w)\} Energy until the end of your turn$/i,([k])=>act(x=>{const i=x.i;timedAura(x,{type:'paint',test:u=>u.i===i,t:LETTER[k],basic:true},S.round);log('As Energias básicas de '+names[i]+' valem como '+LETTER[k]+' neste turno.');},{want:x=>unitsOf(x.p).some(u=>attacks(x.p,u.b).some(a=>!payable(u.b,a)))})],
  [/^you may change the type of this Pokémon to the type of any other Pokémon in play other than Colorless$/i,()=>op(function*(x){
    const l=[...new Set(inPlay().filter(u=>u.b!==x.b).flatMap(u=>typesOf(u.b)))].filter(t=>t!=='Incolor'&&!typesOf(x.b).includes(t));if(!l.length)return;
    const weak=x.v?weakOf(x.v):[],k=yield* ask(x,askOption('Qual tipo este Pokémon passa a ter?',l,{who:x.i,pick:()=>Math.max(0,l.findIndex(t=>weak.includes(t)))}));const b=x.b;S.timed=(S.timed||[]).filter(e=>!(e.shift&&e.b===b));timedAura(x,{type:'types',shift:true,test:u=>u.b===b,n:[l[k]]},Infinity,b);log(show(b.c.n)+' agora é do tipo '+l[k]+'.');
  },{can:x=>inPlay().some(u=>u.b!==x.b&&typesOf(u.b).some(t=>t!=='Incolor'&&!typesOf(x.b).includes(t))),want:x=>!!x.v&&weakOf(x.v).some(t=>!typesOf(x.b).includes(t)&&inPlay().some(u=>u.b!==x.b&&typesOf(u.b).includes(t)))})],
  [/^each player plays with their Prize cards face up$/i,()=>null],
  [/^each player plays with their Prize cards face up for the rest of the game$/i,()=>act(x=>{for(const p of S.ps)log('Prêmios de '+names[S.ps.indexOf(p)]+' virados para cima: '+listed(p.pr)+'.');})],
  [/^shuffle your opponent's deck$/i,()=>act(x=>{shuffle(x.q.d);log('O baralho de '+names[1-x.i]+' foi embaralhado.');})],
  [/^if heads, draw the bottom (\d+) cards of your deck$/i,([n])=>({when:conditionOf('heads'),then:[act(x=>{const l=x.p.d.splice(Math.max(0,x.p.d.length-n));x.p.h.push(...l);log(names[x.i]+' comprou '+l.length+' cartas do fundo do baralho.');})]})],
  [/^if tails, draw the top (\d+) cards of your deck$/i,([n])=>({when:conditionOf('tails'),then:[act(x=>draws(x,+n))]})],
  [/^attach up to 1 (.+?) card from your discard pile to this Pokémon for each Prize card your opponent has taken$/i,([w])=>{const f=filterOf(w);return f&&op(function*(x){const n=6-x.q.pr.length;if(n>0)yield* attachTo(x,x.p.discard,groupsOf('up to '+n+' '+w+' cards'),targetOf('this Pokémon'),{});},{can:x=>x.q.pr.length<6&&x.p.discard.some(c=>f(c)),...val(30)});}]
);
statics.push(
  [/^each Active Pokémon's Retreat Cost «both» is ((?:\{C\})+) more$/i,([w],s)=>[{type:'retreat',once:s,test:u=>u.j===0,n:w.length/3}]],
  [/^when this Pokémon is healed, double the amount healed$/i,()=>[{type:'healTwice',test:who('this Pokémon')}]],
  [/^each of your (.+? Pokémon)(?: in play)? is now an? \{(\w)\} Pokémon in addition to its existing types$/i,([w,k])=>{const f=filterOf(w);return f&&[{type:'types',test:(u,x)=>u.i===x.i&&f(u.b.c,u.b),n:x=>[...new Set([x.b.c.t,LETTER[k]])]}];}]
);
const cameUp=/^(?:when you play this Pokémon from your hand to evolve (your Active Pokémon|1 of your Pokémon)(?: during your turn)?, )(you may )?(.+)$/i;
triggers.push(
  [cameUp,([w,may,rest])=>{const run=readSeq(rest);return run&&[{type:'onEvolve',self:true,...(/Active/.test(w)&&{cond:x=>x.b===x.p.b[0]}),ops:may?[{may:true,then:run,label:'usar o efeito ao evoluir'}]:run}];}],
  [/^whenever your opponent plays an? (Supporter|Item|Trainer|Stadium)(?: card)? from their hand, (.+)$/i,([k,rest])=>{const run=readSeq(rest);return run&&[{type:'onCard',once:rest,f:c=>k==='Supporter'?!!c.sup:k==='Item'?isItem(c):k==='Stadium'?stadiums.includes(c.n):true,ops:run}];}],
  [/^during your opponent's turn, whenever 1 of your opponent's Benched Pokémon becomes their Active Pokémon, this Pokémon does (\d+) damage to it$/i,([n])=>[{type:'onBack',foe:true,ops:[act(x=>{const v=x.q.b[0];if(v){v.dmg+=+n;log(show(v.c.n)+' levou '+n+' de dano ao virar o Ativo.');}})]}]],
  [/^whenever your opponent's Active Pokémon retreats, your opponent flips a coin\. If tails, this power does (\d+) damage to that Pokémon$/i,([n])=>[{type:'onBack',foe:true,fled:true,ops:[act(x=>{const u=x.last?.[0],up=flip({...x,i:1-x.i});log('Moeda: '+(up?'cara':'coroa')+'.');if(!up&&u&&sideOf(u.b)>=0){u.b.dmg+=+n;log(show(u.b.c.n)+' levou '+n+' de dano ao recuar.');}})]}]]
);
moreAmounts.push([/^(.+?), up to (\d+)$/i,([w,n])=>{const f=amountOf(w);return f&&Object.assign(x=>Math.min(f(x),+n),{uses:f.uses});}]);
moreConditions.push(
  [/^your opponent's Active Pokémon isn't Colorless$/i,()=>x=>!!x.v&&!typesOf(x.v).includes('Incolor')],
  [/^your opponent's Active Pokémon has Resistance$/i,()=>x=>!!x.v?.c.resist]
);
clauses.push(
  [/^Lass$/,()=>act(x=>{for(const p of [x.p,x.q]){const l=p.h.filter(c=>c.k==='T'&&c!==x.c),i=S.ps.indexOf(p);log('Mão de '+names[i]+': '+(listed(p.h.filter(c=>c!==x.c))||'vazia')+'.');for(const c of l)p.d.push(take(p.h,c.id));shuffle(p.d);log(names[i]+' embaralhou '+l.length+' Treinador(es) no baralho.');}},{want:x=>x.q.h.length>=4})],
  [/^this attack does (\d+) damage to 1 of your opponent's Pokémon for each Energy attached to this Pokémon, all different$/i,([n])=>op(function*(x){const k=Math.min(energyCount(x.b),unitsOf(x.q).length);if(k)for(const u of yield* units(x,targetOf('up to '+k+" of your opponent's Pokémon"),{title:'Quais Pokémon levam '+n+' de dano?'}))hit(x,u,+n);},val(x=>n*Math.min(energyCount(x.b),unitsOf(x.q).length)))],
  [/^flip a coin for each of your opponent's Benched Pokémon, damaging it (\d+) on heads$/i,([n])=>act(x=>{x.heads=0;x.flips=0;for(const u of benched(x.q)){const up=flip(x);x.flips++;if(up)x.heads++;log(show(u.b.c.n)+': '+(up?'cara':'coroa')+'.');if(up)hit(x,u,+n);}},val(x=>benched(x.q).length*n/2))],
  [/^this attack does (\d+) damage to each Benched Pokémon of the same type as your opponent's Active Pokémon$/i,([n])=>act(x=>{const t=typesOf(x.v);for(const u of inPlay().filter(u=>u.j>0&&typesOf(u.b).some(k=>t.includes(k))))hit(x,u,+n);},val(x=>10))],
  [/^Rival (\d+)\/(\d+)$/,([n,k])=>op(function*(x){const l=x.p.d.slice(0,+n);if(!l.length)return;log(names[x.i]+' revelou '+listed(l)+'.');const got=yield* ask(x,askCards('Escolha '+k+' cartas para '+names[x.i]+' ficar',l,+k,{who:1-x.i,need:+k,pick:junk(x.p,+k)}));for(const c of got)x.p.h.push(take(x.p.d,c.id));shuffle(x.p.d);log(names[x.i]+' ficou com '+listed(got)+'.');})],
  [/^this Pokémon can't use this attack again until it leaves the Active Spot$/i,()=>act(x=>{mark(x.b).ban=[x.at.n,Infinity];},{mild:true})]
);
statics.push(
  [/^during your opponent's next turn, this Pokémon takes half damage from attacks$/i,()=>null],
  [/^this Pokémon takes half damage from attacks$/i,()=>[{type:'half',test:who('this Pokémon')}]]
);
triggers.push(
  [/^if the Pokémon this card is attached to attacks, discard this card at the end of the turn$/i,()=>[{type:'onCheckup',mine:true,ops:[act(x=>{if(x.card&&sideOf(x.b)>=0&&x.b.used?.[1]===x.p.turn){detach(x.b,x.card);x.p.discard.push(x.card);log(show(x.card.n)+' foi descartada.');}})]}]]
);
moreAmounts.push(
  [/^(.+?) minus (your .+)$/i,([a,b])=>{const f=amountOf(a),g=amountOf(b);return f&&g&&(x=>Math.max(0,f(x)-g(x)));}],
  [/^Trainer card in play on your opponent's side$/i,()=>x=>unitsOf(x.q).filter(u=>u.b.tool).length+(S.stadium&&S.stadiumBy===1-x.i?1:0)]
);
moreConditions.push(
  [/^any basic Energy attached to this Pokémon is the same type as any Energy attached to your opponent's Active Pokémon$/i,()=>x=>!!x.v&&x.b.en.some(e=>basicEnergy(e)&&energyCount(x.v,e.t)>0)],
  [/^your opponent has more Energy in play than you$/i,()=>x=>sum(unitsOf(x.q),u=>energyCount(u.b))>sum(unitsOf(x.p),u=>energyCount(u.b))],
  [/^you have more than 1 (.+?)$/i,([w])=>{const n=w.replace(/[{}[\]]/g,'');return x=>unitsOf(x.p).filter(u=>evoName(u.b.c).replace(/[{}[\]]/g,'')===n).length>1;}]
);
const TIPO=w=>LETTER[TYPE_CODE[w]]||LETTER[w.match(/\{(\w)\}/)?.[1]];
const eitherOne=()=>({test:()=>true,k:1});
function* moveOne(x,from,to){
  const u=yield* ask(x,askUnit('Tirar 1 contador de dano de qual Pokémon?',from,{who:x.i,pick:l=>l.find(u=>u.i===x.i)||l[0]}));if(!u)return;
  const l=to(u);if(!l.length)return;const v=yield* ask(x,askUnit('Colocar esse contador em qual Pokémon?',l,{who:x.i,pick:l=>[...l].sort((a,b)=>(a.i===x.i)-(b.i===x.i)||left(a.b)-left(b.b))[0]}));if(!v)return;
  u.b.dmg-=10;v.b.dmg+=10;log('1 contador de dano foi de '+show(u.b.c.n)+' para '+show(v.b.c.n)+'.');
}
const dropEn=(x,b,l)=>{for(const c of l){detach(b,c);S.ps[sideOf(b)].discard.push(c);}if(l.length)log(show(b.c.n)+' perdeu '+listed(l)+'.');};
clauses.push(
  [/^this Pokémon's type is (\w+|\{\w\}) until the end of your turn$/i,([w])=>TIPO(w)&&act(x=>{const b=x.b;timedAura(x,{type:'types',test:u=>u.b===b,n:[TIPO(w)]},S.round,b);log(show(b.c.n)+' é do tipo '+TIPO(w)+' neste turno.');},{want:x=>!!x.v&&weakOf(x.v).includes(TIPO(w))&&!typesOf(x.b).includes(TIPO(w))})],
  [/^choose 1 of your opponent's Active Pokémon's attacks that this Pokémon can pay for and use it as this attack$/i,()=>{const c=copier("your opponent's Active Pokémon");return c&&{...c,copy:x=>c.copy(x).filter(({a})=>payable(x.b,a))};}],
  [/^Sketch$/,()=>({pre:true,copy:x=>{const last=(x.q.usedLast?.[x.q.turn]||[]).filter(z=>z.b===x.v&&x.b.born<x.p.turn).at(-1),a=last&&x.v.c.att.map(unfx).find(a=>a.n===last.n&&!a.fx&&!(a.sim?.ops||[]).some(o=>o.copy));return a?[{u:unitOf(x.v),a}]:[];}})],
  [/^(?:during your opponent's next turn, )?that Pokémon can use only that attack$/i,()=>act(x=>{const u=x.last?.[0];if(u&&x.chosen)mark(u.b).only=[x.chosen,S.round+1];},val(12))],
  [/^discard the top card of your opponent's deck for each Energy card you discarded in this way$/i,()=>{const f=amountOf('Energy card you discarded in this way');return f&&op(function*(x){const n=f(x);if(n)mill(x,1-x.i,n);},val(5));}],
  [/^search your deck for an? (\{\w\}) Energy card for each (.+?) in play «both» and attach them to this Pokémon$/i,([e,w])=>op(function*(x){const n=inPlay().filter(u=>evoName(u.b.c)===w).length;yield* attachTo(x,x.p.d,groupsOf('up to '+n+' '+e+' Energy cards'),targetOf('this Pokémon'),{hidden:true});},{can:x=>x.p.d.length>0,...val(30)})],
  [/^this attack does (\d+) damage to each of your opponent's Benched Pokémon that is the same type as your opponent's Active Pokémon$/i,([n])=>act(x=>{const t=typesOf(x.v);for(const u of benched(x.q).filter(u=>typesOf(u.b).some(k=>t.includes(k))))hit(x,u,+n);},val(15))],
  [/^this attack is never used again$/i,()=>act(x=>{(x.b.never||=[]).push(x.at.n);},{mild:true})],
  [/^devolve any Pokémon into its player's hand$/i,()=>op(function*(x){const l=inPlay().filter(u=>u.b.stack.length>1);if(!l.length)return;const u=yield* ask(x,askUnit('Qual Pokémon volta um estágio?',l,{who:x.i,pick:l=>l.find(u=>u.i!==x.i)||l[0]}));if(u)devolve(x,u,'hand');},{can:x=>inPlay().some(u=>u.b.stack.length>1),...val(x=>unitsOf(x.q).some(u=>u.b.stack.length>1)?25:0)})],
  [/^Time Hollow$/,()=>op(function*(x){const n=energyCount(x.b),ok=u=>u.b.stack.length>1;if(!n||!unitsOf(x.q).some(ok))return;for(const u of yield* units(x,targetOf('up to '+n+" of your opponent's Pokémon"),{title:'Quais Pokémon voltam um estágio?',f:ok}))devolve(x,u,'hand');},val(x=>unitsOf(x.q).some(u=>u.b.stack.length>1)?25:0))],
  [/^Colorful Spores (\d+)$/,([k])=>op(function*(x){begin(x);const used=new Set();for(const u of yield* units(x,targetOf('up to '+k+' of your Pokémon'),{title:'Quais Pokémon recebem Energia?'})){
    const l=x.p.d.filter(c=>basicEnergy(c)&&!used.has(c.t));if(!l.length)break;const [c]=yield* ask(x,askCards('Escolha a Energia de '+show(u.b.c.n),l,1,{who:x.i,pick:best(x.p,1)}));if(!c)continue;used.add(c.t);u.b.en.push(take(x.p.d,c.id));log(show(u.b.c.n)+' recebeu '+show(c.n)+'.');}shuffle(x.p.d);},val(40))],
  [/^Psychic Cut (\d+)$/,([n])=>({seq:[op(function*(x){const up=x.p.faceUp||0,m=x.p.pr.length-up;x.cut=0;if(m<1)return;x.cut=yield* ask(x,askOption('Virar quantos Prêmios para cima?',Array.from({length:m+1},(_,k)=>k+' (+'+k*n+' de dano)'),{who:x.i,pick:()=>m}));if(x.cut){x.p.faceUp=up+x.cut;log(names[x.i]+' virou '+x.cut+' Prêmio(s): '+listed(x.p.pr.slice(up,up+x.cut))+'.');}},{pre:true}),dealt(+n,'more',x=>x.cut??Math.max(0,x.p.pr.length-(x.p.faceUp||0)))]})],
  [/^Hurl (\{\w\})$/,([e])=>op(function*(x){const n=energyCount(x.b,LETTER[e[1]]),l=x.q.h.filter(c=>c.k==='P');log('Mão de '+names[1-x.i]+': '+(listed(x.q.h)||'vazia')+'.');if(!n||!l.length)return;const got=yield* ask(x,askCards('Quais Pokémon vão para a Zona Perdida?',l,Math.min(n,l.length),{who:x.i,need:0,pick:l=>l.slice(0,n)}));send(x,x.q,got.map(c=>take(x.q.h,c.id)),'lost');if(got.length)log(listed(got)+' foi para a Zona Perdida.');},val(25))],
  [/^Crushing Lava$/,()=>op(function*(x){const l=x.b.en.filter(c=>basicEnergy(c)&&['Fogo','Luta'].includes(c.t));if(!l.length)return;const [c]=yield* ask(x,askCards('Descartar Fogo (Queima) ou Luta (+20)?',l,1,{who:x.i,need:0,pick:l=>[l.find(c=>c.t==='Luta')||l[0]]}));if(!c)return;dropEn(x,x.b,[c]);if(c.t==='Fogo')afflict(x,x.v,'Queimado');else x.d+=20;},val(15))],
  [/^Electric Blast (\{\w\})$/,([e])=>op(function*(x){const l=x.b.en.filter(c=>c.t===LETTER[e[1]]);if(!l.length||!benched(x.q).length)return;const k=yield* ask(x,askOption('Descartar '+l.length+' Energia(s) para espalhar os contadores no Banco?',['Sim','Não'],{who:x.i,pick:()=>1}));if(k)return;dropEn(x,x.b,l);for(let n=0;n<l.length&&benched(x.q).length;n++){const u=yield* ask(x,askUnit('Contador '+(n+1)+' de '+l.length+': em qual Pokémon?',benched(x.q),{who:x.i,pick:prey(10)}));if(u)counters(x,u,1);}},val(8))],
  [/^Bounce Off$/,()=>op(function*(x){const a=energyCount(x.b),b=energyCount(x.v);if(a===b)return;const s=a<b?x.i:1-x.i;yield* replaceActive(x,s,s);},val(4))],
  [/^trade an Energy between 2 of your opponent's Pokémon$/i,()=>op(function*(x){const l=unitsOf(x.q).filter(u=>u.b.en.length);if(l.length<2)return;const two=[],cs=[];for(const w of ['primeiro','segundo']){const u=yield* ask(x,askUnit('Escolha o '+w+' Pokémon',l.filter(u=>!two.includes(u)),{who:x.i,pick:l=>l[0]}));if(!u)return;two.push(u);const [c]=yield* ask(x,askCards('Qual Energia de '+show(u.b.c.n)+'?',u.b.en,1,{who:x.i,need:1,pick:l=>[l[0]]}));cs.push(c);}detach(two[0].b,cs[0]);detach(two[1].b,cs[1]);two[0].b.en.push(cs[1]);two[1].b.en.push(cs[0]);log(show(two[0].b.c.n)+' e '+show(two[1].b.c.n)+' trocaram Energias.');},{can:x=>unitsOf(x.q).filter(u=>u.b.en.length).length>1,want:()=>false})],
  [/^evolve your Active Pokémon from your deck$/i,()=>op(function*(x){yield* evolveFromDeck(x,targetOf('your Active Pokémon'));},{can:x=>x.p.d.length>0,...val(20)})],
  [/^Megaton (\d+) (\d+)$/,([a,b])=>op(function*(x){const k=yield* ask(x,askOption('Bater com '+a+' a menos e se proteger no próximo turno?',['Sim','Não'],{who:x.i,pick:()=>1}));if(k)return;x.d-=a;const me=x.b;timedAura(x,{type:'less',test:u=>u.b===me,n:+b},S.round+1,me);},val(2))],
  [/^Mass Explosion (\d+)$/,([n])=>{const f=u=>['Koffing','Weezing','Dark Weezing'].includes(evoName(u.b.c));return {seq:[{flags:{noWeak:true,noResist:true}},dealt(+n,'',x=>inPlay().filter(f).length),act(x=>{for(const u of inPlay().filter(f))if(u.b!==x.v)hit(x,u,+n);})]};}],
  [/^move 1 damage counter from any Pokémon to any other Pokémon$/i,()=>op(function*(x){yield* moveOne(x,inPlay().filter(u=>u.b.dmg>0),u=>inPlay().filter(v=>v.b!==u.b));},{can:x=>inPlay().some(u=>u.b.dmg>0),...val(x=>unitsOf(x.p).some(u=>u.b.dmg>0)?15:0)})],
  [/^move 1 damage counter from 1 of your Pokémon to this Pokémon without Knocking it Out$/i,()=>op(function*(x){yield* moveOne(x,unitsOf(x.p).filter(u=>u.b!==x.b&&u.b.dmg>0),()=>[unitOf(x.b)]);},{can:x=>left(x.b)>10&&unitsOf(x.p).some(u=>u.b!==x.b&&u.b.dmg>0),want:x=>left(x.b)>30&&x.p.b[0]!==x.b&&x.p.b[0]?.dmg>0})],
  [/^have all basic Energy attached to your Pokémon be (\{\w\}) Energy until the end of your turn$/i,([w])=>clause('You may have all basic Energy attached to your Pokémon be '+w+' Energy until the end of your turn')],
  [/^change the type of this Pokémon to the type of any other Pokémon in play other than Colorless$/i,()=>clause('You may change the type of this Pokémon to the type of any other Pokémon in play other than Colorless')],
  [/^Blaine (\d+) (\{\w\}) (\w+)$/,([n,e,w])=>op(function*(x){if(x.p.attached)return;const f=c=>evoName(c).includes(w),us=unitsOf(x.p).filter(u=>f(u.b.c)&&!any('noEnergy',u.b)),l=x.p.h.filter(c=>basicEnergy(c)&&c.t===LETTER[e[1]]);const u=yield* ask(x,askUnit('Quem recebe as Energias?',us,{who:x.i,pick:fuel(x.p)}));if(!u)return;const got=yield* ask(x,askCards('Escolha até '+n+' Energias',l,Math.min(n,l.length),{who:x.i,need:1,pick:l=>l.slice(0,n)}));for(const c of got){u.b.en.push(take(x.p.h,c.id));yield* onAttach(x.i,u.b,c);}x.p.attached=true;log(show(u.b.c.n)+' recebeu '+listed(got)+'.');},{can:x=>!x.p.attached&&unitsOf(x.p).some(u=>evoName(u.b.c).includes(w))&&x.p.h.some(c=>basicEnergy(c)&&c.t===LETTER[e[1]]),...val(30)})],
  [/^Lt\. Surge$/,()=>op(function*(x){const l=x.p.h.filter(c=>c.k==='P'&&c.basic),s=findSlot(x.p);if(!l.length||s<0)return;const [c]=yield* ask(x,askCards('Qual Pokémon Básico entra como Ativo?',l,1,{who:x.i,need:1,pick:l=>[l[0]]}));place(x.i,c,s);swap(x.p,s);log(show(c.n)+' entrou como Pokémon ativo.');},{can:x=>findSlot(x.p)>=0&&x.p.h.some(c=>c.k==='P'&&c.basic),want:()=>false})]
);
statics.push(
  [/^Pure Body (\{\w\})$/,([e])=>{const f=c=>c.t===LETTER[e[1]]&&!c.special;return [{type:'noEnergy',test:who('this Pokémon'),f,cond:x=>!x.b.en.length},{type:'onEnergy',test:who('this Pokémon'),f,ops:[op(function*(x){const l=x.b.en.slice(0,-1);if(!l.length)return;const [c]=yield* ask(x,askCards('Descarte uma Energia de '+show(x.b.c.n),l,1,{who:x.i,need:1,pick:l=>[l[0]]}));dropEn(x,x.b,[c]);},{})]}];}],
  [/^Cursed Glare (\{\w\})(\{\w\})$/,([a,b])=>[{type:'noEnergy',test:(u,x)=>u.i!==x.i&&u.j===0,f:c=>!!c.special&&![a,b].some(k=>evoName(c)===({D:'Darkness',M:'Metal'})[k[1]]+' Energy')}]],
  [/^this Pokémon's type is the same type as its previous Level$/i,()=>[{type:'types',test:who('this Pokémon'),n:x=>[x.b.stack.at(-2)?.t||x.b.c.t]}]],
  [/^whenever this Pokémon's attack damages your opponent's Active Pokémon, Frog Song (\d+)$/i,([n])=>[{type:'add',test:who('this Pokémon'),vs:(u,x)=>u.i!==x.i&&u.j===0,n:+n,cond:()=>inPlay().filter(u=>/^Poli(?:wag|whirl|wrath|toed)$/.test(evoName(u.b.c))).length>3}]]
);
triggers.push(
  [/^if this Pokémon attacks, discard this card at the end of the turn$/i,()=>staticOf('if the Pokémon this card is attached to attacks, discard this card at the end of the turn')],
  [/^(?:as long as|while) this Pokémon is in the Active Spot, (?:between turns|during Pokémon Checkup), (.+)$/i,([rest])=>{const run=readSeq(rest);return run&&[{type:'onCheckup',cond:x=>x.b===x.p.b[0],ops:run}];}],
  [/^Crystal Type (.+)$/,([w])=>{const l=w.split(/, (?:or )?| or /).map(TIPO).filter(Boolean);return l.length&&[{type:'onEnergy',test:who('this Pokémon'),f:c=>basicEnergy(c)&&l.includes(c.t),ops:[act(x=>{const b=x.b,c=b.en.at(-1);if(c){timedAura(x,{type:'types',test:u=>u.b===b,n:[c.t]},S.round,b);log(show(b.c.n)+' é do tipo '+c.t+' neste turno.');}})]}];}],
  [/^Suction Cups$/,()=>[{type:'onBack',foe:true,fled:true,cond:x=>x.b===x.p.b[0],ops:[act(x=>{const u=x.last?.[0];if(u&&sideOf(u.b)>=0&&u.b.en.length)dropEn(x,u.b,[...u.b.en]);})]}]]
);
// Quarta leva: Energias especiais, Ferramentas e Estádios antigos.
const dropSelf=(x,why)=>{if(x.card&&sideOf(x.b)>=0&&(x.b.tool===x.card||x.b.en.includes(x.card))){detach(x.b,x.card);x.p.discard.push(x.card);log(show(x.card.n)+(why||' foi descartada.'));}};
const caveNames=['Omanyte','Kabuto','Aerodactyl','Aerodactyl ex','Lileep','Anorith'],isDelta=c=>/ δ$/.test(evoName(c));
moreFilters.push(
  [/^(Evolved )?Pokémon excluding Pokémon-ex and Owned or Dark Pokémon$/i,([ev])=>{const o=filterOf('Owned Pokémon');return c=>c.k==='P'&&(!ev||c.stage>0)&&!/ ex( δ)?$/.test(evoName(c))&&!/^Dark /.test(evoName(c))&&!o(c);}],
  [/^Pokémon LEGEND$/i,()=>c=>/ LEGEND$/.test(evoName(c))],
  [/^(?:Basic )?Shining or Light Pokémon$/i,()=>c=>c.k==='P'&&/^(?:Shining|Light) /.test(evoName(c))],
  [/^cave Pokémon$/i,()=>c=>c.k==='P'&&caveNames.includes(evoName(c))],
  [/^Restored Pokémon$/i,()=>c=>c.k==='P'&&c.stage===1&&!c.prev],
  [/^δ Pokémon$/i,()=>c=>c.k==='P'&&isDelta(c)],
  [/^big Pokémon-ex$/i,()=>(c,b)=>/ ex( δ)?$/.test(evoName(c))&&(b?hpOf(b):c.h)>=100]
);
moreConditions.push(
  [/^your Active Pokémon is ([A-Z][\w'’.é -]+)$/,([w])=>/^(?:Asleep|Burned|Confused|Paralyzed|Poisoned|Evolved)$/.test(w)?null:x=>{const b=x.p.b[0];return !!b&&evoName(b.c).replace(/ (?:LV\.X|ex|EX|V|VMAX|VSTAR)$/,'')===w;}],
  [/^this Pokémon is neither \{(\w)\} nor (\w+)$/i,([t,w])=>x=>!!x.b&&!typesOf(x.b).includes(LETTER[t])&&!new RegExp('\\b'+w+'\\b').test(evoName(x.b.c))],
  [/^(?:you have|that player has) no Special Energy in (?:your|their) discard pile$/i,()=>x=>!x.p.discard.some(c=>c.k==='E'&&c.special)],
  [/^your opponent has (\d+) or more Pokémon in the Lost Zone$/i,([n])=>x=>(x.q.lost||[]).filter(c=>c.k==='P').length>=n],
  [/^you have any δ Pokémon in play$/i,()=>x=>unitsOf(x.p).some(u=>isDelta(u.b.c))],
  [/^you have no Supporter this turn or in hand$/i,()=>x=>x.p.support!==x.p.turn&&!x.p.h.some(c=>c.sup)],
  [/^your Bench isn't full$/i,()=>x=>freeSlots(x.p)>0],
  [/^you have an Evolution card in your hand$/i,()=>x=>x.p.h.some(c=>c.k==='P'&&c.stage>0)]
);
clauses.push(
  [/^win the game$/i,()=>act(x=>win(x.i,'O Estádio '+show(S.stadium)+' decidiu a partida'),val(999))],
  [/^retro devolve$/i,()=>op(function*(x){const b=x.b;if(!b||b.stack.length<2)return;
    if((yield* ask(x,askOption('Curar 20 de dano e descartar a carta de cima de '+show(b.c.n)+'?',['Sim','Não'],{pick:()=>1})))===0){heal(b,20);devolve(x,unitOf(b),'discard');}},val(0))],
  [/^undersea devolve$/i,()=>op(function*(x){const l=unitsOf(x.p).filter(u=>u.b.stack.length>1);if(!l.length)return;const u=l.length>1?yield* ask(x,askUnit('Qual Pokémon regride?',l)):l[0];if(u)devolve(x,u,'discard');},val(-10))],
  [/^search your deck for a contest Pokémon$/i,()=>op(function*(x){yield* fetch(x,[{f:c=>c.k==='P'&&!c.stage,min:1,max:1}],'onto your Bench');const u=x.last?.[0],tl=filterOf('Pokémon Tool card');if(!x.got?.length||!u||!x.p.d.some(tl))return;
    const l=yield* choose(x,x.p.d,[{f:c=>tl(c)&&(!toolFx[c.n]?.fits||toolFx[c.n].fits(u.b.c,u.b)),min:1,max:1}],{hidden:true,title:'Ferramenta para '+show(u.b.c.n)+': escolha'});if(l[0]){take(x.p.d,l[0].id);u.b.tool=l[0];u.b.toolTurn=x.p.turn;log(show(u.b.c.n)+' recebeu '+show(l[0].n)+'.');}shuffle(x.p.d);},val(20))],
  [/^search your deck for an apricorn Pokémon$/i,()=>op(function*(x){const [e]=yield* choose(x,x.p.h,[{f:basicEnergy,min:1,max:1}],{title:'Mostre uma Energia Básica: escolha'});if(!e)return;log(names[x.i]+' mostrou '+show(e.n)+'.');yield* fetch(x,[{f:c=>c.k==='P'&&!c.stage&&c.t===e.t,min:1,max:1}],'onto your Bench');},{can:x=>x.p.h.some(basicEnergy),...val(20)})],
  [/^wake up your Active Pokémon and heal (\d+) damage from it$/i,([n])=>act(x=>{const b=x.p.b[0];if(!b||b.cond!=='Adormecido')return;b.cond='';heal(b,+n);log(show(b.c.n)+' acordou.');},val(30))]
);
statics.push(
  [/^this Pokémon is saved by (a coin and the band|the sash)$/i,([w])=>[{type:'sturdy',test:who('this Pokémon'),n:10,spend:true,...(/coin/.test(w)?{coin:true}:{full:true})}]],
  [/^each Pokémon LEGEND «both» gets \+(\d+) HP$/i,([n])=>[{type:'hp',test:u=>/ LEGEND$/.test(evoName(u.b.c)),n:+n}]],
  [/^whenever any player attaches an Energy card from their hand to 1 of their ((?:\{\w\}, )+or \{\w\}|Benched) Pokémon, (.+)$/i,([k,rest])=>{const l=[...k.matchAll(/\{(\w)\}/g)].map(m=>LETTER[m[1]]),run=readSeq(rest);return run&&[{type:'onEnergy',f:()=>true,test:l.length?u=>typesOf(u.b).some(t=>l.includes(t)):u=>u.j>0,ops:run}];}],
  [/^damage from (?:attacks used by (.+?)|this Pokémon's attacks) isn't affected by Resistance$/i,([w])=>{const t=who(w||'this Pokémon');return t&&[{type:'bare',test:t,resist:true}];}],
  [/^Blaine's Pokémon have no Weakness to \{(\w)\} Pokémon$/i,([t])=>[{type:'bare',test:u=>typesOf(u.b).includes(LETTER[t]),on:u=>/\bBlaine\b/.test(evoName(u.b.c)),weak:true}]],
  [/^when this Pokémon retreats, the card stays behind$/i,()=>[{type:'onBack',fled:true,test:()=>true,cond:x=>!!x.b,ops:[act(x=>{if(x.last?.[0]?.b===x.b)dropSelf(x);})]}]],
  [/^Exp All$/i,()=>[{type:'onKO',test:(u,x)=>u.i===x.i&&u.j===0&&u.b!==x.b,by:(a,x)=>a.i!==x.i,ops:[op(function*(x){const v=x.last?.[0]?.b,l=v?v.en.filter(basicEnergy):[];if(!l.length||!x.card||x.b.tool!==x.card)return;
    const [c]=yield* ask(x,askCards('Passar 1 Energia básica de '+show(v.c.n)+' para '+show(x.b.c.n)+'?',l,1,{need:0,who:x.i,pick:l=>l.slice(0,1)}));if(!c)return;detach(v,c);x.b.en.push(c);log(show(c.n)+' passou para '+show(x.b.c.n)+'.');dropSelf(x);})]}]],
  [/^attacks used by this Pokémon also apply Weakness and Resistance for Benched Pokémon$/i,()=>[{type:'lens',test:who('this Pokémon')}]],
  [/^prevent all damage this Pokémon does to itself$/i,()=>[{type:'noSelf',test:who('this Pokémon')}]],
  [/^Star Piece$/i,()=>[{type:'onCheckup',ops:[op(function*(x){const b=x.b,u=unitOf(b);if(u.j<1||b.dmg<20||!x.card)return;const l=x.p.d.filter(c=>c.k==='P'&&comesFrom(c.prev,b.c));
    const [c]=l.length?yield* ask(x,askCards('Star Piece: evoluir '+show(b.c.n)+' para qual carta?',l,1,{need:0,who:x.i,pick:l=>l.slice(0,1)})):[];if(c){take(x.p.d,c.id);evolveOnto(x,b,c);}shuffle(x.p.d);dropSelf(x);})]}]],
  [/^Heavy Boots$/i,()=>{const t=(u,x)=>u.b===x.b&&retreatCost(u.b)>=3;return [{type:'hp',test:t,n:20},{type:'noStatus',test:t,kinds:['Confuso']}];}],
  [/^at the end of your opponent's turn, heal (\d+) from this Basic Pokémon$/i,([n])=>[{type:'onCheckup',ops:[act(x=>{if(S.t!==x.i&&x.b&&!x.b.c.stage)heal(x.b,+n);})]}]],
  [/^cards in discard piles can't be put into hands$/i,()=>[{type:'noRecover',all:true}]],
  [/^damage counters on$/i,()=>null],
  [/^basic Energy on δ Pokémon also counts as \{(\w)\}$/i,([t])=>[{type:'paint',test:u=>isDelta(u.b.c),t:LETTER[t],basic:true}]],
  [/^each Pokémon «both» can evolve during the turn it comes into play$/i,()=>[{type:'quick',test:()=>true,late:true}]],
  [/^burns deal 40 damage$/i,()=>[{type:'flame',test:()=>true}]],
  [/^Resistance is 20 weaker$/i,()=>[{type:'resistAs',test:()=>true,n:10}]],
  [/^whenever Giovanni's Pokémon evolve, heal (\d+) damage$/i,([n])=>[{type:'onEvolve',ops:[act(x=>{const b=x.last?.[0]?.b;if(b&&/\bGiovanni\b/.test(evoName(b.c)))heal(b,+n);})]}]],
  [/^whenever a Pokémon levels up, heal (\d+) damage$/i,([n])=>[{type:'onEvolve',ops:[act(x=>{const b=x.last?.[0]?.b;if(b&&/ LV\.X$/.test(evoName(b.c)))heal(b,+n);})]}]],
  [/^every retreat needs a coin$/i,()=>[{type:'slip',all:true}]]
);
const usedLimit=(x,a)=>a.limit&&(x.p.limits||[]).some(([n,t])=>n===a.limit&&(a.game||t===x.p.turn));
const energyFilter=t=>e=>basicEnergy(e)&&e.t===LETTER[t];
// Habilidades das cartas que já vinham no jogo e só o adversário conseguia ativar.
const namedPowers={
  'Fan Call':parseAbility('Once during your first turn, you may search your deck for up to 3 {C} Pokémon with 100 HP or less, reveal them, and put them into your hand. Then, shuffle your deck. You can\'t use more than 1 Fan Call Ability during your turn.'.replace('your first turn, ','your turn, if it\'s your first turn, ')),
  'Sinister Surge':parseAbility('Once during your turn, you may search your deck for a Basic {D} Energy card and attach it to 1 of your Benched {D} Pokémon. Then, shuffle your deck. If you attached Energy to a Pokémon in this way, put 2 damage counters on that Pokémon.'),
  'Trade':parseAbility('You must discard a card from your hand in order to use this Ability. Once during your turn, you may draw 2 cards.')
};
// Habilidades das cartas originais que são efeitos contínuos.
const namedAuras={
  'Safeguard':[{type:'prevent',test:(u,x)=>u.b===x.b,by:(a,x)=>filterOf('Pokémon ex')(a.b.c,a.b)&&a.i!==x.i}],
  'Insomnia':[{type:'noStatus',test:(u,x)=>u.b===x.b,kinds:['Adormecido']}],
  'Agile':[{type:'retreat',test:(u,x)=>u.b===x.b&&!u.b.en.length,n:-99}]
};
const spellOf=b=>abil(b).run?abil(b):namedPowers[power(b)];
const powerContext=(i,j)=>{const p=S.ps[i],b=p.b[j],a=spellOf(b);return contextOf(i,b,{src:'ability',spare:a.spare,used:false,use(){this.used=true;b.powerTurn=p.turn;if(a.limit)(p.limits||=[]).push([a.limit,p.turn]);log(names[i]+' usou '+show(b.c.ability)+' de '+show(b.c.n)+'.');}});};
const canPower=(i,j)=>{const b=S.ps[i].b[j],a=b&&spellOf(b);if(!a||!a.many&&b.powerTurn===S.ps[i].turn)return false;const x=powerContext(i,j);return !usedLimit(x,a)&&a.can(x);};
// Depois de um efeito fora do ataque: nocautes, e a partida segue no mesmo turno.
function settled(i){
  const held=S.waiting;S.waiting=false;
  if(S.phase==='play')resolveKnockouts(false);
  const going=S.phase==='play'&&S.winner===null;
  if(going&&!isBot(i)&&S.t===i&&S.ps[i].over===S.round){sel=null;endTurn(i);return;}
  if(!isBot(i)){sel=null;render();}
  else if(held){render();if(going&&isBot(S.t))later(ai,settle(300));}
}
function usePower(i,j){const x=powerContext(i,j);play(i,(function*(){yield* spellOf(x.b).run(x);yield* fillActive(x);})(),()=>settled(i));}
function aiPowers(p){
  const free=()=>S.phase==='play'&&S.winner===null&&!pending&&p.over!==S.round;
  for(const c of [...p.h,...p.discard])if(free()&&canOwnPower(1,c))useOwnPower(1,c);
  for(let j=0;j<p.b.length;j++)for(let k=0;k<5&&free()&&p.b[j]&&abil(p.b[j]).run&&canPower(1,j)&&(abil(p.b[j]).want?.(powerContext(1,j))??true);k++)usePower(1,j);
  const st=trainerSim[S.stadium];if(st?.run&&free()&&canStadium(1)&&st.want(stadiumContext(1)))useStadium(1);
}
// Habilidades usadas da mão ou da pilha de descarte: o Pokémon entra no banco.
function canOwnPower(i,c){
  const p=S.ps[i],a=c.k==='P'&&c.abil;if(!a||!a.fromHand&&!a.fromDiscard||c.ownTurn===p.turn||!a.home&&findSlot(p)<0)return false;
  return a.fromHand?p.h.includes(c)&&!!a.fromHand(contextOf(i,p.b[0],{c})):p.discard.includes(c);
}
function useOwnPower(i,c){
  const p=S.ps[i],a=c.abil;c.ownTurn=p.turn;log(names[i]+' usou '+show(c.ability)+' de '+show(c.n)+'.');
  if(a.home){take(p.discard,c.id);if(a.home==='hand')p.h.push(c);else p.d.push(c);log(show(c.n)+(a.home==='hand'?' voltou para a mão.':' foi para o fundo do baralho.'));render();return;}
  if(a.rebirth){const up=flip({i});log('Moeda: '+(up?'cara':'coroa')+'.');if(!up){render();return;}}
  if(a.fromDiscard)p.h.push(take(p.discard,c.id));
  const slot=findSlot(p);place(i,c,slot);p.b[slot].played=false;
  if(a.rebirth){const t=new Set();for(const e of [...p.discard])if(basicEnergy(e)&&!t.has(e.t)&&t.size<a.rebirth){t.add(e.t);p.b[slot].en.push(take(p.discard,e.id));}}
  play(i,exec(a.fromDiscard||[],contextOf(i,p.b[slot],{src:'ability',used:true})),()=>settled(i));
}
// ---- Ferramentas, Energias especiais e Estádios ----
// "The Basic {W} Pokémon this card is attached to" vira "this Pokémon" mais a condição de quem pode usar.
function hostOf(text){
  let fits=null,bad=false;
  text=text.replace(/\b([Tt]he) ([^.]*?(?:\{\w\}, |\{\w\} or \{| excluding |Pokémon SP|LEGEND)[^.]*?) this card is attached to\b/g,(all,a,w)=>{const f=filterOf(w);if(!f){bad=true;return all;}fits=f;return 'this Pokémon';});
  const s=text.replace(/\b([Tt]he|an?) ((?:(?:[A-Z][\w'é.-]*|\d|\{\w\}|non-\{\w\}) )*?)(Pokémon(?: ex| V)?|[A-Z][\w'é-]+(?: ex)?) (?:that )?this card is attached to\b/g,(all,_,a,b)=>{
    const w=(a+b).trim();if(!/^Pokémon$/i.test(w)){const f=filterOf(w);if(!f)bad=true;fits=f;}return 'this Pokémon';}).replace(/\bthis Pokémon uses do/gi,'this Pokémon uses do');
  return bad?null:{fits,text:cap(s)};
}
function parseHeld(list){
  const hs=list.map(s=>hostOf(/^If that Pokémon/i.test(s)?s.replace(/\bthat Pokémon\b/gi,'this Pokémon'):s));if(!hs.every(Boolean))return null;
  const auras=chain(hs.map(h=>h.text));return auras&&{auras,fits:hs.find(h=>h.fits)?.fits||null};
}
// Ferramenta que é descartada depois de agir.
function heldStatic(s){
  let m;
  if(m=s.match(/^(.+?),? (?:and|then) discard this card\.$/i)){const l=staticOf(m[1]);return l&&l.map(spent1);}
  if(m=s.match(/^When this Pokémon uses an attack, that attack costs 1 Energy less\.$/i))return [{type:'cost',test:(u,x)=>u.b===x.b,n:-1}];
  return staticOf(s);
}
function spent1(e){
  if(e.type!=='onCheckup')return {...e,spend:true};
  const gone=clause('Discard this card'),[o]=e.ops;return {...e,ops:e.ops.length===1&&o.when&&o.then?[{...o,then:[...o.then,gone]}]:[...e.ops,gone]};
}
function parseToolBase(text){
  if(/^Your turn (?:does not|doesn't) end if the Pokémon this card is attached to becomes/i.test(norm(text)))return {auras:[],fits:null};
  const list=sentences(norm(text)).filter(s=>!/^(?:You may attach any number of .+|If .+ already (?:has|have) .+|Attach .+ to 1 of your .+|Pokémon Tool cards? .+)$/i.test(s));
  const at=list.findIndex(s=>/^This card can only be attached to an? [^.]+\.$/i.test(s));let only=null;
  if(at>=0){only=filterOf(list[at].match(/^This card can only be attached to an? (.+)\.$/i)[1]);if(!only)return null;list.splice(at,1);}
  const held=list.length?parseHeld(list):null;
  return held&&only?{...held,fits:held.fits?(c,b)=>held.fits(c,b)&&only(c,b):only}:held;
}
// Deixa o texto das Energias especiais numa forma só, para o leitor não depender de como cada coleção escreveu.
const thisCard=(text,own)=>text.replace(new RegExp('(?<=(?:^|\\. |\\) |Attach |discard |Pokémon |that |than 1 |if |when |by |attached, |energy, |while in play, |tribe, |, ))'+own+'(?! cards?)','gi'),'this card');
function energyText(s){
  const back='Discard this card at the end of the turn it was attached.';
  s=s.replace(/provides? [^.]*?Energy/g,w=>w.replace(new RegExp(typeNames,'g'),n=>'{'+TYPE_CODE[n]+'}')).replace(/ Energy,? but only while (?:it|this card) is attached to [^.]+\./gi,' Energy.').replace(/(?:Colorless)+ less/g,w=>'{C}'.repeat(w.split('Colorless').length-1)+' less')
    .replace(/(?:While|When) this card is attached to ([^,]+), (?:it|this card) provides/gi,'As long as this card is attached to $1, it provides').replace(/\{C\} Energy\. As long as this card is attached to a Pokémon, it provides/i,'{C} Energy. This card provides')
    .replace(/provides ((?:\{\w\},? (?:and |or )?)+)Energy but provides only 1 Energy at a time/gi,'provides $1Energy')
    .replace(/ Energy at a time, and the attacks/i,' Energy at a time. The attacks').replace(/ Energy, and the attacks/i,' Energy. The attacks')
    .replace(/As long as this card is attached to a Pokémon that isn't a Pokémon V or a Pokémon-GX, it provides (\{C\}\{C\}) Energy\. If this card is attached to a Pokémon V or a Pokémon-GX, it provides \{C\} Energy instead\./i,'This card provides $1 Energy. As long as this card is attached to a Pokémon V or Pokémon GX, it provides {C} Energy.')
    .replace(/ This effect can't be applied more than once at a time to the same Pokémon\./i,'').replace(/ \(Discard all cards attached to (?:it|that Pokémon)\.\)/i,'')
    .replace(/, and if it is already \w+, it recovers from that Special Condition/i,'');
  return cap(s.replace(/ ?\((?:Doesn't|Does not|Has no|Don't apply|This card doesn't)[^)]*\)/gi,'').replace(/\((If this card is attached to anything[^)]*)\)/gi,'$1').replace(/ \(excluding (Pokémon-ex|Pokémon LV\.X)\)/gi,' excluding $1')
    .replace(/,? only while (?:it|this card) is attached to [^.,]+?(?=,|\.| but)/gi,'').replace(/ Energy,? (?:but|buy) (?:also )?(?:only provides|provides only|provides) /gi,' Energy but provides ').replace(/\{C\} energy\b|(?<!basic )\bColorless energy\b/g,'{C} Energy').replace(/provides (?:Colorless){2}\./,'provides {C}{C} Energy.')
    .replace(/provides (?:Fighting) and ?\/or/g,'provides {F} and').replace(/provides ((?:\{\w\}(?:, | and | or |,? and ?\/or )?)+) Energy but provides (\d) Energy at a time/gi,(all,w,n)=>n>1?'provides '+n+' in any combination of '+w.replace(/ and ?\/or /,' and ')+' Energy':all)
    .replace(/provides (\d) (\{\w\}) Energy/gi,(_,n,w)=>'provides '+w.repeat(n)+' Energy')
    .replace(/(?:At the end of your turn|When your turn ends), discard this card\.|(?:If this card is attached to 1 of your Pokémon, discard it|Discard this card) at the end of the turn(?: (?:you attached it|it was attached))?\./gi,back)
    .replace(/You can't have more than 1 this card in your deck\. ?/gi,'').replace(/Attach this card to 1 of your (?!Pokémon)([^.]+?)\. ?/i,'This card can only be attached to a $1. ').replace(/Attach this card to 1 of your Pokémon\. ?/i,'').replace(/ and has no other effect than providing Energy/gi,'')
    .replace(/If this card is attached to Pokémon-ex, this card has no effect other than providing Energy\./i,'Ignore these effects if this card is attached to Pokémon-ex.')
    .replace(/While attached to (a Pokémon that has δ on its card), this card provides/i,'If this card is attached to $1, it provides').replace(/If the Pokémon this card is attached to is (a Pokémon SP), this card provides/i,'If this card is attached to $1, it provides')
    .replace(/If you play this card from your hand, the Pokémon you attach it to is no longer [^.]+\./i,'When you attach this card from your hand to 1 of your Pokémon, that Pokémon recovers from all Special Conditions.').replace(/If you play this card from your hand, heal (\d+) damage from the Pokémon you attach it to[^.]*\./i,'When you attach this card from your hand to 1 of your Pokémon, heal $1 damage from that Pokémon.')
    .replace(/If the Pokémon (?:that )?this card is attached to also has a basic (\{\w\}) Energy (?:card )?attached to it, /gi,'If this Pokémon has any basic $1 Energy attached to it, ').replace(/the attack does (\d+) more damage to the Active Pokémon/i,"the attack does $1 more damage to your opponent's Active Pokémon")
    .replace(/If the Pokémon this card is attached to attacks, the attack does/i,'Attacks used by the Pokémon this card is attached to do').trim());
}
function parseEnergyBase(text,name){
  const own=name.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),list=sentences(energyText(norm(thisCard(String(text),own).replace(new RegExp('(?<![\\w] )\\b'+own+'\\b(?! cards?)','g'),'this card')).replace(/\bthat this card is\b/g,'this card is').replace(/(?:^|(?<=\. ))(?:Attach this card to 1 of your Pokémon\. ?|While in play, )/gi,'')
    .replace(/(?<=\. |^)if/g,'If').replace(/it does 10 damage to that Pokémon/g,'put 1 damage counter on that Pokémon').replace(/If the Pokémon this card is attached to attacks, the attack does (\d+) more damage to the Active Pokémon/g,"Attacks used by the Pokémon this card is attached to do $1 more damage to your opponent's Active Pokémon").replace(/This card can be attached only to/gi,'This card can only be attached to')
    .replace(/([.] )([a-z])/g,(_,a,b)=>a+b.toUpperCase()).replace(/^[a-z]/,w=>w.toUpperCase()))).filter(s=>!/^(?:If|When) the Pokémon this card is attached to (?:isn't|is no longer) an? .+, discard this card\.$/i.test(s)),out={auras:[],gives:null,fits:null,attach:null},held=[];
  const units=w=>{const e=w.match(/^(?:\{\w\})+$/)?[...w.matchAll(/\{(\w)\}/g)].map(m=>[LETTER[m[1]]]):null;return e;};
  let host=null;
  for(let k=0;k<list.length;k++){
    const s=list[k];let m;
    if(/^This card provides the types of the basic Energy\.$/i.test(s)){out.gives=b=>{const l=[...new Set((b?.en||[]).filter(e=>!e.special).map(e=>e.t))];return [l.length?l:['Incolor']];};continue;}
    if(/^This card provides \{C\} Energy (?:when|if) (?:it's )?attached to a Pokémon that already has Special Energy attached to it\.$/i.test(s)){const old=out.gives;out.gives=b=>b.en.filter(e=>e.special).length>1?[['Incolor']]:old?old(b):[['Incolor']];continue;}
    if(m=s.match(/^(?:As long as this card is attached to (?:a|an) (.*?)Pokémon( ex)?, it provides|This card (?:provides|counts as)) (.+?)(?: Energy)?(?: but (?:provides only|only provides|provides) (\d) Energy at a time)?\.$/i)){
      m[3]=m[3].replace(/ Energy(?= and| or|,)/g,'');
      const f=m[1]?.trim()?filterOf(m[1]+'Pokémon'+(m[2]||'')):null;if(m[1]?.trim()&&!f)return null;const w=m[3];let g;
      if(/^every type of(?: basic)?$/i.test(w)){const n=+m[4]||1;g=()=>Array(n).fill(ANY);}
      else if(g=w.match(/^(\d) in any combination of ((?:\{\w\}(?:,? (?:and|or) |, )?)+)$/i)){const n=+g[1],l=[...g[2].matchAll(/\{(\w)\}/g)].map(z=>LETTER[z[1]]);g=()=>Array(n).fill(l);}
      else if(g=w.match(/^((?:\{\w\}(?:,? (?:and|or) |, )?)+)$/i)){if(units(w)){const u=units(w);g=()=>u;}else{const l=[...w.matchAll(/\{(\w)\}/g)].map(z=>LETTER[z[1]]);g=()=>[l];}}
      else return null;
      const old=out.gives;out.gives=f?b=>f(b.c,b)?g(b):old?old(b):[['Incolor']]:g;if(f&&!old&&list.length>1)host=f;continue;
    }
    if(m=s.match(/^(?:If|As long as) (.+), (?:it|this card) provides (.+?)(?: Energy)?(?: but provides (?:only )?(\d)(?: in any combination)?(?: Energy)? at a time)?(?: instead)?\.$/i)){
      const many=+m[3]||1;
      const h=hostOf('If '+m[1]),f=h&&conditionOf(h.text.replace(/^If /i,'').replace(/^this card is attached to an? (.+)$/i,'this Pokémon is a $1')),w=m[2],old=out.gives;if(!f||!old)return null;let g;
      if(/^every type of$/i.test(w))g=()=>Array(many).fill(ANY);else if(units(w)){const u=units(w);g=()=>u;}else if(g=w.match(/^(\d) in any combination of (.+)$/i)){const n=+g[1],l=[...g[2].matchAll(/\{(\w)\}/g)].map(z=>LETTER[z[1]]);if(/every|any type/i.test(g[2]))g=()=>Array(n).fill(ANY);else if(l.length)g=()=>Array(n).fill(l);else return null;}else return null;
      out.gives=b=>f(contextOf(sideOf(b),b))?g(b):old(b);continue;
    }
    if(/^This card provides \{C\} Energy (?:when|if) (?:it's )?attached to a Pokémon that already has Special Energy attached to it\.$/i.test(s)){const old=out.gives;out.gives=b=>b.en.filter(e=>e.special).length>1?[['Incolor']]:old?old(b):[['Incolor']];continue;}
    if(/^Ignore th(?:is|ese) effects? if this card is attached to Pokémon-ex\.$/i.test(s)){host=c=>!/ ex( δ)?$/.test(evoName(c));continue;}
    if(m=s.match(/^Ignore this effect (if|unless) (?:the Pokémon this card is attached to|the Attacking Pokémon) (isn't|is) (\w+)(?: or has (\w+) in its name)?\.$/i)){const t=LETTER[TYPE_CODE[m[3]]];if(!t)return null;const word=m[4];host=(c,b)=>c.t===t||!!word&&evoName(c).includes(word);continue;}
    if(/^Discard this card at the end of the turn it was attached\.$/i.test(s)){held.push('If this card is attached to 1 of your Pokémon, discard it at the end of your turn.');continue;}
    if(m=s.match(/^When you attach this card from your hand to (.+?), (.+)$/i)){
      const f=/^(?:a |1 of your )?Pokémon$|^this Pokémon$/i.test(m[1])?null:/^1 of your Benched Pokémon$/i.test(m[1])?(c,b)=>unitOf(b).j>0:/^your Active Pokémon$/i.test(m[1])?(c,b)=>unitOf(b).j===0:filterOf(m[1].replace(/^1 of your /i,''));if(f===undefined||!f&&!/Pokémon$/i.test(m[1]))return null;
      const ops=readOps([cap(m[2].replace(/^you may /i,'')).replace(/\bthat Pokémon\b/gi,'that Pokémon'),...list.slice(k+1)]);if(!ops)return null;out.attach=f?[{when:x=>f(x.b.c,x.b),then:ops}]:ops;break;
    }
    if(m=s.match(/^This card can only be attached to (?:a |an )?(.+)\.$/i)){const f=filterOf(m[1]);if(!f)return null;out.only=f;continue;}
    if(/^If this card is discarded by an effect of an attack used by .+? this card is attached to, (?:put this card into your hand|attach this card from your discard pile to that Pokémon) after .+$/i.test(s)){out.back=/hand/i.test(s)?'hand':'stay';continue;}
    if(/^If this card is (?:discarded from play, put it into your hand instead of the discard pile|put into your discard pile from play, return it to your hand)\.$/i.test(s)){out.recycle=true;continue;}
    if(/^This effect of your .+ can't be applied more than once per game\.$/i.test(s)){held.push('@once');continue;}
    if(/^If this card is attached to anything other than .+, discard this card\.$/i.test(s))continue;
    if(/^This card provides? .* while in play.*$/i.test(s))return null;
    held.push(s.replace(/\b(?:the Pokémon|a Pokémon) this card is attached to\b/gi,m=>m));
  }
  if(/can't be applied more than once at a time to the same Pokémon/i.test(text))out.solo=true;
  const single=held.includes('@once');if(single)held.splice(held.indexOf('@once'),1);
  if(held.length){const h=parseHeld(held);if(!h)return null;out.auras=single?h.auras.map(e=>({...e,game:name})):h.auras;out.fits=h.fits||host;}
  if(out.solo)out.auras=out.auras.map(e=>({...e,once:name}));
  return out.gives||out.auras.length||out.attach?out:null;
}
const energyMemo=new Map();
function parseEnergyPart(text,name){
  const whole=parseEnergy(text,name);if(whole||!text)return whole;
  const own=name.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),kept=sentences(energyText(norm(thisCard(text,own)))).filter(s=>/provides|counts as|attached (?:only )?to|discard this card/i.test(s)&&parseEnergy(/provides|counts as/i.test(s)?s:'This card provides {C} Energy. '+s,name)),rule=kept.length&&parseEnergy(kept.join(' '),name);
  return rule?{...rule,part:true}:null;
}
function energyRule(c){if(!energyMemo.has(c.n))energyMemo.set(c.n,parseEnergyPart((c.text||'').replace(/When your turn ends, discard [^.]+\./,'Discard this card at the end of the turn it was attached.'),evoName(c)));return energyMemo.get(c.n)||{};}
const yours=s=>s.replace(/\b(that player|they|a player)\b/gi,'you').replace(/\btheir\b/gi,'your').replace(/\b(shuffle|draw|put|reveal|discard)s\b/g,'$1').replace(/\bsearches\b/g,'search');
// Treinadores antigos: tira o que é só regra de montagem e deixa o resto na escrita das coleções novas.
const oldWording={
  all:[
    [/(?:This card stays in play (?:when you play it|after being played)|(?:You must )?[Dd]iscard this card if another Stadium card comes into play|If (?:another|a) (?:Stadium )?card with the same name is (?:already )?in play, you can't play this card|You can play only one supporter card each turn|When you play this card, put it next to your Active Pok[eé]mon|When your turn ends, discard this card)\.\s*/gi,''],
    [/If you can't discard a card(?: from your hand)?, you can't play this card\.\s*/g,''],[/Pokemon/g,'Pokémon'],[/\bEither player\b/gi,'any player']
  ],
  Stadium:[
    [/ ?(?:If a player has \d or more Benched Pokémon, they discard Benched Pokémon until they have \d Pokémon on the Bench|The player who played this card discards first|If more than one effect changes the number of Benched Pokémon allowed, use the smaller number|When this card (?:comes into play|is played), (?:each player discards Benched Pokémon|if a player has \d Pokémon on)[^.]*|This isn't affected by any Poké-Powers or Poké-Bodies|Whenever any player plays an Item or Supporter card from their hand, prevent all effects of that card done to this Stadium card)\./g,''],
    [/No player may have more than (\d) Pokémon on their Bench/,"Each player can't have more than $1 Benched Pokémon"],
    [/Each player pays ((?:\{C\})+) (less|more) to retreat their (.*?)Pokémon( if it has (\w+) in its name)?\./g,(_,n,k,w,c,o)=>'The Retreat Cost of each '+w+'Pokémon «both»'+(o?' that has '+o+' in its name':'')+' is '+n+' '+k+'.'],
    [/Each Pokémon that does not have (Team \w+) in its name pays (\{C\}) more to retreat/,'The Retreat Cost of each Pokémon «both» that does not have $1 in its name is $2 more'],
    [/(The Retreat Cost of [^.]*?)\beach (.*?)Pokémon in play\b/g,'$1each $2Pokémon «both»'],[/\b[Ee]ach (.*?)Pokémon in play (?=has|gets|can|takes)/g,'Each $1Pokémon «both» '],[/Each player's ([Ee]volved|(?:Basic )?\{\w\}) Pokémon (?=can|has)/g,(_,w)=>'Each '+(/^e/i.test(w)?'Evolution':w)+' Pokémon «both» '],
    [/all Pokémon in play\b/g,'each Pokémon «both»'],[/can evolve during their first turn or the turn they plays? those Pokémon/,'can evolve during your first turn or the turn you play them'],[/(Each .*?)Pokémon's attacks «both» cost/,'Attacks used by $1Pokémon «both» cost'],[/^Attacks used by Each/,'Attacks used by each'],
    [/^(.+?) «both» takes? (\d+) less damage from the opponent's attacks/,'Each $1 «both» takes $2 less damage from attacks from opposing Pokémon'],[/^Each Basic (\{\w\}|\w+) Pokémon and Basic (\{\w\}) Pokémon/,'Each Basic $1 or $2 Pokémon'],[/Basic Grass or/,'Basic {G} or'],
    [/damage done to Benched Pokémon by attacks/,'damage done to each Benched Pokémon «both» by attacks'],[/Prevent all effects of the opponent's attacks, including damage, done to Benched Pokémon «both»/,'Prevent all effects of attacks, including damage, from opposing Pokémon done to each Benched Pokémon «both»'],
    [/Pokémon Tool cards in play «both» have no effect/,'Pokémon Tools attached to each Pokémon have no effect'],[/Put (\d) more damage counters on (\w+) Pokémon «both» between turns/,'Put $1 more damage counters on each $2 Pokémon «both» during Pokémon Checkup'],
    [/(Between turns, )put (\d) damage counters? on each (.+?)\./,'$1put $2 damage counters on each $3 «both».'],
    [/Whenever (?:either|any) player (attaches|puts|plays)/g,'Whenever any player $1'],[/attaches an Energy from their hand/,'attaches an Energy card from their hand'],[/from their hand to (\{\w\}) Pokémon or (\{\w\}) Pokémon, /,'from their hand to 1 of their $1 or $2 Pokémon, '],[/from their hand to (\{\w\}) Pokémon, (\{\w\}) Pokémon, or (\{\w\}) Pokémon, /,'from their hand to 1 of their $1, $2, or $3 Pokémon, '],
    [/remove any Special Conditions from that Pokémon/,'that Pokémon recovers from all Special Conditions'],[/plays any Pokémon from their hand to evolve their Pokémon/,'plays a Pokémon from their hand to evolve 1 of their Pokémon'],[/puts a Basic Pokémon from their hand onto their Bench/,'puts a Basic Pokémon onto their Bench'],
    [/Once during each of their turns, a player may/,"Once during each player's turn, that player may"],[/Once during each player's turn, (?:the|that) player flips a coin/,"Once during each player's turn, that player may flip a coin"],[/\b(?:the|the) player (?=may|draws|searches|puts|chooses)/g,'that player '],[/, shows? it to (?:the|their) opponent, and puts? it into their hand/g,' and puts it into their hand'],[/until they gets? tails/,'until they get tails'],[/until they has/,'until they have'],[/If they does/,'If they do'],
    [/Once during each player's turn, if they /,"Once during each player's turn, if that player "],
    [/All Special Energy attached to Pokémon «both» provide \{C\} Energy and have no other effect/,'Special Energy cards provide only {C}'],[/Each Special Energy card that provides 2 or more Energy «both» now provides only 1 \{C\} Energy/,'Special Energy cards provide 1 {C} at most'],
    [/each player puts (\d) damage counters? on their Pokémon that has an? ([\w-é]+)\./,'put $1 damage counter on each Pokémon that has a $2 «both».'],[/Each Pokémon in play that has δ on its card «both» has no Weakness and can't use any Poké-Powers/,'Each Pokémon that has δ on its card «both» has no Weakness. Each Pokémon that has δ on its card «both» has no Abilities'],
    [/Each Pokémon in play with (.+?) in its name gets/,'Each Pokémon «both» with $1 in its name gets'],[/Any damage done to Colorless Active Pokémon «both» by an attack from your opponent's Pokémon is reduced by 10/,'Each Active {C} Pokémon «both» takes 10 less damage from attacks from opposing Pokémon'],
    [/(\{\w\}) and (\{\w\}) Pokémon/g,'$1 or $2 Pokémon'],[/(\{\w\}), (\{\w\}), and (\{\w\}) Pokémon/g,'$1, $2, or $3 Pokémon'],
    [/can't use any Poké-Powers or Poké-Bodies/,'has no Abilities'],[/Each Pokémon «both» has no Resistance|Don't apply Resistance for (?:all|each) Pokémon.*?(?=\.)/,'Each Pokémon «both» has no Resistance'],[/Don't apply Weakness for each Pokémon «both»/,'Each Pokémon «both» has no Weakness'],[/Apply Weakness for each Pokémon «both» as ×2 instead/,'Apply Weakness for both Active Pokémon as ×2 instead'],
    [/Colorless Evolved Pokémon, Darkness Evolved Pokémon, and Metal Evolved Pokémon/,'{C}, {D}, and {M} Evolution Pokémon'],[/^Each player's (\{C\}, \{D\}, and \{M\}) Evolution Pokémon has/,'Each Evolution $1 Pokémon «both» has']
  ],
  Tool:[
    [/Attach this card to 1 of your (?:Evolved )?Pokémon(?: SP)? that doesn't(?: already)? have a Pokémon Tool(?: card)? (?:already )?attached to it\.(?: If that Pokémon is Knocked Out, discard this card\.)?\s*/g,''],[/When this card is removed from a Pokémon for any reason, put this card in its owner's discard pile\.\s*/g,''],
    [/As long as this card is attached to a Pokémon, that Pokémon's/g,"The Pokémon this card is attached to's"],[/As long as this card is attached to (?:a Pokémon, that Pokémon|the Pokémon, it)/g,'The Pokémon this card is attached to'],
    [/Whenever an attack from the Pokémon (?:that )?this card is attached to does damage to the Active Pokémon, (?:the|this) attack does (\d+) more damage/g,"The attacks of the Pokémon this card is attached to do $1 more damage to your opponent's Active Pokémon"],
    [/If this card is attached to (?:a |an )?(.+?), (?:each of the attacks of that Pokémon|each of its attacks) does (\d+) more damage to the Active Pokémon/g,"The attacks of the $1 this card is attached to do $2 more damage to your opponent's Active Pokémon"],
    [/more damage to (?:the )?Active Pokémon(-EX)?(?=\.| \()/g,"more damage to your opponent's Active Pokémon$1"],[/less damage to all Defending Pokémon/g,"less damage to your opponent's Active Pokémon"],[/to your opponent's Active Pokémon-GX or Active Pokémon-EX/,"to your opponent's Active Pokémon-GX or Pokémon-EX"],
    [/^As long as this card is attached to (?:a |the )?Pokémon, (?:that Pokémon|it)/g,'The Pokémon this card is attached to'],[/heal (\d+) damage from the Pokémon\./,'heal $1 damage from it.'],[/^Whenever the Pokémon this card is attached to is in/,'If the Pokémon this card is attached to is in'],
    [/any attack from its Basic Pokémon or its Stage 1 Evolution card/,'any attack from its previous Evolutions'],[/^The attacks of the ([A-Z]\w+ V) this card is attached to do/,'If this card is attached to $1, the attacks of that Pokémon do'],[/^The (Regirock, .+?) this card is attached to takes/,'If this card is attached to a $1, that Pokémon takes'],[/^The (?!Pokémon )([^{.]+? V) this card is attached to gets/,'If this card is attached to $1, it gets'],
    [/The Pokémon attacks used by this card is attached to gets \+20 HP and that Pokémon do 20 more damage/,'The Pokémon this card is attached to gets +20 HP. The attacks of the Pokémon this card is attached to do 20 more damage'],
    [/Between turns, if the Pokémon this card is attached to is affected by any Special Conditions, remove all of them\. Then,? discard this card\./g,'During Pokémon Checkup, if the Pokémon this card is attached to is affected by any Special Conditions, it recovers from all of them, and discard this card.'],
    [/If the Pokémon this card is attached to is your Active Pokémon at the end of your turn, (.+?)\.$/,'At the end of your turn, if the Pokémon this card is attached to is in the Active Spot, $1.']
  ],
  other:[
    [/Treat the new Benched Pokémon as (?:a )?Basic Pokémon\.\s*/g,''],[/If you discarded a (.+?), draw (\d+) more cards?\./,'If you discarded a $1 in this way, draw $2 more cards.'],
    [/as if it were an? (?:(\d+)[- ]HP )?(?:Colorless |\{C\} )?Basic Pokémon\b/i,'as if it were a $1 HP Basic {C} Pokémon'],[/as if it were a  HP Basic \{C\} Pokémon/,'as if it were a Basic Pokémon'],
    [/Look at the top (\d+) cards of your deck,? (?:and )?choose 1 of them, and shuffle/,'Look at the top $1 cards of your deck, choose 1 of them, shuffle'],[/Look at (\d+) cards from the top of your deck,? (?:then|and) put them back/,'Look at the top $1 cards of your deck and put them back'],
    [/You (?:may|can) (?:use|play) this card only if you have more Prize cards (?:left|remaining) than your opponent\./,'You can play this card only if you have more Prize cards remaining than your opponent.'],
    [/each of your Active Pokémon's attacks does (\d+) more damage to your opponent's Active Pokémon/,"attacks used by your Pokémon do $1 more damage to your opponent's Active Pokémon"],[/Search your deck for (?:any )?(\d+) cards and put them/,'Search your deck for up to $1 cards and put them'],
    [/Choose any (\d+) cards (?:you find )?there and put them into your hand/,'Put $1 cards you find there into your hand'],[/, Put as many (?=.+? as you like you find there)/,'. Put as many '],[/Put as many (.+?) as you like you find there into your hand/,'Put any number of $1 you find there into your hand'],[/\. Put the other (?:\d+ )?cards back on top of your deck/,'. Put the other cards back on top of your deck'],
    [/a Pokémon LV\.X\b/g,'a Pokémon LV.X'],[/up to (\d+) cards named (\w+)/,'up to $1 $2 cards'],[/(\d+) in any combination of Basic Pokémon or Evolution cards/,'$1 Pokémon'],[/a Basic Pokémon or Evolution card/g,'a Pokémon'],[/one of your Stage 2/,'1 of your Stage 2'],
    [/ if you don't have that many basic Energy cards in your discard pile, put all of them into your hand\./i,''],[/Devolve 1 of your evolved Pokémon and put the highest [Ss]tage Evolution card on it into your hand/,'Devolve 1 of your evolved Pokémon by putting the highest Stage Evolution card on it into your hand'],
    [/number of Benched Pokémon «both»/,'number of Benched Pokémon in play'],[/ You can't choose this card with the effect of this card\./,''],[/Then, choose a card from your hand and put it on the bottom of your deck/,'Then, put a card from your hand on the bottom of your deck'],[/You may have your opponent count the cards in their hand, shuffle those cards/,'Your opponent counts the cards in their hand, shuffles those cards'],
    [/up to 3 different Item cards that have the word "Ball" in their name/,'up to 3 different Item cards that have Ball in their name'],[/Basic Pokémon that each has (\d+) HP or less/,'Basic Pokémon with $1 HP or less'],[/up to 3 different types of Basic Pokémon cards/,'up to 3 Basic Pokémon of different types'],
    [/Put as many cards from your hand as you like on the bottom of your deck in any order\. Then, draw a card for each card you put on the bottom of your deck/,'Put any number of cards from your hand on the bottom of your deck in any order. Then, draw that many cards'],
    [/up to (\d) cards in any combination of/,'up to $1 in any combination of'],[/Draw a number of cards up to the number of your opponent's Pokémon in play\./,"Draw a card for each of your opponent's Pokémon in play."],
    [/^(.+?) If you have (7 or more|more than 7) cards in your hand, you can't play this card\.$/,(_,a,n)=>'You can play this card only if you have '+(n[0]==='7'?6:7)+' or fewer cards in your hand. '+a],
    [/evolves from your Active Pokémon and put it on your Active Pokémon\./,'evolves from your Active Pokémon and put it onto your Active Pokémon to evolve it.'],[/Move as many Energy attached to 1 of your Pokémon as you like to another/,'Move any number of Energy from 1 of your Pokémon to another'],
    [/If you discard 1 card, draw 3 cards\. If you discard 2 cards, draw 4 cards/,'If you discarded 1 card in this way, draw 3 cards. If you discarded 2 cards in this way, draw 4 cards'],[/If you discarded 1 basic Energy card, draw 3 cards\. If you discarded 2 basic Energy cards, draw 5 cards/,'If you discarded 1 card in this way, draw 3 cards. If you discarded 2 cards in this way, draw 5 cards'],
    [/Shuffle your hand into your deck\. Then, draw a number of cards equal to the number of Benched Pokémon (?:in play|«both»)/,'Shuffle your hand into your deck. Then, draw a card for each Benched Pokémon «both»'],[/Then, choose a card from your opponent's hand without looking and put it/,"Then, choose a random card from your opponent's hand and put it"],
    [/For each heads, discard 2 cards from the top of your opponent's deck/,"For each heads, discard the top 2 cards of your opponent's deck"],[/Choose 2 cards from your deck and shuffle the rest of your deck\. Put the chosen cards on top of your deck/,'Search your deck for 2 cards. Shuffle your deck, then put those cards on top of it'],
    [/Choose an Energy card from your hand, put it on top of your deck/,'Put an Energy card from your hand on top of your deck'],[/your opponent switches 1 of their Active Pokémon with/,'your opponent switches their Active Pokémon with'],[/choose 1 of your opponent's Benched Pokémon,? and switch it with (?:your opponent's|their) Active Pokémon/i,w=>(w[0]==='C'?'S':'s')+"witch 1 of your opponent's Benched Pokémon with their Active Pokémon"],
    [/Put as many Energy attached to your Pokémon as you like into/,'Put any number of Energy attached to your Pokémon into'],[/attach a basic Energy card you find there to a Basic Pokémon on your Bench/,'attach a basic Energy card you find there to 1 of your Benched Basic Pokémon'],[/Choose up to 2 Pokémon Tool cards attached to your Pokémon and put them into your hand/,'Put up to 2 Pokémon Tools attached to your Pokémon into your hand'],
    [/Choose a Pokémon on your Bench\. Shuffle it and any cards attached to it into your deck/,'Shuffle 1 of your Benched Pokémon and all attached cards into your deck'],[/Choose 1 Basic Pokémon card from your opponent's discard pile and put it onto their Bench/,"Put a Basic Pokémon from your opponent's discard pile onto their Bench"],
    [/Discard (a|\d) (?:other )?cards? from your hand in order to play this card\./,(_,n)=>'Discard '+n+' card'+(n==='a'?'':'s')+' from your hand.'],
    [/Search for a (.+?) and put it into your hand/,'Search your deck for a $1 and put it into your hand']
  ]
};
function trainerPlain(text,name,kind){
  const own=name?evoName({n:name}).replace(/[.*+?^${}()|[\]\\]/g,'\\$&'):'';let s=norm(String(text||''));
  if(own)s=s.replace(new RegExp('(?<=(?:^|\\. |\\) |Attach |[Dd]iscard |Pokémon |that |[Ii]f |[Ww]hen |by |, |While |to |of |Play |choose |long as |played ))'+own+'(?! cards?\\b)(?=[ .,])','g'),'this card');
  for(const [a,b] of [...oldWording.all,...(oldWording[kind]||oldWording.other)])s=s.replace(a,b);
  return s.replace(/\s+/g,' ').trim();
}
// Coleções antigas vêm sem dizer se é Estádio, Ferramenta ou Apoiador: o próprio texto diz.
const oldKind=t=>/stays in play when you play it|another Stadium card/.test(t)?'Stadium':/doesn't (?:already )?have a Pok.mon Tool/.test(t)?'Tool':/only one Supporter/i.test(t)?'Supporter':'';
function parseStadiumBase(text){
  if(/^Once during each player's turn/i.test(text))text=text.replace(/(?<=turn, )(?:that player|they)|(?<=, )(?:that player|they)(?= may)/i,'that player').replace(/^(Once during each player's turn, )(.*)$/is,(_,a,b)=>a+yours(b).replace(/\byou may/,'that player may'));
  const list=sentences(norm(text).replace(/^This Stadium stays in play .+?\. ?/i,'').replace(/ ?\(?(?:When this card leaves play, (?:each player|both players)|If a player no longer has any [^.,]+ in play, that player) discards? (?:Benched )?Pokémon [^.]+\.(?: The owner of this card discards first\.)?\)?/gi,'').trim());if(!list.length)return null;
  if(/^Choose which way this card faces before you play it\.$/i.test(list[0])){
    // Carta virada: cada metade vale para um dos lados da mesa (face 0 = quem ficou com o primeiro efeito).
    const auras=[];for(let k=1;k<list.length;k++){const n=list[k].match(/^This ↓ player can't have more than (\d) Benched Pokémon\.$/i);if(n){auras.push({type:'bench',n:+n[1],face:2-k});continue;}
      const l=staticOf(cap(list[k].replace(/This ↓ player's/i,'Your').replace(/(?<=of |by )Your/,'your')));if(!l)return null;auras.push(...l.map(e=>({...e,face:k-1})));}
    return {stadium:true,faces:true,auras};
  }
  const often=/^As often as they like during their turn, /i.test(list[0]);if(often)list[0]=list[0].replace(/^As often as they like during their turn, /i,"Once during each player's turn, ");
  const m=list[0].match(/^Once during each player's turn, (?:(?:if|when) (.+?), )?(?:that player|they) may (.+)$/i);
  if(m){
    const rest=[m[2],...list.slice(1)].map(yours),cond=m[1]&&conditionOf(yours(m[1]));if(m[1]&&!cond)return null;
    const must=rest.length&&rest[0].match(/^(.+?) in order to (.+)$/i),ops=readOps(rest.map(cap));if(!ops)return null;
    return {stadium:true,often,auras:[],run:x=>exec(ops,x),can:x=>(!cond||cond(x))&&usable(ops,x),want:x=>valueOf(ops,x)>4};
  }
  const auras=[],whole=list.length>1&&!list.every(s=>staticOf(s))&&staticOf(list.join(' '));if(whole)return {stadium:true,auras:whole};
  for(const s of list){const t=s.replace(/^(.*?) «both» (recovers? from all Special Conditions and )/i,'$1 «both» $2');
    const l=staticOf(t);if(!l)return null;auras.push(...l);}
  return {stadium:true,auras};
}
const stadiumContext=i=>contextOf(i,S.ps[i].b[0],{src:'trainer',loose:true,used:false,c:{n:S.stadium},use(){this.used=true;S.ps[i].stadiumUse=S.ps[i].turn;log(names[i]+' usou o Estádio '+show(S.stadium)+'.');}});
const canStadium=i=>{const s=trainerSim[S.stadium];return !!s?.run&&!!s.stadium&&(s.often||S.ps[i].stadiumUse!==S.ps[i].turn)&&s.can(stadiumContext(i));};
function useStadium(i){const x=stadiumContext(i);play(i,trainerSim[S.stadium].run(x),()=>settled(i));}
// ---- Treinadores ----
const cardAttacks=c=>c&&(customCards[c.n]?.att||[])||[];
// Fóssil: Item que entra em jogo como Pokémon Básico.
function parseFossil(text,hp){
  if(hp&&/^Play .+? as if it were a Basic Pokémon\./i.test(text))return {fossil:hp,prize:/doesn't count as a Knocked Out/i.test(text)?0:1,can:x=>freeSlots(x.p)>0,want:x=>freeSlots(x.p)>1,run:function*(x){x.used=true;place(x.i,x.c,findSlot(x.p));}};
  const m=norm(text).match(/^Play this card as if it were a (\d+)-HP Basic (?:\{C\} )?Pokémon\. This card can't be affected by any Special Conditions and can't retreat\. At any time during your turn, you may discard this card from play\.$/i)
    ||norm(text).match(/(?:as if it were an? |as an? )(\d+)-HP Basic (?:\{C\} )?Pokémon(?:.*)$/i);
  return m&&{fossil:+m[1],prize:/doesn't count as a Knocked Out|can't take any Prize cards for it/i.test(text)?0:1,can:x=>freeSlots(x.p)>0,want:x=>freeSlots(x.p)>1,run:function*(x){x.used=true;place(x.i,x.c,findSlot(x.p));}};
}
function parseTrainerBase(text,kind,hp){
  if(/Basic (?:\{C\} |Colorless )?Pokémon/i.test(text)&&/Play this card as if it were|Play .+? as if it were/i.test(text))return parseFossil(text,hp);
  if(kind==='Estádio')return parseStadium(text);
  if(kind==='Ferramenta')return parseTool(text);
  let s=norm(text).replace(/^You (?:may|can) play only (?:1|one) Supporter card[^.]*\. ?/i,''),m;
  let list=sentences(s),can=[],cost=[],first=false,keep='';
  list=list.filter(z=>{
    if(m=z.match(/^You can (?:use|play) this card only if you (discard .+? from your hand|put .+? from your hand .+?)\.$/i)){const c=clause(cap(m[1].replace(/\bother cards?\b/i,w=>w)));if(!c){keep='x';return false;}cost.push({...c,cost:true});return false;}
    if(m=z.match(/^You can (?:use|play) this card only (?:if|when|during) (.+)\.$/i)){const f=/^it is the last card in your hand$/i.test(m[1])?x=>!handOf(x).length:/^you go second, and only during your first turn$|^your first turn$/i.test(m[1])?x=>S.first!==x.i&&x.p.turn===1:conditionOf(m[1]);if(!f)keep='x';else can.push(f);return false;}
    if(/^You can't use this card during your first turn.*\.$/i.test(z)){can.push(x=>x.p.turn>1);return false;}
    if(/^If you go first, you (?:may|can) (?:use|play) this card during your first turn\.$/i.test(z)){first=true;return false;}
    return true;
  });
  if(keep||!list.length)return null;
  let ops;
  if(m=list.join(' ').match(/^(.*?)Choose (?:1|one)(?: or both| of the following)?: ?(•.+)$/i)){
    const before=m[1].trim()?readOps(sentences(m[1].trim())):[],all=m[2].split('•').map(z=>z.trim()).filter(Boolean),sub=all.map(z=>readOps(sentences(z)));
    if(!before||!sub.every(Boolean))return null;ops=[...before,{options:sub,labels:all.map((z,k)=>optionLabel(z,k))}];
  }else ops=readOps(list);
  if(!ops)return null;
  const all=[...cost,...ops];
  return {first,ops:all,run:x=>exec(all,x),can:x=>can.every(f=>f(x))&&cost.every(o=>!o.need||!o.guess||o.guess(x)>=o.need)&&usable(ops,x),want:x=>valueOf(ops,x)-cost.length*8>4};
}
const optionLabel=(z,k)=>{const w=[[/^switch your/i,'Trocar o Pokémon ativo'],[/more damage/i,'Causar mais dano neste turno'],[/^draw/i,'Comprar cartas'],[/^heal/i,'Curar'],[/^discard/i,'Descartar'],[/^search/i,'Buscar no baralho'],[/opponent's/i,'Efeito no adversário']].find(([p])=>p.test(z));return (k+1)+'. '+(w?w[1]:'Efeito '+(k+1));};
const plainSup=(i,c)=>c.sup&&auras('supporterAs').some(({x})=>x.i!==i);
function playPlain(i,c){const p=S.ps[i];spend(p,c);log(names[i]+' usou '+show(c.n)+', que virou “Compre 3 cartas”.');draw(i,3);play(i,(function*(){})(),()=>settled(i));return true;}
function playTrainer(i,c){
  if(plainSup(i,c))return playPlain(i,c);
  const p=S.ps[i],sim=trainerSim[c.n],x=contextOf(i,p.b[0],{src:'trainer',loose:true,c,used:false,use(){this.used=true;spend(p,c);log(names[i]+' usou '+show(c.n)+'.');}});
  if(sim.can&&!sim.can(x)){if(!isBot(i)){log(show(c.n)+' não teria efeito agora.');render();}return false;}
  if(isBot(i)&&sim.want&&!sim.want(x))return false;
  play(i,(function*(){yield* sim.run(x);begin(x);yield* fillActive(x);})(),()=>settled(i));
  return x.used;
}
// ---- Checagem entre turnos ----
function* checkup(i){
  for(const p of S.ps){
    const b=p.b[0];if(!b)continue;
    if(auras('noStatus').some(({e,x})=>!e.kinds&&e.test(unitOf(b),x)))cure(b);
    for(const {e,x} of auras('noStatus'))if(e.kinds&&e.test(unitOf(b),x)){if(e.kinds.includes(b.cond))b.cond='';if(e.kinds.includes('Envenenado'))b.poison=0;if(e.kinds.includes('Queimado'))b.burn=false;}
    if(b.poison){b.dmg+=10*b.poison;log(show(b.c.n)+' está Envenenado: '+10*b.poison+' de dano.');}
    if(b.burn){const d=any('flame',b)?40:20;b.dmg+=d;const up=flip({i:S.ps.indexOf(p)});log(show(b.c.n)+' está Queimado: '+d+' de dano. Moeda: '+(up?'cara, curou':'coroa')+'.');if(up&&!any('ember',b))b.burn=false;}
    if(b.cond==='Adormecido'){const i2=S.ps.indexOf(p),up=flip({i:i2})&&(!any('deep',b)||flip({i:i2}));log(show(b.c.n)+' está Adormecido. Moeda: '+(up?'cara, acordou':'coroa')+'.');if(up)b.cond='';}
    if(b.cond==='Paralisado'&&p===S.ps[i]){b.cond='';log(show(b.c.n)+' não está mais Paralisado.');}
    const nap=b.mark?.nap;if(nap?.[1]===S.round)afflict(contextOf(1-S.ps.indexOf(p),S.ps[1-S.ps.indexOf(p)].b[0]),b,nap[0]);
    const doom=b.mark?.doom;if(doom?.[1]===S.round){b.dmg+=Math.min(doom[0],hpOf(b));log(show(b.c.n)+' sofreu o efeito marcado no turno anterior.');}
  }
  for(const {e,x} of auras('onCheckup'))if(!e.mine||x.i===i)yield* exec(e.ops,contextOf(x.i,x.b,{src:'ability',card:x.card,last:x.b?[unitOf(x.b)]:null}));
  const gone=S.ps.flatMap(p=>unitsOf(p,b=>b.mark?.vanish===S.round));
  for(const u of gone)leave(contextOf(1-u.i,S.ps[1-u.i].b[0]),u,'discard');
  if(gone.length)yield* fillActive(contextOf(i,S.ps[i].b[0]));
}
const benchSize=p=>{
  const less=auras('bench').filter(({e,x})=>e.side==='both'||S.ps[x.i]!==p).map(({e})=>e.n);if(less.length)return Math.min(5,...less);
  return Math.max(5,...auras('room').filter(({e,x})=>(e.side==='both'||S.ps[x.i]===p)&&(!e.f||p.b.some(b=>b&&e.f(b.c,b)))).map(({e})=>e.n));
};
const costOf=(b,at)=>{
  let c={...at.c};const i=sideOf(b),cheap=i>=0&&at.sim?.cheap?.(S.ps[i],i,b);if(cheap)c={...cheap};
  const seen=new Set();
  if(i>=0)for(const {e,x} of auras('cost'))if(e.test(unitOf(b),x)&&(!e.at||e.at===at.n)&&!(e.once&&seen.has(e.once))){
    if(e.once)seen.add(e.once);
    if(e.fixed)c={...e.fixed};else if(e.all)c={};else{const k=e.t||'C',n=value(e,x);c[k]=Math.max(0,(c[k]||0)+n);}
  }
  return c;
};
const canEnergy=(i,c,b)=>!auras('noEnergy').some(({e,x})=>e.test(unitOf(b),x)&&(!e.f||e.f(c)))&&!(c.special&&energyRule(c).only&&!energyRule(c).only(b.c,b));
// Paga o recuo: solta cartas até somar o custo.
// Quais energias pagam o recuo: nenhuma a mais do que o preciso, guardando as que os ataques usam.
function cheapest(b,n){
  if(n<=0||!b.en.length)return [];
  const units=b.en.map(e=>energyUnits(e,b).length),all=sum(units,u=>u);if(all<=n||b.en.length>12)return all<=n?[...b.en]:b.en.filter((e,k)=>sum(units.slice(0,k),u=>u)<n);
  let best=null,top=-Infinity;const full=b.en;
  for(let m=1;m<1<<full.length;m++){
    const on=full.map((_,k)=>m>>k&1),paid=units.reduce((s,u,k)=>s+(on[k]?u:0),0);
    if(paid<n||units.some((u,k)=>on[k]&&paid-u>=n))continue;
    b.en=full.filter((_,k)=>!on[k]);const score=1000*sum(b.c.att||[],a=>payable(b,a)?1:0)-10*paid-on.reduce((s,v)=>s+v,0);b.en=full;
    if(score>top){top=score;best=full.filter((_,k)=>on[k]);}
  }
  return best||[];
}
function payRetreat(p,b,n){const back=auras('refund').filter(({e,x})=>e.test(unitOf(b),x));for(const e of cheapest(b,n)){(back.some(({e:r})=>!r.basic||basicEnergy(e))?p.h:p.discard).push(take(b.en,e.id));}recycle();}
const trainerSim={};
// Ferramentas das cartas originais, pelo texto impresso.
Object.assign(toolFx,{
  'Rescue Board':parseTool("The Retreat Cost of the Pokémon this card is attached to is {C} less. If that Pokémon's remaining HP is 30 or less, it has no Retreat Cost."),
  'Punk Helmet':parseTool("If the {D} Pokémon this card is attached to is in the Active Spot and is damaged by an attack from your opponent's Pokémon (even if this Pokémon is Knocked Out), place 4 damage counters on the Attacking Pokémon.")
});
{
  const printed={charge:'Search your deck for up to 2 Basic Energy cards and attach them to 1 of your Pokémon. Then, shuffle your deck.',family:'Search your deck for up to 2 Basic Pokémon and put them onto your Bench. Then, shuffle your deck.'};
  for(const c of Object.values(db))for(const a of c.att||[])if(printed[a.fx]){const eff=printed[a.fx];Object.assign(a,{fx:'',dmg:String(a.d),eff,sim:parseAttack(eff,c.n)});}
  Object.assign(trainerSim,{
    'Glass Trumpet':parseTrainer('You can use this card only if you have any Tera Pokémon in play. Choose up to 2 of your Benched {C} Pokémon and attach a Basic Energy card from your discard pile to each of them.'),
    "Grimsley's Move":parseTrainer("Look at the top 7 cards of your deck and put a {D} Pokémon you find there onto your Bench. Shuffle the other cards and put them on the bottom of your deck. You can't use this card during your first turn."),
    'Crispin':parseTrainer('Search your deck for up to 2 Basic Energy cards of different types, reveal them, and put 1 of them into your hand. Attach the other to 1 of your Pokémon. Then, shuffle your deck.')
  });
}
// O NPC continua com a estratégia própria nestas.
const npcOwn=new Set(['Glass Trumpet',"Grimsley's Move",'Crispin']);
// Pokémon EX (maiúsculo) é outra categoria que Pokémon ex: só o hífen muda.
const sameEX=name=>name.replace(/-EX$/,' EX');
function registerCard(raw){
  const c={...raw,n:cleanCardText(raw.n)};
  if(!c.n)throw new Error('A carta precisa de um nome.');
  if(builtinNames.has(c.n))throw new Error('“'+c.n+'” já existe no jogo. Use outro nome.');
  const type=t=>Object.hasOwn(color,t)&&t!=='Treinador'?t:'';
  const own=c.name||c.n,attackOf=x=>({n:cleanCardText(x.n),c:Object.fromEntries(Object.entries(x.c||{}).filter(([t,n])=>(t==='C'||type(t))&&n>0)),d:Number(x.d)||0,
    fx:Object.hasOwn(attackText,x.fx)?x.fx:'',dmg:cleanCardText(x.dmg??x.d),eff:String(x.eff||''),sim:x.fx?null:parseAttack(x.eff,own)});
  if(c.k==='T'){
    c.att=(c.att||[]).map(attackOf);
    trainerText[c.n]=String(c.text||'Sem efeito descrito.');
    const sim=trainerSim[c.n]=parseTrainer(c.text||'',c.kind,c.h)||parseTrainer(trainerPlain(c.text,own,({'Estádio':'Stadium','Ferramenta':'Tool'})[c.kind]),c.kind,c.h);
    if(sim?.fossil)sim.unit={k:'P',h:sim.fossil,t:'Incolor',stage:0,prev:'',prize:sim.prize,att:c.att,ability:cleanCardText(c.ability),abilityText:String(c.abilityText||''),abil:parseAbility(c.abilityText,own),weak:'',ret:0,fossil:true};
    if(c.kind==='Ferramenta')toolFx[c.n]=sim;
    for(const [list,on] of [[supporters,c.kind==='Apoiador'],[toolsInGame,c.kind==='Ferramenta'],[stadiums,c.kind==='Estádio']])
      if(on&&!list.includes(c.n))list.push(c.n);
  }else if(c.k==='E'){
    db[c.n]={n:c.n,k:'E',t:type(c.t)||'Incolor',special:true,text:String(c.text||''),base:own};
  }else{
    p(c.n,Math.max(10,Number(c.h)||10),type(c.t)||'Incolor',[0,1,2].includes(c.stage)?c.stage:0,(/^M /.test(own)?cleanCardText(c.prev).replace(/-ex$/,'-EX'):cleanCardText(c.prev)).replace(/-EX$/,' EX'),[1,2,3].includes(c.prize)?c.prize:1,
      (c.att||[]).map(attackOf),
      cleanCardText(c.ability),type(c.weak),Math.max(0,Number(c.ret)||0));
    Object.assign(db[c.n],{base:sameEX(cleanCardText(c.base)||c.n),basic:cleanCardText(c.basic),abilityText:String(c.abilityText||''),abil:parseAbility(c.abilityText,cleanCardText(c.base)||c.n),...(type(c.resist)&&{resist:c.resist}),...(c.tera&&{tera:true})});
  }
  if(c.img)cardImages[c.n]={get small(){return c.img();},edition:c.edition};
  customCards[c.n]=c;
  if(!catalogNames.includes(c.n)){catalogNames.push(c.n);catalogNames.sort((a,b)=>a.localeCompare(b,'pt-BR'));}
  cardAliases.set(normalizeCardName(c.n),c.n);
  return c.n;
}
function unsimulated(key){
  key=baseOf(key);
  if(!Object.hasOwn(customCards,key))return [];
  const c=catalogCard(key);
  const idle=(list)=>list.filter(a=>a.eff&&!a.sim&&!a.fx).map(a=>show(a.n)+': '+pt(a.eff)),still=abil=>customCards[key].abilityText&&!abil?[show(customCards[key].ability)+': '+pt(customCards[key].abilityText)]:[];
  if(c.k==='T')return [...(trainerSim[key]?[]:[pt(trainerText[key])]),...still(trainerSim[key]?.unit?.abil),...idle(customCards[key].att)];
  if(c.k==='E'){energyRule(c);return c.text&&(!energyMemo.get(c.n)||energyMemo.get(c.n).part)?[pt(c.text)]:[];}
  return [...still(c.abil),...idle(c.att)];
}
const searchKey=name=>normalizeCardName(name).replace(/-/g,' ');
let library;
function allCards(){
  if(!library){
    const block=document.getElementById('card-data');
    library=(window.cartasProntas||JSON.parse(block.textContent)).map(c=>({...c,...(c.category==='Trainer'&&!c.trainerType&&oldKind(c.effect||'')&&{trainerType:oldKind(c.effect)}),...(c.trainerType!=='Tool'&&/That Pok.mon may use this card.s attack instead of its own/.test(c.effect||'')&&{trainerType:'Tool'}),...CONSERTOS[c.id],key:searchKey(c.name),ptKey:searchKey(c.pt||oldName(c.name)),seen:searchKey(oldName(c.name))}));
    window.cartasProntas=null;block?.remove();
  }
  return library;
}
let ordered;
function sortedCards(){
  if(!ordered){
    const byNumber=new Intl.Collator('en',{numeric:true}).compare,order=c=>sets.get(setOf(c)).order;
    ordered=allCards().filter(c=>c.pic!==undefined).map(c=>({c,o:order(c),n:String(c.localId)})).sort((a,b)=>b.o-a.o||byNumber(a.n,b.n)).map(x=>x.c);
  }
  return ordered;
}
const sets=new Map(JSON.parse(document.getElementById('card-sets').textContent).map(([id,name],order)=>[id,{name,order}]));
const setOf=c=>c.id.slice(0,c.id.lastIndexOf('-'));
const editionOf=c=>sets.get(setOf(c)).name+' · '+c.localId;
const packs={};
let waiting=false;
function picture(c){
  if(c.pic===undefined)return '';
  const set=setOf(c);
  return 'img/'+set+'/'+c.pic+'.avif';
}
(f=>f())(()=>{
  if(waiting){const filter=document.getElementById('gallery-filter');if(filter)filter.dispatchEvent(new Event('change'));else if(!root.querySelector('.deck-editor'))render();}
  (window.requestIdleCallback||setTimeout)(()=>sortedCards());
});
const seriesRank=c=>{const i=['me','sv','swsh','sm','xy','bw'].findIndex(s=>new RegExp('^'+s+'\\d').test(c.id));return (c.pic===undefined?100:0)+(i<0?50:i);};
const byRank=(a,b)=>seriesRank(a)-seriesRank(b);
const localNumber=value=>String(value).toLowerCase().replace(/^0+(?=\d)/,'');
// Devolve o nome da carta no jogo. Se ela ainda não entrou, traz do catálogo.
let ptAliases=false;
function findCardKey(text){
  if(!ptAliases){ptAliases=true;for(const name of builtinNames){const alias=normalizeCardName(oldName(name));if(!cardAliases.has(alias))cardAliases.set(alias,name);}}
  const ready=cardAliases.get(normalizeCardName(text));
  if(ready)return ready;
  const key=bringCard(text);
  cardAliases.set(normalizeCardName(text),key);
  return key;
}
function bringCard(text){
  const byId=text.match(/^(.*?)\s*[[(]([a-z0-9.]+(?:-[\w.?!+%]+)+)[\])]$/);
  const bySet=text.match(/^(.+?)\s+[[(]?([A-Z0-9-]{2,7})[\])]?\s+#?([A-Za-z]*\d+[a-z]?)$/);
  const pinned=byId||(bySet&&setCodes[bySet[2]]?bySet:null);
  const name=pinned?pinned[1]:text;
  const known=cardAliases.get(normalizeCardName(name));
  const wanted=searchKey(name),cards=allCards();
  // Master Ball e outras existem com e sem ACE SPEC: nesses nomes a edição importa.
  const mixed=known&&!builtinNames.has(known)&&cards.some(c=>c.ace&&c.key===wanted);
  if(known&&!pinned)return known;
  const plainId=id=>id.replace(/-0+(?=\d)/,'-');
  if(byId&&!cards.some(c=>c.id===byId[2])){const same=cards.find(c=>plainId(c.id)===plainId(byId[2]));if(same)byId[2]=same.id;}
  let options=byId?cards.filter(c=>c.id===byId[2]):[];
  if(!options.length)options=cards.filter(c=>c.key===wanted);
  if(!options.length)options=cards.filter(c=>c.ptKey===wanted||c.seen===wanted);
  if(!options.length){
    const near=[...new Set(cards.filter(c=>wanted.length>2&&c.key.includes(wanted)).map(c=>c.name))].slice(0,3);
    throw new Error('“'+text+'” não está no catálogo.'+(near.length?' Parecidas: '+near.join(', ')+'.':''));
  }
  options.sort(byRank);
  const pick=pinned&&options.find(c=>byId?c.id===byId[2]:setCodes[bySet[2]].some(set=>c.id.startsWith(set+'-'))&&localNumber(c.localId)===localNumber(bySet[3]));
  if(known&&!pick)return known;
  const card=pick||options[0],edition=editionOf(card);
  // Metal e Darkness Energy existem como básica e como especial: a especial é outra carta.
  const apart=card.category==='Energy'&&!!card.effect&&catalogCard(known)?.k==='E'&&!catalogCard(known).special;
  if(known&&catalogCard(known).k!=='P'&&!mixed&&!apart){
    if(card.pic===undefined||cardImages[known]?.edition===edition)return known;
    const key=card.name+' ('+card.id+')';
    skins[key]={base:known,name:card.name,tcg:card.id};
    cardImages[key]={get small(){return picture(card);},edition};
    return key;
  }
  const same=Object.values(customCards).find(c=>c.tcg===card.id)?.n||Object.keys(db).find(key=>builtinNames.has(key)&&cardImages[key]?.edition===edition);
  if(same)return same;
  const record={n:card.name,name:card.name,tcg:card.id,img:card.pic!==undefined&&(()=>picture(card)),edition,ace:card.ace};
  if(card.category==='Trainer')Object.assign(record,{k:'T',kind:({Supporter:'Apoiador',Tool:'Ferramenta',Stadium:'Estádio'})[card.trainerType]||'Item',text:card.effect,h:card.hp,att:pokemonRecord(card).att,ability:card.abilities?.[0]?.name||'',abilityText:card.abilities?.[0]?.effect||''});
  else if(card.category==='Energy')Object.assign(record,{k:'E',t:'Incolor',text:card.effect});
  else{
    Object.assign(record,pokemonRecord(card));
    if(record.stage&&!record.prev)record.prev=cards.find(c=>c.key===card.key&&c.evolveFrom)?.evolveFrom||'';
    if(!record.prev)record.stage=0;
    // Cartas GX vêm sem estágio no catálogo: se a anterior também evolui de outra, esta é de Estágio 2.
    if(record.stage===2||record.stage&&(!card.stage||origins[card.id])){
      const prevKey=searchKey(record.prev);
      record.basic=cards.filter(c=>c.key===prevKey&&c.evolveFrom).sort(byRank)[0]?.evolveFrom||'';
      if(record.basic)record.stage=2;
    }
  }
  if(cardAliases.has(normalizeCardName(record.n)))record.n+=' ('+card.id+')';
  return registerCard(record);
}
// Cartas que a base traz com um dado trocado ou faltando.
const CONSERTOS={...Object.fromEntries(['me06-080','me06-115'].map(id=>[id,{abilities:[],attacks:[{name:'Bouncy-Bounce Charge',cost:[],effect:'Search your deck for an Energy card and attach it to 1 of your Benched Pokémon. Then, shuffle your deck.'}]}])),'swsh9tg-TG27':{effect:'You can play this card only when it is the last card in your hand. Put a Rapid Strike Pokémon from your discard pile onto your Bench. If you do, draw 5 cards.'},'swsh9tg-TG28':{effect:'You can play this card only when it is the last card in your hand. Search your deck for a Single Strike Pokémon and put it onto your Bench. Then, shuffle your deck. If you searched your deck in this way, draw 5 cards.'},'ecard1-139':{trainerType:'Item'},'ex11-98':{trainerType:'Item'},'bw10-92':{effect:'The Genesect-EX this card is attached to can use the attack on this card.',attacks:[{name:'G Booster',cost:['Grass','Colorless','Colorless'],damage:200,effect:"Discard 2 Energy attached to this Pokémon. This attack's damage isn't affected by any effects on the Defending Pokémon."}]},'bw10-93':{effect:'The Genesect-EX this card is attached to can use the attack on this card.',attacks:[{name:'G Scope',cost:['Grass','Colorless','Colorless'],effect:"This attack does 100 damage to 1 of your opponent's Benched Pokémon. (Don't apply Weakness and Resistance for Benched Pokémon.)"}]}};
const origins=Object.fromEntries(Object.entries({"Team Aqua's Cacnea":"ex4-1","Team Aqua's Corphish":"ex4-2 ex4-14","Team Aqua's Electrike":"ex4-4 ex4-29","Team Aqua's Chinchou":"ex4-28","Team Magma's Houndour":"ex4-10 ex4-34","Team Magma's Rhyhorn":"ex4-11 ex4-22","Lileep":"ex4-90","Grovyle":"ex4-93","Bulbasaur":"bog-6","Dark Ivysaur":"bog-7","Lt. Surge's Magnemite":"gym1-8","Dark Pupitar":"30th-c-006","Mysterious Fossil":"neo4-37 base3-1 base3-16 base3-50 base3-52 ecard3-1 ecard3-37 ecard3-41 lc-48 lc-57 neo2-56 neo2-60 neo3-15","Pikachu":"ex4-13 bwp-BW78","Nidoran♀":"ex15-34","Nidoran♂":"ex15-35","Flaaffy":"ex3-89","Dragonair":"ex3-90","Graveler":"ex3-91","Seadra":"ex3-92","Slugma":"ex3-95","Grimer":"ex3-96","Gardevoir EX":"30th-c-023","Charmeleon":"sm3-150 smp-SM226","Meltan":"smp-SM181","Meowth":"smp-SM182","Wartortle":"smp-SM189","Misdreavus":"smp-SM222","Alolan Sandshrew":"smp-SM236","Eevee":"smp-SM237 smp-SM238","Tirtouga":"smp-SM239","Root Fossil Lileep":"bw10-3","Cover Fossil":"bw3-25 bw10-27","Plume Fossil":"bw10-53 bw3-66","Old Amber Aerodactyl":"bw5-53","Claw Fossil Anorith":"xy11-56"}).flatMap(([prev,ids])=>ids.split(' ').map(id=>[id,prev])));
const teraIds=new Set('me02.5-038 me02.5-057 me02.5-073 me02.5-121 me02.5-160 me02.5-179 me02.5-277 sv01-032 sv01-045 sv01-224 sv01-225 sv02-005 sv02-086 sv02-093 sv02-230 sv02-238 sv02-239 sv03-042 sv03-066 sv03-096 sv03-125 sv03-159 sv03-179 sv03-210 sv03-211 sv03-212 sv03-215 sv03-222 sv03-223 sv03-228 sv04-003 sv04-038 sv04-046 sv04-058 sv04-098 sv04-100 sv04-137 sv04-217 sv04-219 sv04-220 sv04-226 sv04-227 sv04-245 sv04-260 sv04.5-002 sv04.5-006 sv04.5-054 sv04.5-212 sv04.5-214 sv04.5-234 sv05-060 sv05-108 sv05-190 sv05-194 sv06-025 sv06-029 sv06-040 sv06-064 sv06-106 sv06-112 sv06-130 sv06-190 sv06-191 sv06-192 sv06-194 sv06-198 sv06-199 sv06-200 sv06-211 sv06-212 sv06-213 sv06-214 sv06-215 sv06-221 sv06.5-015 sv06.5-081 sv07-028 sv07-032 sv07-051 sv07-128 sv07-157 sv07-158 sv07-159 sv07-168 sv07-170 sv07-173 sv08-036 sv08-057 sv08-086 sv08-091 sv08-106 sv08-119 sv08-133 sv08-142 sv08-159 sv08-219 sv08-221 sv08-222 sv08-223 sv08-225 sv08-226 sv08-228 sv08-238 sv08-240 sv08-242 sv08-247 sv08-248 sv08.5-006 sv08.5-012 sv08.5-014 sv08.5-017 sv08.5-023 sv08.5-026 sv08.5-027 sv08.5-028 sv08.5-030 sv08.5-034 sv08.5-041 sv08.5-058 sv08.5-060 sv08.5-073 sv08.5-075 sv08.5-092 sv08.5-144 sv08.5-145 sv08.5-146 sv08.5-147 sv08.5-148 sv08.5-149 sv08.5-150 sv08.5-152 sv08.5-153 sv08.5-155 sv08.5-156 sv08.5-160 sv08.5-161 sv08.5-165 sv08.5-167 sv08.5-169 sv08.5-177 sv08.5-179 sv08.5-180 svp-056 svp-074 svp-163 svp-164 svp-165 svp-166 svp-174 svp-175 svp-176 svp-196'.split(' '));
function pokemonRecord(card){
  const n=card.name;
  const stage={Basic:0,Stage1:1,Stage2:2,VMAX:1,VSTAR:1,BREAK:1,MEGA:1,RESTORED:1,'LEVEL-UP':1}[origins[card.id]&&card.stage!=='Stage2'?'Stage1':card.stage]??(card.stage?0:card.evolveFrom||/^M .+EX$/.test(n)?1:0);
  const stripped=n.replace(/ (VMAX|VSTAR)$/,' V').replace(/ (BREAK|LV\.X)$/,'').replace(/^M (.+EX)$/,'$1');
  const prev=stage?origins[card.id]||card.evolveFrom||(stripped!==n||card.stage==='LEVEL-UP'?stripped:''):'';
  const prize=/( VMAX| V-UNION)$|^Mega .* ex$| & .*GX$/.test(n)?3:/[ -](ex|EX|GX|V|VSTAR)( δ)?$/.test(n)?2:1;
  const att=(card.attacks||[]).map(a=>{
    const c={};
    for(const t of a.cost||[]){const type=t==='Colorless'?'C':typeFromEnglish[t];if(type)c[type]=(c[type]||0)+1;}
    return {n:a.name||'Ataque',c,d:parseInt(a.damage)||0,dmg:String(a.damage??0),eff:a.effect||'',fx:''};
  });
  const ability=card.abilities?.[0];
  const result={k:'P',h:card.hp,t:typeFromEnglish[card.types?.[0]],stage,prev,prize,att,ability:ability?.name||'',abilityText:ability?.effect||'',
    weak:typeFromEnglish[card.weaknesses?.[0]?.type]||'',resist:typeFromEnglish[card.resistances?.[0]?.type]||'',ret:card.retreat||0,base:n};
  // Outra arte de uma carta que o jogo já simula herda as regras prontas.
  const twin=Object.entries(db).find(([key,x])=>builtinNames.has(key)&&x.k==='P'&&key.startsWith(n)&&x.h===card.hp&&x.att.map(a=>a.n).join()===att.map(a=>a.n).join());
  if(twin)Object.assign(result,{att:twin[1].att.map(a=>({...a})),ability:twin[1].ability,abilityText:''});
  if(teraIds.has(card.id)||twin?.[1].tera)result.tera=true;
  return result;
}
// ---- Regras de construção ----
const builtinAce=['Max Rod','Sparkling Crystal'];
const isAce=key=>builtinAce.includes(baseOf(key))||!!customCards[baseOf(key)]?.ace;
// O limite vale para o nome impresso: as duas artes de Charizard ex contam juntas.
const printedName=key=>(customCards[baseOf(key)]?.name??baseOf(key).replace(/ (SIR|dourado|comum|promocional|\(PFL\))$/,'')).replace(/[’‘]/g,"'");
function deckProblems(list){
  const copies={},ace=[],radiant=[];
  for(const [key,n] of Object.entries(list)){
    if(energyTypes.includes(baseOf(key)))continue;
    const name=printedName(key);
    copies[name]=(copies[name]||0)+n;
    if(isAce(key))ace.push(n+' '+name);
    if(name.startsWith('Radiant '))radiant.push(n+' '+name);
  }
  const total=cards=>cards.reduce((sum,x)=>sum+parseInt(x),0);
  return [
    ...Object.entries(copies).filter(([name,n])=>n>(name.endsWith('◇')?1:4)).map(([name,n])=>name+': '+n+' cópias, o máximo é '+(name.endsWith('◇')?1:4)+'.'),
    ...(total(ace)>1?['Só 1 carta ACE SPEC por baralho. Há '+total(ace)+': '+ace.join(', ')+'.']:[]),
    ...(total(radiant)>1?['Só 1 Pokémon Radiante por baralho. Há '+total(radiant)+': '+radiant.join(', ')+'.']:[])
  ];
}
function deckErrors(list,unknown=0){
  const cards=Object.entries(list),total=cards.reduce((sum,[,n])=>sum+n,unknown);
  return [...(unknown?[unknown+' carta(s) não reconhecida(s) na lista.']:[]),...deckProblems(list),
    ...(cards.some(([key])=>catalogCard(key).k==='P'&&!catalogCard(key).stage)?[]:['Falta um Pokémon Básico.']),
    ...(total<60?[total===59?'Falta 1 carta.':'Faltam '+(60-total)+' cartas.']:total>60?['Há '+(total-60)+(total===61?' carta':' cartas')+' a mais.']:[])];
}
function deckSummaryHTML(list,unknown){
  const counts={P:0,T:0,E:0};
  let ace=0;
  for(const [key,n] of Object.entries(list)){
    const c=catalogCard(key);
    counts[c.k]+=n;
    if(isAce(key))ace+=n;
  }
  const total=counts.P+counts.T+counts.E+unknown;
  const problems=deckErrors(list,unknown);
  const row=(label,value)=>'<div><dt>'+label+'</dt><dd>'+value+'</dd></div>';
  return '<p class="deck-total'+(total>60?' over':'')+'"><strong>'+total+'</strong>/60 cartas</p><div class="deck-bar"><i style="width:'+Math.min(100,total/.6)+'%"></i></div>'
    +'<dl>'+row('Pokémon',counts.P)+row('Treinadores',counts.T)+row('Energias',counts.E)+row('ACE SPEC',ace+'/1')+'</dl>'
    +(problems.length?'<ul class="deck-problems">'+problems.map(x=>'<li>'+escapeCardText(x)+'</li>').join('')+'</ul>':'<p class="deck-valid">Baralho válido.</p>');
}
const cardFilters=[['Todas as cartas',''],['Pokémon','category:Pokemon'],...Object.entries(typeFromEnglish).map(([english,type])=>['Pokémon · '+type,'types:'+english]),
  ['Treinadores','category:Trainer'],['Apoiadores','trainerType:Supporter'],['Itens','trainerType:Item'],['Ferramentas','trainerType:Tool'],['Estádios','trainerType:Stadium'],['Energias','category:Energy']];
const shownSets=()=>new Set(sortedCards().map(setOf));
const galleryHTML=(have=shownSets())=>'<h3>Escolha as cartas</h3><div class="gallery-filters"><div><label for="gallery-search">Buscar pelo nome</label><input id="gallery-search" type="search" placeholder="Pikachu" autocomplete="off"></div>'
  +'<div><label for="gallery-filter">Tipo de carta</label><select id="gallery-filter">'+cardFilters.map(([label,query])=>'<option value="'+query+'">'+label+'</option>').join('')+'</select></div>'
  +'<div><label for="gallery-set">Coleção</label><select id="gallery-set"><option value="">Todas as coleções</option>'+[...sets].reverse().filter(([id])=>have.has(id)).map(([id,{name}])=>'<option value="'+id+'">'+escapeCardText(name)+'</option>').join('')+'</select></div></div>'
  +'<p id="gallery-status" role="status"></p>'+leftOutHTML()+'<ul class="gallery" id="gallery"></ul>';
const leftOutHTML=()=>{const out=allCards().filter(c=>c.pic===undefined);return !out.length?'':'<details class="left-out"><summary>Ver cartas que não existem no jogo ('+out.length+')</summary><p class="muted">Ficaram de fora porque nenhuma fonte tem a foto delas.</p><ul>'+out.map(c=>'<li>'+escapeCardText(c.pt||c.name)+' <span class="muted">'+escapeCardText(editionOf(c))+'</span></li>').join('')+'</ul></details>';};
// Liga a galeria à lista em texto: clicar numa carta soma uma cópia na linha dela.
function setupGallery(block){
  const $=id=>document.getElementById(id);
  const search=$('gallery-search'),filter=$('gallery-filter'),setPicker=$('gallery-set'),status=$('gallery-status'),grid=$('gallery');
  const page=60;
  const nearEnd=new IntersectionObserver(entries=>{if(entries.some(x=>x.isIntersecting))showMore();},{root:grid,rootMargin:'900px'});
  let found=[],shown=0,timer;
  const deckLines=()=>block.value.split(/\r?\n/).map(raw=>{
    const m=deckLine(raw);
    if(!m)return {raw,n:0};
    let key;
    try{key=findCardKey(m[2]);}catch{}
    return {raw,n:Number(m[1]),name:m[2],key,id:m[2].match(/[[(]([^()[\]]+)[\])]$/)?.[1]};
  });
  const refOf=card=>card.id?card.name+' ('+card.id+')':card.name;
  function isLineOf({key,id},card){
    if(!card.id)return key===card.key;
    if(id===card.id)return true;
    if(!key)return false;
    return (customCards[key]||skins[key])?.tcg===card.id||cardImages[key]?.edition===editionOf(card)
      ||card.pic===undefined&&catalogCard(key).k!=='P'&&cardAliases.get(normalizeCardName(card.name))===key&&isAce(key)===!!card.ace;
  }
  function refresh(){
    const lines=deckLines().filter(x=>x.name),list={};
    let unknown=0;
    for(const {key,n} of lines)if(key)list[key]=(list[key]||0)+n;else unknown+=n;
    $('deck-summary').innerHTML=deckSummaryHTML(list,unknown);
    $('deck-cards').innerHTML=Object.entries(list).map(([key,n])=>{const c=catalogCard(key),name=escapeCardText(cardName(c));return '<li><button type="button" data-key="'+escapeCardText(key)+'" aria-label="Ver '+name+', '+n+' no baralho" title="'+name+'">'+cardArt(c)+'<b>'+n+'</b></button></li>';}).join('');
    for(const tile of grid.children){
      const n=lines.filter(x=>isLineOf(x,found[tile.dataset.k])).reduce((sum,x)=>sum+x.n,0);
      tile.classList.toggle('picked',n>0);
      tile.querySelector('.gallery-count').textContent=n?n+' no baralho':'';
      tile.querySelector('[data-step="-1"]').hidden=!n;
    }
  }
  function change(card,step){
    const lines=deckLines(),line=lines.find(x=>x.name&&isLineOf(x,card));
    if(line){line.n+=step;line.raw=line.n+' '+line.name;}
    else if(step>0)lines.push({raw:'1 '+refOf(card),n:1,name:card.name});
    block.value=lines.filter(x=>x!==line||x.n>0).map(x=>x.raw).join('\n');
    refresh();
  }
  // Motivo para não caber mais uma cópia, ou vazio se couber.
  function blocked(card){
    const list={};
    let total=0;
    for(const {key,n} of deckLines()){total+=n;if(key)list[key]=(list[key]||0)+n;}
    if(total>=60)return 'O baralho já tem 60 cartas.';
    const key=findCardKey(refOf(card)),now=deckProblems(list);
    list[key]=(list[key]||0)+1;
    const problem=deckProblems(list).find(x=>!now.includes(x));
    return !problem?'':/ACE SPEC/.test(problem)?'O baralho já tem uma ACE SPEC. Só pode 1.':/Radiante/.test(problem)?'O baralho já tem um Pokémon Radiante. Só pode 1.':'Você já tem o máximo: '+problem.match(/máximo é (\d)/)[1]+'.';
  }
  function inspect(card){
    openCardDetails(catalogCard(findCardKey(refOf(card))));
    cardDialogTitle.textContent=show(card.name);
    const draw=()=>{
      const lines=deckLines(),copies=lines.filter(x=>x.name&&isLineOf(x,card)).reduce((sum,x)=>sum+x.n,0),total=lines.reduce((sum,x)=>sum+x.n,0),reason=blocked(card);
      cardPick.innerHTML='<p class="pick-count" role="status"><strong>'+copies+'</strong> no baralho · '+total+'/60 cartas</p>'+(reason?'<p class="pick-reason">'+escapeCardText(reason)+'</p>':'')
        +'<div class="actions"><button type="button" data-pick="-1"'+(copies?'':' disabled')+'>Tirar uma</button> <button type="button" class="gold" data-pick="1"'+(reason?' disabled':'')+'>Colocar no baralho</button></div>';
    };
    cardPick.onclick=event=>{
      const step=Number(event.target.closest('[data-pick]')?.dataset.pick);
      if(!step||step>0&&blocked(card))return;
      change(card,step);draw();
      (cardPick.querySelector('[data-pick="'+step+'"]:not(:disabled)')||cardPick.querySelector('button:not(:disabled)')).focus();
    };
    draw();
  }
  function showMore(){
    const label=c=>show(c.name)+' · '+editionOf(c);
    grid.insertAdjacentHTML('beforeend',found.slice(shown,shown+page).map((c,i)=>{
      const name=escapeCardText(label(c)),url=imageLink(picture(c));
      return '<li data-k="'+(shown+i)+'"><button type="button" data-step="1" aria-label="Ver '+name+'" title="'+name+'"><span class="card-art-frame"><span class="symbol">'+escapeCardText(show(c.name))+'</span>'
        +(url?'<img class="card-art" decoding="async" alt="" src="'+url+'">':'')+'</span></button>'
        +'<span class="gallery-count"></span><button type="button" data-step="-1" aria-label="Tirar uma cópia de '+name+'" hidden>−1</button></li>';
    }).join(''));
    shown=Math.min(found.length,shown+page);
    nearEnd.disconnect();
    if(shown<found.length)nearEnd.observe(grid.lastElementChild);
    refresh();
  }
  function update(){
    const wanted=searchKey(search.value),[property,value]=filter.value.split(':');
    found=sortedCards().filter(c=>(c.key.includes(wanted)||c.ptKey.includes(wanted)||c.seen.includes(wanted))&&(!property||[].concat(c[property]).includes(value))&&(!setPicker.value||setOf(c)===setPicker.value));
    grid.replaceChildren();shown=0;
    status.textContent=found.length?found.length.toLocaleString('pt-BR')+' cartas. Clique em uma para ver e adicionar.':'Nenhuma carta com esse nome.';
    showMore();
  }
  grid.addEventListener('click',event=>{
    const button=event.target.closest('[data-step]');
    if(!button)return;
    const card=found[button.closest('li').dataset.k];
    if(button.dataset.step==='1')inspect(card);else change(card,-1);
  });
  // Carta do próprio baralho: abre a mesma janela, com tirar e colocar.
  $('deck-cards').addEventListener('click',event=>{
    const key=event.target.closest('[data-key]')?.dataset.key;
    if(!key)return;
    const id=(customCards[key]||skins[key])?.tcg,edition=cardImages[key]?.edition,card=allCards().find(c=>id?c.id===id:editionOf(c)===edition);
    inspect(card||{key,name:cardName(catalogCard(key))});
  });
  search.addEventListener('input',()=>{clearTimeout(timer);timer=setTimeout(update,250);});
  filter.addEventListener('change',update);
  setPicker.addEventListener('change',update);
  block.addEventListener('input',refresh);
  update();
  return refresh;
}
// Treinadores sem caso próprio no motor: aplica a regra reconhecida ou registra que o efeito ficou de fora.
function playOtherTrainer(p,c){
  const i=S.ps.indexOf(p),n=c.n,place_=stadiums.includes(n);
  if(!available(p,c)||isBot(i)&&!trainerSim[n])return false;
  // A carta fica em jogo (S.stadiumCard) e só vai ao descarte do dono quando o Estádio sai.
  if(place_){if(S.stadiumCard)S.ps[S.stadiumBy].discard.push(S.stadiumCard);p.stadiumTurn=p.turn;S.stadium=n;S.stadiumBy=S.stadiumUp=i;}
  spend(p,c);if(place_)S.stadiumCard=take(p.discard,c.id);log(names[i]+' usou '+show(n)+'.');
  if(!trainerSim[n])log('Efeito não simulado de '+show(n)+': '+pt(trainerText[n]));
  if(place_&&trainerSim[n]?.faces){play(i,(function*(){const x=contextOf(i,p.b[0],{src:'trainer',c}),k=yield* ask(x,askOption(show(n)+'. '+pt(trainerText[n]),['Primeiro efeito para mim','Segundo efeito para mim'],{pick:()=>0}));if(k===1)S.stadiumUp=1-i;log(show(n)+': '+names[S.stadiumUp]+' ficou com o primeiro efeito.');})(),()=>settled(i));return true;}
  flush(i);
  return true;
}
function searchSpec(c,p){
  const top=p.d.slice(0,7);
  return ({
    'Buddy-Buddy Poffin':{f:x=>x.k==='P'&&!x.stage&&x.h<=70,max:2,bench:true},
    'Great Ball':{f:x=>x.k==='P'&&top.includes(x),max:1},
    "Grimsley's Move":{f:x=>x.k==='P'&&x.t==='Sombrio'&&top.includes(x),max:1,bench:true},
    'Crispin':{f:basicEnergy,max:2}
  })[c.n];
}
// ---- Relatório por rodada ----
const unitText=b=>{
  const energy={};for(const e of b.en)energy[e.t]=(energy[e.t]||0)+1;
  const list=Object.entries(energy).map(([t,n])=>n+' '+t).join(', ');
  return show(b.c.n)+' ('+Math.max(0,hpOf(b)-b.dmg)+'/'+hpOf(b)+' PV'+(list?'; Energia: '+list:'')+(b.tool?'; '+show(b.tool.n):'')+')';
};
function turnSnapshot(){
  return {round:S.round,who:S.t,events:S.logs.slice(0,S.logs.length-S.mark).reverse().filter(x=>!/^Turno \d+ ·/.test(x)),
    stadium:S.stadium,sides:S.ps.map((p,i)=>names[i]+': ativo '+(p.b[0]?unitText(p.b[0]):'nenhum')+' | banco: '+(p.b.slice(1).filter(Boolean).map(unitText).join('; ')||'vazio')
      +' | prêmios restantes '+p.pr.length+' | mão '+p.h.length+' | baralho '+p.d.length+' | descarte '+p.discard.length)};
}
function closeTurn(){S.turns.push(turnSnapshot());S.mark=S.logs.length}
function matchReport(){
  const [ours,theirs]=S.ps;
  const sides=[0,1].map(i=>({deck:deckName(i),list:deckList(i)}));
  const missing=[...new Set(sides.flatMap(x=>Object.keys(x.list)))].flatMap(key=>unsimulated(key).map(text=>'- '+show(key)+' → '+text.replace(/\s+/g,' ')));
  return ['# Relatório da partida · Pokémon TCG','',
    'Registro completo gerado pelo minigame, em ordem cronológica. Use estes fatos como o que aconteceu na partida e não acrescente jogadas.','',
    '## Resultado',
    '- Partida: '+names[0]+' ('+sides[0].deck+') × '+names[1]+' ('+sides[1].deck+')',
    S.level?'- Dificuldade de '+names[1]+': '+cfg.level+' ('+traits.map((x,i)=>x+' '+S.level[i]+'%').join(', ')+')':'- Modo: '+cfg.level,
    '- Vencedor: '+(S.winner==='draw'?'empate':names[S.winner]),
    '- Motivo: '+S.reason,
    '- Rodadas: '+S.round+' · Quem começou: '+names[S.first],
    '- Prêmios conquistados: '+names[0]+' '+(6-ours.pr.length)+' × '+names[1]+' '+(6-theirs.pr.length),
    '- Nocautes: '+names[0]+' '+ours.ko+' × '+names[1]+' '+theirs.ko,
    '- Dano causado: '+names[0]+' '+ours.damage+' × '+names[1]+' '+theirs.damage,
    '- Turbo Animado: '+S.turbo,
    '- Auditoria: '+(audit(0)&&audit(1)?'60 cartas íntegras por lado':'verificar inventário'),'',
    ...[...S.turns,turnSnapshot()].flatMap(t=>['## '+(t.round?'Rodada '+t.round+' · vez de '+names[t.who]:'Preparação'),
      ...(t.events.length?t.events:['Sem jogadas.']).map(x=>'- '+x),'','Mesa no fim da '+(t.round?'rodada':'preparação')+':',...t.sides.map(x=>'- '+x),...(t.stadium?['- Estádio: '+t.stadium]:[]),'']),
    ...(missing.length?['## Efeitos que o jogo não simula','Estas cartas estavam nos baralhos, mas os textos abaixo não foram aplicados:',...missing,'']:[]),
    ...sides.flatMap((x,i)=>['## Baralho de '+names[i]+' · '+x.deck,...Object.entries(x.list).map(([key,n])=>'- '+n+' '+cardName(catalogCard(key))),''])
  ].join('\n').trim()+'\n';
}
// ---- Campanha: personagens, dificuldades e baralhos. O mesmo texto serve para guardar, importar e exportar ----
const campaignKey='pokemon-tcg-campanha-v1';
const cleanCampaign=()=>({levels:new Map(),decks:new Map(),characters:new Map(),player:''});
const copyCampaign=x=>({levels:new Map(x.levels),decks:new Map(x.decks),characters:new Map(x.characters),player:x.player});
const kinds={dificuldade:'levels',baralho:'decks',deck:'decks',personagem:'characters',npc:'characters'};
const cardLine=([key,count])=>{const c=customCards[key]||skins[key];return count+' '+(c?c.name+' ('+c.tcg+')':cardName(catalogCard(key)));};
const deckCards=list=>Object.entries(list).map(cardLine).join('\n');
const levelBlock=(name,values)=>['Tipo: Dificuldade','Nome: '+name,...traits.map((t,i)=>t+': '+values[i]+'%')].join('\n');
const deckBlock=(name,list)=>'Tipo: Baralho\nNome: '+name+'\n'+deckCards(list);
const characterBlock=(name,{deck,level},player)=>'Tipo: Personagem\nNome: '+name+(deck?'\nBaralho: '+deck:'')+'\nDificuldade: '+level+(player?'\nJogador: sim':'');
const exportCampaign=()=>[
  ...[...campaign.levels].map(([name,values])=>levelBlock(name,values)),
  ...[...campaign.decks].map(([name,list])=>deckBlock(name,list)),
  ...[...campaign.characters].map(([name,x])=>characterBlock(name,x,name===campaign.player))
].join('\n\n')+'\n';
function readCards(lines,errors){
  const list={};
  for(const [number,line] of lines){
    const match=deckLine(line);
    if(!match||Number(match[1])===0){errors.push('Linha '+number+': use quantidade e nome, como 4 Charmander.');continue;}
    try{const key=findCardKey(match[2]);list[key]=(list[key]||0)+Number(match[1]);}
    catch(error){errors.push('Linha '+number+': '+error.message);}
  }
  return list;
}
// Lê um ou vários blocos sobre uma cópia da campanha. Com qualquer erro, nada é aplicado.
function parseCampaign(text,base,strict=true){
  const draft=copyCampaign(base),errors=[],blocks=[],added=[];
  if(text.length>2e6)return {errors:['O texto passa de 2 milhões de caracteres.']};
  let block;
  const open=(type,line)=>{block={type,line,fields:new Map(),cards:[]};blocks.push(block);};
  text.split(/\r?\n/).forEach((raw,i)=>{
    const line=raw.trim();
    if(!line||line.startsWith('```')||deckHeading(line))return;
    const field=line.match(/^([^:\d][^:]*):(.*)$/);
    if(!field){
      if(block)block.cards.push([i+1,line]);
      else errors.push('Linha '+(i+1)+': comece com “Tipo: Baralho”, “Tipo: Personagem” ou “Tipo: Dificuldade”.');
      return;
    }
    const key=normalizeCardName(field[1].trim()).replace(/^deck$/,'baralho'),value=field[2].trim();
    if(key==='tipo'){open(normalizeCardName(value),i+1);return;}
    // Formato curto, sem Tipo: NPC, Baralho e as cartas no mesmo bloco.
    if(!block||key==='npc'&&block.type==='lista')open('lista',i+1);
    block.fields.set(key,value);
  });
  const nameOf=(b,key='nome')=>{
    const name=b.fields.get(key)||'';
    if(!name||name.length>80)errors.push('Linha '+b.line+': preencha “'+(key==='nome'?'Nome':key==='npc'?'NPC':'Baralho')+'” com até 80 caracteres.');
    return name;
  };
  const order=['dificuldade','baralho','deck','lista','personagem','npc'];
  for(const b of blocks)if(!order.includes(b.type))errors.push('Linha '+b.line+': o tipo precisa ser Baralho, Personagem ou Dificuldade.');
  for(const b of blocks.sort((x,y)=>order.indexOf(x.type)-order.indexOf(y.type))){
    if(b.type==='dificuldade'){
      const name=nameOf(b);
      draft.levels.set(name,traits.map(t=>{
        const value=(b.fields.get(normalizeCardName(t))||'').match(/^(\d{1,3})\s*%?$/)?.[1];
        if(value===undefined||value>100)errors.push((name||'Linha '+b.line)+': “'+t+'” precisa ser um número de 0 a 100.');
        return Number(value);
      }));
      added.push('dificuldade '+name);
    }else if(kinds[b.type]==='decks'||b.type==='lista'){
      const name=nameOf(b,b.type==='lista'?'baralho':'nome'),problems=[],list=readCards(b.cards,problems);
      const count=Object.values(list).reduce((sum,n)=>sum+n,0);
      if(count!==60)problems.push('tem '+count+' cartas reconhecidas e precisa de 60.');
      if(!Object.keys(list).some(key=>catalogCard(key).k==='P'&&!catalogCard(key).stage))problems.push('inclua pelo menos um Pokémon Básico.');
      if(strict)problems.push(...deckProblems(list));
      errors.push(...problems.map(x=>(name||'Baralho')+' · '+x));
      draft.decks.set(name,list);
      added.push('baralho '+name);
      if(b.type==='lista'&&b.fields.has('npc')){
        const who=nameOf(b,'npc');
        draft.characters.set(who,{deck:name,level:b.fields.get('dificuldade')||draft.characters.get(who)?.level||[...draft.levels.keys()][0]});
        added.push('personagem '+who);
      }
    }else if(kinds[b.type]==='characters'){
      const name=nameOf(b),old=draft.characters.get(name);
      draft.characters.set(name,{deck:b.fields.get('baralho')??old?.deck??'',level:b.fields.get('dificuldade')||old?.level||[...draft.levels.keys()][0]});
      const hero=b.fields.get('jogador')||'';if(/^s/i.test(hero))draft.player=name;else if(hero&&draft.player===name)draft.player='';
      added.push('personagem '+name);
    }
  }
  for(const [name,x] of draft.characters){
    if(x.deck&&!draft.decks.has(x.deck))errors.push(name+': o baralho “'+x.deck+'” não existe. Importe ou crie o baralho primeiro.');
    if(!draft.levels.has(x.level))errors.push(name+': a dificuldade “'+(x.level||'')+'” não existe.');
  }
  if(!blocks.length&&!errors.length)errors.push('Não há nada para importar.');
  return {errors,draft,added};
}
function useCampaign(next){
  campaign=next;
  if(!campaign.characters.has(campaign.player))campaign.player='';
  if(!campaign.characters.has(rival)||rival===campaign.player)rival=[...campaign.characters.keys()].find(x=>x!==campaign.player)||'';
}
function storeCampaign(){
  try{localStorage.setItem(kept?ownKey():campaignKey,exportCampaign());storageMessage='Salvo neste navegador.';if(kept)cloudSave(exportCampaign());}
  catch{storageMessage='Vale só nesta sessão, porque o navegador bloqueou o armazenamento. Use Importar e exportar para guardar uma cópia.';}
}
function loadCampaign(){
  try{
    const saved=localStorage.getItem(campaignKey),older=saved?null:localStorage.getItem(storageKey);
    if(!saved&&!older)return;
    const {errors,draft}=saved?parseCampaign(saved,cleanCampaign(),false):parseCampaign(JSON.parse(older).join('\n'),campaign,false);
    if(errors.length)throw new Error(errors[0]);
    useCampaign(draft);
  }catch{storageMessage='Não foi possível carregar a campanha salva. Ela continua guardada até você salvar algo novo.';}
}
// Grava um item editado. Trocar o nome leva junto quem usava o nome antigo.
function saveEntry(kind,oldName,name,text){
  if(name!==oldName&&campaign[kind].has(name))return ['Já existe “'+name+'”. Use outro nome.'];
  const base=copyCampaign(campaign);
  if(oldName&&name&&name!==oldName){
    base[kind]=new Map([...base[kind]].map(([key,x])=>[key===oldName?name:key,x]));
    const link={decks:'deck',levels:'level'}[kind];
    if(link)base.characters=new Map([...base.characters].map(([key,x])=>[key,x[link]===oldName?{...x,[link]:name}:x]));
    if(kind==='characters'&&base.player===oldName)base.player=name;
  }
  const {errors,draft}=parseCampaign(text,base);
  if(!errors.length){useCampaign(draft);storeCampaign();}
  return errors;
}
function removeEntry(kind,name){
  // Excluir o baralho ativo da pessoa ativa outro dela.
  if(kept){const hero=campaign.characters.get(campaign.player);if(hero.deck===name)campaign.characters.set(campaign.player,{...hero,deck:[...campaign.decks.keys()].find(x=>x!==name)||''});}
  const link={decks:'deck',levels:'level'}[kind];
  const users=link?[...campaign.characters].filter(([,x])=>x[link]===name).map(([key])=>key):[];
  if(users.length)return 'Em uso por '+users.join(', ')+'. Troque nesses personagens antes de excluir.';
  const next=copyCampaign(campaign);next[kind].delete(name);useCampaign(next);storeCampaign();
  return '';
}
const optionList=(names,chosen)=>[...names].map(x=>'<option'+(x===chosen?' selected':'')+'>'+escapeCardText(x)+'</option>').join('');
const pickerHTML=(kind,label,fresh,chosen)=>'<div class="pair"><div><label for="entry">'+label+'</label><select id="entry"><option value="">'+fresh+'</option>'+[...campaign[kind].keys()].map(x=>'<option value="'+escapeCardText(x)+'"'+(x===chosen?' selected':'')+'>'+escapeCardText(x)+'</option>').join('')+'</select></div>'
  +'<div><label for="entry-name">Nome</label><input id="entry-name" maxlength="80" value="'+escapeCardText(chosen||'')+'"></div></div>';
const editorTabs=[['decks','Baralhos'],['characters','Personagens'],['levels','Dificuldades'],['share','Importar e exportar']];
const importExample='Tipo: Dificuldade\nNome: Chefe final\n'+traits.map(t=>t+': 90%').join('\n')+'\n\nTipo: Baralho\nNome: Deck do chefe\n4 Charmander\n4 Pikachu ex SSP 57\n… até somar 60 cartas\n\nTipo: Personagem\nNome: Chefe\nBaralho: Deck do chefe\nDificuldade: Chefe final';
function openEditor(tab='decks',chosen,message=''){
  if(kept&&tab==='decks')chosen??=campaign.characters.get(campaign.player).deck;
  if(tab!=='share'&&chosen===undefined)chosen=(tab==='characters'&&rival)||[...campaign[tab].keys()][0]||'';
  root.innerHTML='<div class="head"><h2>'+(kept?'Meus baralhos':'Editar campanha')+'</h2><div class="actions">'+btn('Voltar','menu')+'</div></div>'
    +'<nav class="editor-tabs" aria-label="Partes da campanha">'+editorTabs.filter(([key])=>!kept||key==='decks'||key==='share').map(([key,label])=>'<button type="button" data-tab="'+key+'"'+(key===tab?' aria-current="page"':'')+'>'+label+'</button>').join('')+'</nav>'
    +'<div class="deck-editor'+(tab==='decks'?' with-summary':'')+'">'+({decks:deckForm,characters:characterForm,levels:levelForm,share:shareForm})[tab](chosen)+'</div>';
  const $=id=>document.getElementById(id),say=text=>{$('editor-feedback').textContent=text;};
  showAddress();
  root.querySelectorAll('[data-tab]').forEach(x=>x.addEventListener('click',()=>openEditor(x.dataset.tab)));
  $('entry')?.addEventListener('change',event=>openEditor(tab,event.target.value));
  say(message);
  const run=(name,action)=>root.querySelector('[data-act="'+name+'"]')?.addEventListener('click',action);
  run('entryDelete',event=>{const x=event.currentTarget;if(!x.dataset.sure){x.dataset.sure=1;x.textContent='Confirmar exclusão';setTimeout(()=>{x.textContent='Excluir';delete x.dataset.sure;},4000);return;}const problem=removeEntry(tab,chosen);if(problem)say(problem);else openEditor(tab,undefined,'Excluído.');});
  run('entrySave',()=>{
    const name=$('entry-name').value.trim();
    const text=tab==='decks'?'Tipo: Baralho\nNome: '+name+'\n'+$('deck-block').value
      :tab==='levels'?levelBlock(name,traits.map((_,i)=>$('trait-'+i).value))
      :characterBlock(name,{deck:$('character-deck').value,level:$('character-level').value},$('character-player').checked)+($('character-player').checked?'':'\nJogador: não');
    const errors=saveEntry(tab,chosen,name,text);
    if(kept&&!errors.length&&!campaign.characters.get(campaign.player).deck){campaign.characters.set(campaign.player,{...campaign.characters.get(campaign.player),deck:name});storeCampaign();}
    if(!errors.length&&tab==='decks')keep('pokemon-tcg-rascunho',null);
    if(errors.length)say(errors.join('\n'));else openEditor(tab,name,storageMessage);
  });
  const copy=async box=>{
    try{await navigator.clipboard.writeText(box.value);say('Texto copiado.');}
    catch{box.focus();box.select();say('Texto selecionado. Pressione Ctrl+C para copiar.');}
  };
  const draftKey='pokemon-tcg-rascunho';
  if(tab==='decks'){
    const box=$('deck-block'),label=$('entry-name'),first=box.value,shelf=kept?'meus':'campanha',old=stored(draftKey);
    if(old&&old.shelf===shelf&&old.chosen===(chosen||'')&&old.text!==first){box.value=old.text;if(old.name)label.value=old.name;say('Continuando de onde você parou. Falta salvar.');}
    const note=()=>{if(!box.isConnected)return clearInterval(watch_);const text=box.value;if(text!==note.last){if(note.last!==undefined)keep(draftKey,text===first?null:{shelf,chosen:chosen||'',name:label.value,text});note.last=text;}},watch_=setInterval(note,400);note();
    label.addEventListener('input',()=>{if(box.value!==first)keep(draftKey,{shelf,chosen:chosen||'',name:label.value,text:box.value});});
  }
  if(tab==='decks')setupGallery($('deck-block'));
  run('deckCopy',()=>copy($('deck-block')));
  root.querySelectorAll('input[type=range]').forEach(x=>x.addEventListener('input',()=>{x.nextElementSibling.textContent=x.value+'%';}));
  run('importFile',pickFile);
  run('shareImport',()=>askImport($('share-text').value));
  run('shareExport',()=>{$('share-text').closest('details').open=true;$('share-text').value=shareText();copy($('share-text'));});
  run('shareSave',()=>downloadText(kept?'meus-baralhos-pokemon-tcg.txt':'campanha-pokemon-tcg.txt',shareText()));
}
const shareText=()=>kept?[...campaign.decks].map(([name,list])=>deckBlock(name,list)).join('\n\n')+'\n':exportCampaign();
const formActions=chosen=>'<p class="deck-feedback" id="editor-feedback" role="status"></p><div class="actions">'+btn('Salvar','entrySave','','','gold')+(chosen?' '+btn('Excluir','entryDelete'):'');
function deckForm(chosen){
  const list=campaign.decks.get(chosen);
  return '<div class="deck-side"><aside class="deck-summary" id="deck-summary" aria-label="Composição do baralho" aria-live="polite"></aside>'+formActions(chosen)+'</div></div>'
    +'<div class="deck-main">'+pickerHTML('decks','Baralho','Novo baralho',chosen)+'<h3>Seu baralho</h3><ul class="deck-cards" id="deck-cards"></ul>'
    +'<details><summary>Editar a lista como texto</summary><label for="deck-block">Baralho em texto</label><p class="muted" id="deck-help">Uma carta por linha, com a quantidade antes do nome, em inglês ou português. Para escolher a edição, use código e número, como 4 Pikachu ex SSP 57.</p>'
    +'<textarea id="deck-block" rows="14" spellcheck="false" aria-describedby="deck-help">'+escapeCardText(list?deckCards(list):'')+'</textarea><div class="actions">'+btn('Copiar lista','deckCopy')+'</div></details>'+galleryHTML()+'</div>';
}
function characterForm(chosen){
  const x=campaign.characters.get(chosen)||{};
  return pickerHTML('characters','Personagem','Novo personagem',chosen)
    +'<div class="pair"><div><label for="character-deck">Baralho</label><select id="character-deck"><option value="">Sem baralho</option>'+optionList(campaign.decks.keys(),x.deck)+'</select></div>'
    +'<div><label for="character-level">Dificuldade, quando ele é o adversário</label><select id="character-level">'+optionList(campaign.levels.keys(),x.level)+'</select></div></div>'
    +'<label class="check"><input type="checkbox" id="character-player"'+(chosen&&chosen===campaign.player?' checked':'')+'> Este personagem sou eu (não aparece como adversário)</label>'+formActions(chosen)+'</div>';
}
function levelForm(chosen){
  const values=campaign.levels.get(chosen)||traits.map(()=>50);
  return pickerHTML('levels','Dificuldade','Nova dificuldade',chosen)
    +'<div class="traits">'+traits.map((t,i)=>'<div><label for="trait-'+i+'">'+t+'</label><div class="trait"><input type="range" min="0" max="100" step="5" id="trait-'+i+'" value="'+values[i]+'"><output for="trait-'+i+'">'+values[i]+'%</output></div></div>').join('')+'</div>'+formActions(chosen)+'</div>';
}
function shareForm(){
  return '<h3>Importar</h3><p class="muted">Escolha o arquivo da campanha ou arraste ele para cá.</p><div class="actions">'+btn('Escolher arquivo','importFile','','','gold')+'</div>'
    +'<details><summary>Colar texto em vez de arquivo</summary><label for="share-text">Texto da campanha</label><textarea id="share-text" rows="12" spellcheck="false" placeholder="'+escapeCardText(importExample)+'"></textarea><div class="actions">'+btn('Importar texto','shareImport')+'</div></details>'
    +'<h3>Exportar</h3><div class="actions">'+btn(kept?'Baixar baralhos':'Baixar campanha','shareSave','','','gold')+' '+btn(kept?'Copiar baralhos':'Copiar campanha','shareExport')+'</div><p class="deck-feedback" id="editor-feedback" role="status"></p>'
    +'<details><summary>Ver o formato para pedir ao GPT</summary><pre>'+escapeCardText(importExample)+'</pre></details>';
}
const importDialog=document.getElementById('import-dialog');
const countOf=(added,word,plural)=>{const n=added.filter(x=>x.startsWith(word+' ')).length;return n?n+' '+(n>1?plural:word):'';};
// Mostra o que veio e só grava depois do Sim.
function askImport(text){
  const {errors,draft,added}=parseCampaign(text,campaign),ok=!errors.length;
  importDialog.innerHTML='<h2 id="import-title">'+(ok?'Importar?':'Não deu para importar')+'</h2>'
    +(ok?'<p>'+[countOf(added,'personagem','personagens'),countOf(added,'baralho','baralhos'),countOf(added,'dificuldade','dificuldades')].filter(Boolean).join(', ')+'.</p><p class="muted">O que tiver o mesmo nome será substituído.</p>'
      :'<ul>'+errors.map(x=>'<li>'+escapeCardText(x)+'</li>').join('')+'</ul>')
    +'<form method="dialog" class="actions">'+(ok?'<button class="gold" value="sim">Sim</button> <button value="nao">Não</button>':'<button value="nao">Fechar</button>')+'</form>';
  importDialog.returnValue='';
  importDialog.onclose=()=>{
    if(importDialog.returnValue!=='sim')return;
    // Nos baralhos da pessoa entram só os baralhos do arquivo.
    if(kept)useCampaign({...campaign,decks:draft.decks});else{useCampaign(draft);page='campaign';}
    storeCampaign();showMenu();
  };
  importDialog.showModal();
}
async function importFile(file){if(file&&!importDialog.open)askImport(await file.text());}
function pickFile(){
  const input=document.createElement('input');
  input.type='file';input.accept='.txt,.md,text/plain';
  input.onchange=()=>importFile(input.files[0]);
  input.click();
}
const carriesFile=event=>event.dataTransfer?.types.includes('Files');
document.addEventListener('dragover',event=>{if(carriesFile(event))event.preventDefault();});
document.addEventListener('drop',event=>{if(!carriesFile(event))return;event.preventDefault();if(S.phase==='menu')importFile(event.dataTransfer.files[0]);});
function downloadText(name,text){
  const link=document.createElement('a');
  link.href=URL.createObjectURL(new Blob([text],{type:'text/plain'}));
  link.download=name;link.click();
  setTimeout(()=>URL.revokeObjectURL(link.href),1000);
}
// Escolhas feitas direto na tela inicial.
function deckTrouble(name){
  const list=campaign.decks.get(campaign.characters.get(name)?.deck);
  if(!list)return 'Escolha um baralho para jogar.';
  const errors=deckErrors(list);
  return errors.length?'Baralho inválido. '+errors.join(' '):'';
}
const cardBacks='<div class="fan">'+'<span class="card-back"></span>'.repeat(3)+'</div>';
// As três cartas mais fortes do baralho representam o personagem.
const fanHTML=name=>fanOf(campaign.decks.get(campaign.characters.get(name).deck));
function fanOf(list={}){
  const [a,b,c]=[...new Map(Object.keys(list).map(catalogCard).filter(x=>x.k==='P').map(x=>[x.n.replace(/ (SIR|dourado)$/,''),x])).values()].sort((x,y)=>y.prize-x.prize||y.h-x.h);
  return a?'<div class="fan">'+[b,a,c].filter(Boolean).map(x=>cardArt(x)).join('')+'</div>':cardBacks;
}
function campaignHTML(){
  const foot='<p class="deck-feedback" role="status">'+escapeCardText(storageMessage)+'</p>';
  if(!campaign.characters.size)return '<div class="welcome">'+cardBacks+'<h2>Campanha</h2><p class="muted">Importe o arquivo da sua campanha ou crie os personagens e baralhos aqui.</p><div class="actions">'+btn('Importar campanha','shareOpen','',false,'gold')+btn('Criar campanha','deckEditor')+go('Voltar','solo')+'</div>'+foot+'</div>';
  const others=[...campaign.characters.keys()].filter(x=>x!==campaign.player);
  const pick=(name,i,set,label,options)=>'<div><label for="menu-'+set+'-'+i+'">'+label+'</label><select id="menu-'+set+'-'+i+'" data-set="'+set+'" data-name="'+escapeCardText(name)+'">'+options+'</select></div>';
  const duelist=(name,i)=>{
    const x=campaign.characters.get(name),trouble=deckTrouble(name);
    return '<li class="duelist'+(i?'':' you')+'">'+fanHTML(name)+'<strong>'+escapeCardText(name)+'</strong>'+pick(name,i,'deck','Baralho','<option value="">Sem baralho</option>'+optionList(campaign.decks.keys(),x.deck))
      +(i?pick(name,i,'level','Dificuldade',optionList(campaign.levels.keys(),x.level)):'')+(trouble?'<p class="deck-trouble">'+escapeCardText(trouble)+'</p>':'')
      +(i?btn('Jogar','opponent','data-j="'+(i-1)+'" aria-label="Jogar contra '+escapeCardText(name)+'"',!!trouble||!!listTrouble(deckOf(0).list),'gold'):'')+'</li>';
  };
  return pageHead('Campanha','solo',btn('Importar campanha','shareOpen')+btn('Editar campanha','deckEditor'))
    +'<div class="lobby"><section><h3>Você</h3><ul class="roster">'+seatHTML(0)+'</ul></section><section><h3>Escolha o adversário</h3><ul class="roster">'+others.map((name,i)=>duelist(name,i+1)).join('')+'</ul></section></div>'
    +(storageMessage==='Salvo neste navegador.'?'':foot)+deckDetails();
}
root.addEventListener('change',event=>{
  const {set,name}=event.target.dataset;
  if(!set)return;
  campaign.characters.set(name,{...campaign.characters.get(name),[set]:event.target.value});
  storeCampaign();render();
});

// ---- Telas do início: modos de jogo, baralhos da pessoa e NPCs prontos ----
// after: tela que a pessoa pediu antes de entrar na conta. peek: baralho aberto na lista.
let page='home',foeLevel='Normal',after='',guest=false,deckBack='home',peek='';
// Quem escolheu jogar sem conta não passa pela tela de entrar de novo neste navegador.
try{guest=localStorage.getItem('pokemon-tcg-sem-conta')==='1';}catch{}
// Cada conta tem a própria gaveta de baralhos neste navegador; a sem nome é de quem joga sem conta.
const ownKey=()=>'pokemon-tcg-meus-baralhos-v1'+(session?'-'+session.id:'');
const npcLevels={'Fácil':[40,50,30,30,40,35],'Normal':[60,60,60,60,50,60],'Difícil':[80,70,90,80,55,80],'Mestre':[85,95,95,95,25,90]};
const npcs=[['Bruna Brasa','Chamas do Charizard'],['Téo Trovão','Tempestade Elétrica'],['Íris Luar','Sonho Psíquico'],['Caio Drago','Fantasmas do Dragapult'],['Marina Maré','Maré Congelada'],['Flora Folha','Floresta Antiga'],['Rocco Punho','Punhos de Aço'],['Nina Noite','Noite Sombria']];
let readyDecks;
const ready=()=>readyDecks||=parseCampaign(document.getElementById('ready-decks').textContent,cleanCampaign()).draft.decks;
// Os baralhos da pessoa usam o mesmo formato da campanha: um personagem só, cujo baralho é o ativo.
let own=cleanCampaign(),kept=null;
const ownHero=()=>own.characters.get(own.player);
function setActive(name){own.characters.set(own.player,{...ownHero(),deck:name});seats[0].deck='';}
function openShelf(){if(!kept){kept=campaign;campaign=own;}}
function closeShelf(){if(kept){own=campaign;campaign=kept;kept=null;}}
function storeOwn(){openShelf();storeCampaign();closeShelf();}
const emptyShelf=()=>({levels:new Map([['Normal',npcLevels.Normal]]),decks:new Map(),characters:new Map([['Jogador',{deck:'',level:'Normal'}]]),player:'Jogador'});
function loadOwn(){
  let saved=null;try{saved=localStorage.getItem(ownKey());}catch{}
  if(saved){
    const {errors,draft}=parseCampaign(saved,cleanCampaign(),false);
    if(!errors.length&&draft.player){own=draft;return;}
    try{localStorage.setItem(ownKey()+'-copia',saved);}catch{}
  }
  // Sem nada guardado aqui, o que vale é o que está na conta.
  if(session)session.dirty=session.pulled=false;
  own=emptyShelf();
}
// Quem senta em cada lado. Baralho vazio quer dizer o ativo da pessoa.
const seats=[{name:'',deck:''},{name:'',deck:''}];
const shelves=()=>[['Meus baralhos',own.decks],['Campanha',campaign.decks],['Prontos',ready()]];
function deckOf(k){
  const key=seats[k].deck||'0:'+ownHero().deck,at=key.indexOf(':'),name=key.slice(at+1);
  return {key,name,list:shelves()[key.slice(0,at)][1].get(name)};
}
const seatName=k=>seats[k].name.trim()||(k?'Jogador 2':own.player);
const listTrouble=list=>{const errors=list?deckErrors(list):['Escolha um baralho.'];return errors.length?(list?'Baralho inválido. ':'')+errors.join(' '):'';};
const deckChoices=key=>(shelves()[key[0]][1].has(key.slice(2))?'':'<option value="" selected>Escolha um baralho</option>')+shelves().map(([label,decks],i)=>decks.size?'<optgroup label="'+label+'">'+[...decks.keys()].map(name=>'<option value="'+escapeCardText(i+':'+name)+'"'+(i+':'+name===key?' selected':'')+'>'+escapeCardText(name)+'</option>').join('')+'</optgroup>':'').join('');
function seatHTML(k,named){
  const {key,list}=deckOf(k),trouble=listTrouble(list);
  return '<li class="duelist'+(k?'':' you')+'">'+fanOf(list)
    +(named?'<div><label for="seat-name-'+k+'">Nome</label><input id="seat-name-'+k+'" data-seat="'+k+'" data-field="name" maxlength="20" value="'+escapeCardText(seatName(k))+'"></div>':'<strong>'+escapeCardText(seatName(k))+'</strong>')
    +'<div><label for="seat-deck-'+k+'">Baralho</label><select id="seat-deck-'+k+'" data-seat="'+k+'" data-field="deck">'+deckChoices(key)+'</select></div>'
    +(trouble?'<p class="deck-trouble">'+escapeCardText(trouble)+'</p>':'')+'</li>';
}
const go=(s,to,cl='')=>btn(s,'go','data-to="'+to+'"',false,cl);
const cardsIcon='<svg viewBox="0 0 32 32" width="32" height="32" aria-hidden="true"><g stroke="currentColor" stroke-width="2"><rect x="6" y="7" width="13" height="19" rx="2.5" transform="rotate(-14 12 17)" fill="#161616"/><rect x="13" y="6" width="13" height="19" rx="2.5" transform="rotate(9 19 16)" fill="#cf4530"/><circle cx="19.5" cy="15.5" r="3" fill="#f3efe4"/></g></svg>';
const pageHead=(title,back,extra='')=>'<div class="head"><h2>'+title+'</h2><div class="actions">'+extra+soundHTML()+go('Voltar',back)+'</div></div>';
const door=(to,title,text,deck)=>'<button type="button" class="door" data-act="go" data-to="'+to+'">'+fanOf(ready().get(deck))+'<strong>'+title+'</strong><span class="muted">'+text+'</span></button>';
// Baralho aberto: todas as cartas com a quantidade; tocar numa carta abre a ficha dela.
const peekButton=key=>btn(peek===key?'Fechar':'Ver baralho','peekDeck','data-name="'+escapeCardText(key)+'" aria-expanded="'+(peek===key)+'"');
const peekHTML=(key,list)=>peek!==key?'':'<ul class="deck-cards">'+Object.entries(list).map(([n,q])=>{const c=catalogCard(n),name=escapeCardText(cardName(c));return '<li><button type="button" data-catalog="'+escapeCardText(n)+'" aria-label="Ver '+name+', '+q+' no baralho" title="'+name+'">'+cardArt(c)+'<b>'+q+'</b></button></li>';}).join('')+'</ul>';
const pages={
  home:()=>'<div class="top-bar">'+soundHTML()+'<button type="button" class="deck-chip" data-act="go" data-to="decks" aria-label="Meus baralhos" title="Meus baralhos">'+cardsIcon+'</button><button type="button" class="me-chip" data-act="go" data-to="account">'+avatarHTML()+'<span>'+(session?escapeCardText(own.player):'Entrar ou criar conta')+'</span></button></div><div class="home"><h2>Pokémon TCG</h2><div class="doors">'+door('solo','Singleplayer','Contra NPCs ou na sua campanha',npcs[0][1])+door('multi','Multiplayer','Contra um amigo',npcs[3][1])+'</div></div><p class="credit">Música: <a href="https://opengameart.org/content/fun-adventure" target="_blank" rel="noopener">Fun Adventure</a>, de HitCtrl · <a href="https://creativecommons.org/licenses/by/3.0/deed.pt-br" target="_blank" rel="noopener">CC BY 3.0</a>, comprimida</p>',
  solo:()=>{
    const off=!!deckOf(0).list&&!!listTrouble(deckOf(0).list);
    return pageHead('Singleplayer','home',(tutorSeen()?btn('Tutorial','tutorial'):'')+go('Campanha','campaign','gold')+go('Meus baralhos','decks'))
      +(tutorSeen()?'':'<section class="tut-intro" aria-label="Tutorial"><div><strong>Primeira vez? Aprenda jogando</strong><span>Uma partida guiada de 3 minutos</span></div><div class="actions">'+btn('Começar tutorial','tutorial','',false,'gold')+btn('Já sei jogar','tutorialSkip','',false,'quiet')+'</div></section>')
      +'<div class="lobby"><section><h3>Você</h3><ul class="roster">'+seatHTML(0)+'</ul></section><section><h3>Escolha o adversário</h3>'
      +'<div class="foe-bar"><div><label for="foe-level">Dificuldade</label><select id="foe-level"><option value="">Aleatória</option>'+optionList(Object.keys(npcLevels),foeLevel)+'</select></div>'+btn('Adversário aleatório','npc','data-j="-1"',off,'gold')+'</div>'
      +'<ul class="roster">'+npcs.map(([name,deck],j)=>'<li class="duelist">'+fanOf(ready().get(deck))+'<strong>'+name+'</strong><span class="muted">'+deck+'</span>'+btn('Jogar','npc','data-j="'+j+'" aria-label="Jogar contra '+name+'"',off,'gold')+'</li>').join('')+'</ul></section></div>';
  },
  campaign:()=>campaignHTML(),
  multi:()=>pageHead('Multiplayer','home')+'<div class="doors">'+door('local','Local','No mesmo aparelho: a mesa vira na vez de cada um',npcs[4][1])+door('online','Online','Crie uma sala e mande o código',npcs[2][1])+'</div>',
  local:()=>pageHead('Multiplayer local','multi',go('Meus baralhos','decks'))+'<ul class="roster pair-seats">'+seatHTML(0,true)+seatHTML(1,true)+'</ul><div class="actions center">'+btn('Começar','localStart','',[0,1].some(k=>listTrouble(deckOf(k).list)),'gold')+'</div>',
  decks:()=>pageHead('Meus baralhos',deckBack,btn('Novo baralho','ownDeck','data-name=""',false,'gold'))
    +(own.decks.size?'':'<p class="muted">Você ainda não tem baralhos. Crie um novo ou copie um dos prontos.</p>')
    +'<ul class="roster">'+[...own.decks].map(([name,list])=>{
      const on=ownHero().deck===name,trouble=listTrouble(list),tag='data-name="'+escapeCardText(name)+'"';
      return '<li class="duelist'+(on?' on':'')+(peek==='0:'+name?' wide':'')+'">'+fanOf(list)+'<strong>'+escapeCardText(name)+'</strong>'+(trouble?'<p class="deck-trouble">'+escapeCardText(trouble)+'</p>':'')
        +'<div class="actions">'+(on?'<span class="active-mark">Baralho ativo</span>':btn('Usar este','useDeck',tag,false,'gold'))+btn('Editar','ownDeck',tag)+peekButton('0:'+name)+'</div>'+peekHTML('0:'+name,list)+'</li>';
    }).join('')+'</ul><h3>Baralhos prontos</h3><ul class="roster">'+[...ready()].filter(([name])=>!own.decks.has(name)).map(([name,list])=>'<li class="duelist'+(peek==='2:'+name?' wide':'')+'">'+fanOf(list)+'<strong>'+name+'</strong><div class="actions">'+btn('Copiar para os meus','copyDeck','data-name="'+name+'"',false,'gold')+peekButton('2:'+name)+'</div>'+peekHTML('2:'+name,list)+'</li>').join('')+'</ul>'
};
function menuHTML(){return pages[page]();}
root.addEventListener('change',event=>{
  const {seat,field}=event.target.dataset,value=event.target.value;
  if(event.target.id==='foe-level')foeLevel=value;
  if(!field)return;
  seats[seat][field]=value;
  if(field!=='deck')return;
  if(seat==='0'&&value.startsWith('0:')){setActive(value.slice(2));storeOwn();}
  render();
});
function openPage(to){
  // Sem conta, jogar passa primeiro pela tela de entrar.
  if((to==='solo'||to==='multi'||to==='decks')&&server.url&&!session&&!guest){after=to;to='account';deckBack='home';}
  else after='';
  if(to==='decks'&&(session||page!=='account'))deckBack=page;
  page=to;notice='';peek='';if(!session)resumeAuth();render();scrollTo(0,0);
}
// Cliques das telas do início. Devolve verdadeiro quando o clique era daqui.
function menuAct(act,el){
  if(S.phase!=='menu')return false;
  const {to,name,j}=el.dataset;
  if(act==='go')openPage(to);
  else if(act==='guest'){guest=true;try{localStorage.setItem('pokemon-tcg-sem-conta','1');}catch{}openPage(after);}
  else if(act==='peekDeck'){peek=peek===name?'':name;render();}
  else if(act==='tutorial')tutorStart();
  else if(act==='tutorialSkip'){tutorMark();render();}
  else if(act==='npc'){
    const [foe,deck]=npcs[j<0?Math.floor(Math.random()*npcs.length):j],mine=deckOf(0),level=foeLevel||Object.keys(npcLevels)[Math.floor(Math.random()*4)];
    // Sem baralho escolhido, o botão leva até a escolha em vez de ficar apagado sem explicar.
    if(!mine.list){const pick=document.getElementById('seat-deck-0');pick.scrollIntoView({block:'center'});pick.focus();pick.closest('.duelist').classList.add('look');setTimeout(()=>pick.closest('.duelist')?.classList.remove('look'),1600);return true;}
    if(!listTrouble(mine.list))startMatch({names:[seatName(0),foe],decks:[mine.name,deck],lists:[mine.list,ready().get(deck)],level,values:npcLevels[level],bot:true});
  }
  else if(act==='localStart'){
    const a=deckOf(0),b=deckOf(1),names=[seatName(0),seatName(1)];if(names[0]===names[1])names[1]+=' 2';
    if(!listTrouble(a.list)&&!listTrouble(b.list))startMatch({names,decks:[a.name,b.name],lists:[a.list,b.list],level:'Multiplayer local',local:true});
  }
  else if(act==='useDeck'){setActive(name);storeOwn();render();}
  else if(act==='copyDeck'){own.decks.set(name,ready().get(name));if(!ownHero().deck)setActive(name);storeOwn();render();}
  else if(act==='ownDeck'){openShelf();openEditor('decks',name);}
  else if(roomActs[act])roomActs[act](el);
  else return false;
  return true;
}
// ---- Partida: quem está em cada lado e de quem é a visão da mesa ----
// Os lados são sempre 0 e 1; "me" é o lado que aparece embaixo.
let cfg=null,me=0,dice=0,painting=false;
function startMatch(next){cfg=next;init(next.tutor?'setup':'coin');}
// Sorteio da partida: com semente, dois aparelhos chegam ao mesmo resultado. O desenho da tela nunca gasta a semente.
function rnd(){
  if(!cfg?.seed||painting)return Math.random();
  let z=dice=dice+0x6D2B79F5|0;z=Math.imul(z^z>>>15,z|1);z^=z+Math.imul(z^z>>>7,z|61);
  return ((z^z>>>14)>>>0)/4294967296;
}
const isBot=i=>!!cfg.bot&&i===1;
// Quem precisa agir agora.
const actor=()=>pending?.who??(S.phase==='play'?S.t:S.seat);
// Registro que só um dos lados pode ler durante a partida.
const tell=(i,text)=>{if(!isBot(i))log(Object.assign(new String(text),{who:i}));};
const readable=x=>cfg.watch||x.who===undefined||x.who===me||S.phase==='end';
const covered=()=>!!cfg?.local&&!locked&&!['menu','end','coin','chooseFirst'].includes(S.phase)&&(S.cover||actor()!==me);
function coverHTML(){
  const who=escapeCardText(names[actor()]);
  return titleHTML()+'<div class="toss"><div class="coin"></div><strong>'+(S.phase==='play'&&pending?who+' precisa escolher':'Vez de '+who)+'</strong><p class="muted">Passe o aparelho para '+who+'.</p><div class="actions">'+btn('Sou eu, virar a mesa','takeSeat','',false,'gold')+'</div></div>';
}
// Voltando a uma partida online em andamento: repete tudo sem animação.
const calm=()=>!!cfg?.online&&link.replay;
function takeSeat(){
  S.cover=false;me=actor();sel=null;target=0;shownMatch=null;render();
  if(animated)root.querySelector('.field')?.classList.add('turned');
}
// Faixa dourada "Sua vez": uma vez por rodada, depois da animação em curso, na frente de tudo, e some sozinha.
let called=null,calledRound=0;
// Resultado da moeda do início, para todo mundo: sem isso, perder contra o NPC passava despercebido.
function coinCall(face,winner){
  if(calm())return;
  table.querySelector('.fx-toss')?.remove();
  const who=cfg.local||cfg.watch?names[winner]+' ganhou a moeda':winner===(cfg.seat||0)?'Você ganhou a moeda':'Você perdeu a moeda. '+names[winner]+' decide quem começa.';
  const el=document.createElement('div');el.className='fx-toss'+(animated?'':' still');el.setAttribute('role','status');
  el.innerHTML='<b>Deu '+(face?'coroa':'cara')+'!</b><span>'+escapeCardText(who)+'</span>';
  table.append(el);setTimeout(()=>el.remove(),2600);
}
function callTurn(){
  if(S.phase!=='play')table.querySelector('.fx-turn')?.remove();
  // Com a aba escondida ninguém veria: espera a pessoa voltar.
  if(document.hidden||S.phase!=='play'||S.t!==me&&!cfg.watch||covered()||calm()||called===S&&calledRound===S.round)return;
  called=S;calledRound=S.round;
  table.querySelector('.fx-turn')?.remove();
  const el=document.createElement('div'),wait=settle(0);
  el.className='fx-turn'+(animated?'':' still');el.innerHTML='<b>'+(cfg.watch?'Vez de '+escapeCardText(names[S.t]):'Sua vez')+'</b>';el.setAttribute('aria-hidden','true');
  el.style.setProperty('--wait',wait+'ms');
  table.append(el);setTimeout(()=>el.remove(),wait+2300);sfx('turn',wait);
}
document.addEventListener('visibilitychange',callTurn);
// Habilidade de momento pronta para usar: pergunta na hora, em vez de só mostrar o botão.
const declined=new WeakMap();
function momentHTML(){
  if(pending||locked||S.phase!=='play'||S.t!==me||covered())return '';
  const p=mine(),j=p.b.findIndex((b,k)=>b&&(spellOf(b)?.moment||p.turn===1&&power(b)==='Fan Call')&&declined.get(b)!==p.turn&&canPower(me,k));
  if(j<0)return '';
  const c=p.b[j].c,tag='data-j="'+j+'"';
  return '<div class="choice"><strong>'+escapeCardText(show(c.ability))+' · '+escapeCardText(show(c.n))+'</strong><p>'+escapeCardText(pt(c.abilityText)||abilityText[c.ability]||'')+'</p><div class="actions">'+btn('Usar agora','power',tag,false,'gold')+btn('Agora não','skipPower',tag)+'</div></div>';
}
// Botão direito (ou toque longo) numa carta da mão: só abre para ler, sem selecionar.
root.addEventListener('contextmenu',event=>{
  const unit=event.target.closest('[data-act=target]');if(unit){event.preventDefault();openUnit(unit);return;}
  const el=event.target.closest('[data-act=hand]');
  if(!el)return;
  event.preventDefault();
  zoomCard((cfg.watch?S.ps.flatMap(p=>p.h):mine().h).find(c=>c.id===Number(el.dataset.id)),[]);
});
// Lugar do Estádio, entre os ativos. Com carta, o clique abre a ficha (data-catalog).
const stadiumHTML=()=>S.stadium?'<button type="button" class="stadium" data-catalog="'+escapeCardText(S.stadium)+'" aria-label="Estádio em jogo: '+escapeCardText(show(S.stadium))+'">'+cardArt(catalogCard(S.stadium))+'</button>':'<div class="stadium empty">Estádio</div>';
// Entrada "um contra o outro": uma vez por partida, antes da moeda. Clique ou tecla pula.
let presented=null;
function presentMatch(){
  if(S.phase!=='coin'||locked)return table.querySelector('.clash')?.remove();
  if(presented===S)return;
  // Online, as primeiras jogadas ainda estão chegando: espera terminar para não perder a entrada.
  if(calm())return;
  presented=S;table.querySelector('.clash')?.remove();
  if(!animated)return;
  const el=document.createElement('div'),end=()=>{el.remove();removeEventListener('keydown',end);};
  const side=(i,cl)=>{
    const list=cfg.lists[i],lead=Object.keys(list).map(catalogCard).filter(c=>c.k==='P').sort((x,y)=>y.prize-x.prize||y.h-x.h)[0];
    return '<div class="clash-side '+cl+'" style="--pc:'+(color[lead?.t]||'#555')+'"><div>'+fanOf(list).replaceAll(' loading="lazy"','')+'<strong>'+escapeCardText(names[i])+'</strong><span>'+escapeCardText(deckName(i))+'</span></div></div>';
  };
  el.className='clash';el.setAttribute('aria-hidden','true');
  el.innerHTML=side(me,'mine')+side(1-me,'theirs')+'<b>VS</b>';
  el.addEventListener('click',end);addEventListener('keydown',end);setTimeout(end,3000);
  table.append(el);sfx('clash',250);
}
// ---- Conta e salas online: só fetch no Supabase. A chave é a pública; quem protege os dados são as regras do banco ----
const server=/*SERVIDOR*/{"url": "https://xktsynjrcfcviyofhgew.supabase.co", "key": "sb_publishable_dFL3PSGcqLHGWZJGlqWD0Q_eJcQBbrB"}/*FIM*/;
const gameVersion='b0f96d0d';
const sessionKey='pokemon-tcg-conta-v1',roomKey='pokemon-tcg-sala-v1';
const stored=key=>{try{return JSON.parse(localStorage.getItem(key));}catch{return null;}};
const keep=(key,value)=>{try{value?localStorage.setItem(key,JSON.stringify(value)):localStorage.removeItem(key);}catch{}};
// session: {token,refresh,until,id,dirty}; spot: {codigo,played}, a sala em que a pessoa está.
let session=stored(sessionKey),spot=stored(roomKey),room=null,notice='',busy=false;
// authMode: signIn, signUp, forgot ou code. proof: código de recuperação já aceito, esperando a senha nova.
let authMode='signIn',mail='',codeFor='',proof=null;
// O celular fecha a aba enquanto a pessoa olha o e-mail: a etapa do código fica guardada por 1 hora, a validade do código.
const codeKey='pokemon-tcg-codigo-v1';
function resumeAuth(){
  const saved=stored(codeKey);
  if(!saved||Date.now()-saved.at>36e5){authMode='signIn';return;}
  authMode='code';mail=saved.mail;codeFor=saved.type;proof=null;
  if(page==='account')after=after||saved.after;
}
const wait=ms=>new Promise(done=>setTimeout(done,ms));
const problems={invalid_credentials:'E-mail ou senha errados.',user_already_exists:'Já existe uma conta com esse e-mail. É só entrar.',email_exists:'Já existe uma conta com esse e-mail. É só entrar.',weak_password:'Senha fraca. Use pelo menos 6 letras ou números.',email_not_confirmed:'Falta confirmar a conta no link que foi para o seu e-mail.',email_address_invalid:'Esse e-mail não é aceito.',validation_failed:'Confira o e-mail e a senha.',over_email_send_rate_limit:'Muitos e-mails pedidos agora. Espere um pouco e tente de novo.',otp_expired:'Código errado ou vencido.',same_password:'A senha nova precisa ser diferente da antiga.',email_address_not_authorized:'O envio de e-mails do jogo ainda não está ligado.',over_request_rate_limit:'Muitas tentativas. Espere um pouco.'};
async function raw(path,method,body,token,extra){
  let res,data=null;
  try{
    res=await window.fetch(server.url+path,{method,signal:AbortSignal.timeout(12000),headers:{apikey:server.key,'Content-Type':'application/json',...(token&&{Authorization:'Bearer '+token}),...extra},body:body&&JSON.stringify(body)});
    const text=await res.text();data=text?JSON.parse(text):null;
  }catch{throw Object.assign(new Error('Sem conexão com o servidor. Confira a internet.'),{status:0});}
  if(!res.ok)throw Object.assign(new Error(problems[data?.error_code]||data?.code==='P0001'&&data.message||'O servidor recusou o pedido. Tente de novo.'),{status:res.status,code:data?.error_code});
  return data;
}
// Mudança que ainda não chegou na conta: a marca sobrevive ao fim da sessão.
const unsentKey=id=>'pokemon-tcg-falta-enviar-'+id;
function openSession(data){
  const id=data.user.id,same=session?.id===id?session:{dirty:!!stored(unsentKey(id)),pulled:!!stored(unsentKey(id))};
  session={token:data.access_token,refresh:data.refresh_token,until:Date.now()+data.expires_in*1000,id,dirty:same.dirty,pulled:same.pulled,foto:same.foto};
  keep(sessionKey,session);
}
let renewing=null;
async function request(path,method='GET',body,extra){
  if(session.until<Date.now()+60000){
    renewing||=raw('/auth/v1/token?grant_type=refresh_token','POST',{refresh_token:session.refresh}).then(openSession).finally(()=>{renewing=null;});
    try{await renewing;}catch(error){if(error.status>=400&&error.status<500&&error.status!==429){if(session?.dirty&&session.pulled)keep(unsentKey(session.id),1);session=null;keep(sessionKey,null);if(!kept)loadOwn();}throw error;}
  }
  return raw(path,method,body,session.token,extra);
}
const call=(name,args)=>request('/rest/v1/rpc/'+name,'POST',args);
const idle=()=>S.phase==='menu'&&!root.querySelector('.deck-editor');
// ---- Baralhos na conta ----
function nameHero(name){const hero=ownHero();own.characters=new Map([[name,hero]]);own.player=name;}
let saving=0,edits=0;
function cloudSave(text){
  if(!session)return;
  session.dirty=true;edits++;keep(sessionKey,session);
  clearTimeout(saving);saving=setTimeout(()=>pushDecks(text).catch(()=>{}),800);
}
async function pushDecks(text){
  // Sem ter visto os baralhos da conta, enviar apagaria os de lá: primeiro junta os dois.
  if(!session.pulled)return pullDecks();
  const at=edits;
  await request('/rest/v1/perfis?id=eq.'+session.id,'PATCH',{baralhos:text},{Prefer:'return=minimal'});
  if(at===edits){session.dirty=false;keep(unsentKey(session.id),null);}keep(sessionKey,session);
}
async function pullDecks(){
  const [profile]=await request('/rest/v1/perfis?select=apelido,baralhos,foto');
  if(!profile)return;
  session.foto=profile.foto;const editing=!!kept,first=!session.pulled;
  closeShelf();
  // dirty: este aparelho tem mudança que ainda não chegou na conta, então vale a daqui.
  if(!session.dirty){
    const cloud=profile.baralhos?parseCampaign(profile.baralhos,cleanCampaign(),false):null,fine=cloud&&!cloud.errors.length&&cloud.draft.player;
    if(cloud&&!fine)try{localStorage.setItem(ownKey()+'-copia',profile.baralhos);}catch{}
    own=fine?cloud.draft:emptyShelf();
  }
  else if(first&&profile.baralhos){const cloud=parseCampaign(profile.baralhos,cleanCampaign(),false);if(!cloud.errors.length&&cloud.draft.player){own.decks=new Map([...cloud.draft.decks,...own.decks]);if(!ownHero()?.deck)setActive(cloud.draft.characters.get(cloud.draft.player)?.deck||'');}}
  session.pulled=true;keep(sessionKey,session);
  nameHero(profile.apelido);
  openShelf();try{localStorage.setItem(ownKey(),exportCampaign());}catch{}const text=exportCampaign();if(!editing)closeShelf();
  if(session.dirty)await pushDecks(text);
}
async function signOut(){
  clearTimeout(saving);
  // Sem salvar na conta, sair apagaria os baralhos deste aparelho.
  if(session.dirty){openShelf();const text=exportCampaign();closeShelf();await pushDecks(text);}
  raw('/auth/v1/logout?scope=local','POST',null,session.token).catch(()=>{});
  const shelf=ownKey();session=room=spot=null;myStats=standings=null;statsAt=0;statsTrouble='';[sessionKey,roomKey,shelf].forEach(key=>keep(key,null));
  seats[0]={name:'',deck:''};loadOwn();
}
// ---- Telas ----
const noticeHTML=()=>'<p class="deck-feedback" role="status">'+escapeCardText(notice)+'</p>';
const field=(id,label,attrs)=>'<div><label for="'+id+'">'+label+'</label><input id="'+id+'" name="'+id+'" required '+attrs+'></div>';
const avatarHTML=()=>session?.foto?'<img class="avatar" src="'+escapeCardText(session.foto)+'" alt="">':'<span class="avatar" aria-hidden="true"></span>';
const modeButton=(label,to)=>'<button type="button" class="link" data-act="accountMode" data-to="'+to+'">'+label+'</button>';
function accountHTML(){
  if(!server.url)return '<p class="muted center-text">O servidor online ainda não está ligado.</p>';
  const email=field('email','E-mail','type="email" autocomplete="email" value="'+escapeCardText(mail)+'"'),senha=(label,now)=>field('senha',label,'type="password" minlength="6" autocomplete="'+now+'-password"');
  const [title,fields,action,links]={
    signIn:()=>['Entrar',email+senha('Senha','current'),'Entrar',modeButton('Esqueci minha senha','forgot')+modeButton('Criar conta','signUp')],
    signUp:()=>['Criar conta',field('apelido','Nome de jogador','minlength="2" maxlength="20" autocomplete="nickname"')+email+senha('Senha (6 letras ou números, no mínimo)','new'),'Criar conta',modeButton('Já tenho conta','signIn')],
    forgot:()=>['Recuperar senha','<p class="muted">Mandamos um código para o seu e-mail.</p>'+email,'Mandar código',modeButton('Voltar para entrar','signIn')],
    code:()=>[codeFor==='recovery'?'Senha nova':'Confirme seu e-mail','<p class="muted">'+(codeFor==='recovery'?'Se existe conta com '+escapeCardText(mail)+', o código chegou lá.':'Mandamos um código para '+escapeCardText(mail)+'.')+' Olhe também o spam.</p>'
      +(proof?'':field('codigo','Código','maxlength="10" inputmode="numeric" autocomplete="one-time-code"'))+(codeFor==='recovery'?senha('Senha nova','new'):''),codeFor==='recovery'?'Salvar e entrar':'Confirmar',(proof?'':'<button type="button" class="link" data-act="codeAgain">Mandar outro código</button>')+modeButton('Voltar para entrar','signIn')]
  }[authMode]();
  return '<form class="account duelist" data-form="'+authMode+'"><strong>'+title+'</strong>'+fields+noticeHTML()+'<button class="gold"'+(busy?' disabled':'')+'>'+action+'</button><div class="form-links">'+links+'</div>'
    +(after?'<button type="button" class="link" data-act="guest">Jogar sem conta</button>':'')+'</form>';
}
function roomHTML(){
  if(!room)return '<p class="muted center-text">Abrindo a sala…</p>'+noticeHTML()+'<div class="actions center">'+btn('Sair da sala','roomLeave')+'</div>';
  const host=room.dono===session.id,mineReady=!!(host?room.dono_baralho:room.convidado_baralho),foeReady=!!(host?room.convidado_baralho:room.dono_baralho),foe=host?room.convidado_nome:room.dono_nome;
  const {key,list}=deckOf(0),trouble=listTrouble(list);
  return '<div class="room-code"><span class="muted">Código da sala</span><strong>'+escapeCardText(room.codigo)+'</strong>'+(host&&spot.senha?'<span class="room-pass">'+lockIcon+'Senha <b>'+escapeCardText(spot.senha)+'</b></span>':'')+btn('Copiar código','roomCopy')+btn('Copiar link para assistir','watchCopy')+'</div>'
    +'<ul class="roster pair-seats"><li class="duelist you">'+fanOf(list)+'<strong>'+escapeCardText(own.player)+'</strong><div><label for="seat-deck-0">Baralho</label><select id="seat-deck-0" data-seat="0" data-field="deck"'+(mineReady?' disabled':'')+'>'+deckChoices(key)+'</select></div>'
    +(trouble?'<p class="deck-trouble">'+escapeCardText(trouble)+'</p>':'')+btn(mineReady?'Pronto! Clique para mudar':'Pronto','roomReady','',busy||!!trouble||!foe,mineReady?'':'gold')+'</li>'
    +'<li class="duelist'+(foeReady?' on':'')+'">'+cardBacks+'<strong>'+escapeCardText(foe||'Esperando…')+'</strong><p class="muted">'+(!foe?'Sua sala está na lista'+(spot.senha?', com senha':'')+'. É só esperar, ou mande o código para alguém.':foeReady?'Pronto!':'Escolhendo o baralho')+'</p>'+(host&&foe?btn('Tirar da sala','roomKick','',busy):'')+'</li></ul>'+crowdHTML()
    +noticeHTML()+'<div class="actions center">'+btn(host?'Fechar a sala':'Sair da sala','roomLeave')+'</div>';
}
pages.account=()=>pageHead(session?'Perfil':'','home')+(session?profileHTML():accountHTML());
pages.online=()=>pageHead('Online','multi',session?go('Meus baralhos','decks'):'')+(!session?accountHTML():spot?roomHTML()
  :lobbyHTML());
// ---- Salas abertas: quem criou uma sala aparece aqui para todo mundo que está no Online ----
// doorAsked: sala trancada em que a pessoa clicou. codeAsked: o código digitado é de uma sala com senha.
let openRooms=null,roomsAt=0,doorAsked='',codeAsked=false;
const lockIcon='<svg class="lock" viewBox="0 0 24 24" width="20" height="20" role="img" aria-label="Com senha"><path d="M7 10V7a5 5 0 0 1 10 0v3" fill="none" stroke="currentColor" stroke-width="2.4"/><rect x="4" y="10" width="16" height="11" rx="2.5" fill="currentColor"/></svg>';
const passField=(id,label,extra='')=>'<div><label for="'+id+'">'+label+'</label><input id="'+id+'" name="'+id+'" maxlength="30" autocomplete="off" spellcheck="false" '+extra+'></div>';
function lobbyHTML(){
  if(Date.now()-roomsAt>4000)loadRooms();
  return '<div class="online-hall"><div class="online-doors"><form class="duelist" data-form="roomNew"><strong>Criar sala</strong><p class="muted">Ela aparece na lista para todo mundo. Com senha, só entra quem souber.</p>'+passField('senhaNova','Senha (opcional)')+'<button class="gold"'+(busy?' disabled':'')+'>Criar sala</button></form>'
    +'<form class="duelist" data-form="roomJoin"><strong>Entrar com código</strong>'+field('codigo','Código','maxlength="5" minlength="5" autocomplete="off" autocapitalize="characters" spellcheck="false"')+(codeAsked?passField('senhaSala','Senha da sala','required'):'')+'<button class="gold"'+(busy?' disabled':'')+'>Entrar</button></form>'+noticeHTML()+'</div>'
    +'<section class="open-rooms"><h3>Salas abertas</h3><ul id="open-rooms">'+roomsHTML()+'</ul></section></div>';
}
function roomsHTML(){
  if(!openRooms)return '<li class="muted">Procurando salas…</li>';
  if(!openRooms.length)return '<li class="muted">Ninguém esperando agora. Crie uma sala e espere: ela aparece aqui para os outros.</li>';
  return openRooms.map(({porta,nome,vitorias,tranca,contra})=>{
    const who=escapeCardText(nome)+(contra?' × '+escapeCardText(contra):''),id=escapeCardText(porta),label=contra?'Assistir':'Entrar',tone=contra?'':'gold';
    return '<li class="duelist"><span class="avatar" aria-hidden="true"></span><div class="who"><strong>'+who+(tranca?lockIcon:'')+'</strong><span class="muted">'+(contra?'Sala cheia':vitorias?vitorias+(vitorias===1?' vitória online':' vitórias online'):'Esperando alguém')+'</span></div>'
      +(tranca&&doorAsked===porta?'<form data-form="roomEnter"><input type="hidden" name="porta" value="'+id+'"><input type="hidden" name="cheia" value="'+(contra?1:'')+'"><input id="senhaPorta" name="senhaPorta" maxlength="30" required autocomplete="off" spellcheck="false" placeholder="Senha da sala" aria-label="Senha da sala de '+who+'"><button class="gold"'+(busy?' disabled':'')+'>'+label+'</button></form>'
        :'<button type="button" class="'+tone+'" data-act="roomDoor" data-full="'+(contra?1:'')+'" data-name="'+id+'" data-to="'+(tranca?'1':'')+'" aria-label="'+(contra?'Assistir ':'Entrar na sala de ')+who+'"'+(busy?' disabled':'')+'>'+label+'</button>')+'</li>';
  }).join('');
}
const inLobby=()=>page==='online'&&session&&!spot&&idle();
async function loadRooms(){
  roomsAt=Date.now();
  let rooms;try{rooms=await call('listar_salas',{p_versao:gameVersion});}catch{const el=document.getElementById('open-rooms');if(!openRooms&&el)el.innerHTML='<li class="muted">Sem conexão com o servidor. Tentando de novo…</li>';return;}
  openRooms=rooms||[];
  // Só a lista muda: redesenhar a tela apagaria o que a pessoa está digitando.
  const list=document.getElementById('open-rooms'),html=roomsHTML();
  if(inLobby()&&list&&!list.querySelector('input:focus')&&list.dataset.html!==html){list.innerHTML=html;list.dataset.html=html;}
}
setInterval(()=>{if(inLobby()&&!busy&&!document.hidden&&Date.now()-roomsAt>4000)loadRooms();},1000);
const enterDoor=async(code,senha)=>{const codigo=await call('entrar_sala',{p_codigo:code,p_versao:gameVersion,p_senha:senha||null});doorAsked='';codeAsked=false;await enterRoom(codigo);};
const watchDoor=async(door,senha)=>{const codigo=await call('sentar_plateia',{p_codigo:door,p_senha:senha||null});doorAsked='';watch(codigo);};
// ---- Plateia: quem assiste com conta aparece para quem joga, e o dono escolhe quem entra ----
let crowd=[],crowdAt=0;
function crowdHTML(){
  if(!crowd.length||!room)return '';
  const host=room.dono===session.id;
  return '<section class="crowd"><h3>Assistindo</h3><ul>'+crowd.map(({id,nome})=>'<li><strong>'+escapeCardText(nome)+'</strong>'
    +(host?btn('Jogar contra mim','crowdSwap','data-id="'+Number(id)+'" data-j="0"',busy,'gold')+btn('Dar meu lugar','crowdSwap','data-id="'+Number(id)+'" data-j="1"',busy):'')+'</li>').join('')+'</ul></section>';
}
async function swapSeat(id,mine){
  await attempt(async()=>{await call('trocar_lugar',{p_codigo:room.codigo,p_quem:id,p_meu_lugar:mine});crowdAt=0;await pollRoom();});
  if(lounge())render();
}
// A sala sumiu para quem jogava: fechou, foi tirado ou trocou de lugar com a plateia.
async function lostRoom(code){
  const why=await call('onde_estou',{p_codigo:code});
  if(spot?.codigo!==code)return;
  spot=room=null;crowd=[];keep(roomKey,null);
  if(why==='plateia'){watch(code);swappedOut=true;render();}
  else notice=why==='tirado'?'O dono tirou você da sala.':'A sala foi fechada.';
}
// Alguém chegou enquanto a pessoa esperava: som e, com a aba escondida, o aviso no título.
function welcome(){
  sfx('turn');
  if(document.hidden)setTimeout(()=>{document.title='Entrou alguém! · Pokémon TCG';},60);
}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)showAddress();});
// Um pedido por vez, com o erro escrito na própria tela.
async function attempt(action){
  if(busy)return;
  busy=true;notice='';root.querySelectorAll('form .gold,[data-act=roomDoor],[data-act=roomReady]').forEach(x=>{x.disabled=true;});
  try{await action();}catch(error){notice=error.message;}
  busy=false;if(idle())render();
}
async function enterAccount(data){
  openSession(data);loadOwn();keep(codeKey,null);proof=null;authMode='signIn';seats[0]={name:'',deck:''};await pullDecks();
  if(page==='account'){page=after||'home';after='';scrollTo(0,0);}
}
const sendCode=type=>type==='signup'?raw('/auth/v1/resend','POST',{type,email:mail}):raw('/auth/v1/recover','POST',{email:mail});
function askCode(type){authMode='code';codeFor=type;proof=null;keep(codeKey,{mail,type,after,at:Date.now()});}
// A foto vira um quadrado pequeno neste aparelho antes de ir para a conta.
async function savePhoto(file){
  const image=await createImageBitmap(file).catch(()=>{throw new Error('Essa imagem não abriu. Use uma foto JPG ou PNG.');}),side=Math.min(image.width,image.height),size=160;
  const canvas=Object.assign(document.createElement('canvas'),{width:size,height:size}),pen=canvas.getContext('2d');
  pen.fillStyle='#222';pen.fillRect(0,0,size,size);
  pen.drawImage(image,(image.width-side)/2,(image.height-side)/2,side,side,0,0,size,size);
  const foto=canvas.toDataURL('image/jpeg',.85);
  await request('/rest/v1/perfis?id=eq.'+session.id,'PATCH',{foto},{Prefer:'return=minimal'});
  session.foto=foto;keep(sessionKey,session);
}
root.addEventListener('change',event=>{const [file]=event.target.id==='foto'?event.target.files:[];if(file)attempt(()=>savePhoto(file));});
const forms={
  signIn:async({email,senha})=>{
    mail=email;let data;
    try{data=await raw('/auth/v1/token?grant_type=password','POST',{email,password:senha});}
    catch(error){if(error.code!=='email_not_confirmed')throw error;
      // Conta ainda não ativada: vai para o código. Se o servidor não mandar outro e-mail agora, o código anterior ainda vale.
      askCode('signup');await sendCode('signup').catch(error=>{notice=error.code==='over_email_send_rate_limit'?'Use o código que já mandamos.':error.message;});return;}
    await enterAccount(data);
  },
  signUp:async({email,senha,apelido})=>{
    mail=email;const data=await raw('/auth/v1/signup','POST',{email,password:senha,data:{apelido:apelido.trim()}});
    if(data.access_token)return enterAccount(data);
    // Com confirmação ligada, o servidor não diz que o e-mail já tem conta: devolve uma pessoa sem identidade.
    if(data.identities&&!data.identities.length)throw new Error(problems.user_already_exists);
    askCode('signup');
  },
  forgot:async({email})=>{mail=email;await sendCode('recovery');askCode('recovery');},
  code:async({codigo,senha})=>{
    const login=proof||await raw('/auth/v1/verify','POST',{type:codeFor,email:mail,token:codigo.trim()});
    if(codeFor==='recovery'){proof=login;await raw('/auth/v1/user','PUT',{password:senha},login.access_token);}
    await enterAccount(login);
  },
  roomNew:async({senhaNova})=>{const senha=senhaNova.trim();await enterRoom(await call('criar_sala',{p_versao:gameVersion,p_senha:senha||null}),senha);},
  roomJoin:({codigo,senhaSala})=>enterDoor(codigo,senhaSala).catch(error=>{if(/tem senha/.test(error.message))codeAsked=true;throw error;}),
  roomEnter:({porta,cheia,senhaPorta})=>cheia?watchDoor(porta,senhaPorta):enterDoor(porta,senhaPorta)
};
root.addEventListener('submit',event=>{
  const name=event.target.dataset.form;if(!name)return;
  event.preventDefault();const values=Object.fromEntries(new FormData(event.target));
  // O texto digitado continua na tela se der erro.
  attempt(()=>forms[name](values)).then(()=>{const form=root.querySelector('[data-form="'+name+'"]');if(form)for(const [key,value] of Object.entries(values))if(form.elements[key])form.elements[key].value=value;});
});
const roomActs={
  signOut:()=>attempt(signOut),
  accountMode:el=>{mail=root.querySelector('#email')?.value||mail;authMode=el.dataset.to;proof=null;notice='';keep(codeKey,null);render();},
  codeAgain:()=>attempt(async()=>{await sendCode(codeFor);askCode(codeFor);notice='Mandamos outro código.';}),
  roomDoor:el=>{if(el.dataset.to){doorAsked=el.dataset.name;render();document.getElementById('senhaPorta')?.focus();}else attempt(()=>(el.dataset.full?watchDoor:enterDoor)(el.dataset.name));},
  crowdSwap:el=>swapSeat(Number(el.dataset.id),el.dataset.j==='1'),
  roomKick:el=>{
    if(!el.dataset.sure){el.dataset.sure=1;el.textContent='Tirar mesmo?';setTimeout(()=>{delete el.dataset.sure;el.textContent='Tirar da sala';},4000);return;}
    attempt(async()=>{await call('tirar_convidado',{p_codigo:room.codigo});await pollRoom();});
  },
  roomCopy:el=>{(navigator.clipboard?navigator.clipboard.writeText(room.codigo):Promise.reject()).then(()=>{el.textContent='Copiado!';},()=>{el.textContent=room.codigo;});},
  watchCopy:copyWatch,
  roomReady:()=>attempt(async()=>{
    const ready=!!(room.dono===session.id?room.dono_baralho:room.convidado_baralho),{name,list}=deckOf(0);
    await call('marcar_pronto',{p_codigo:room.codigo,p_baralho:ready?null:{nome:name,texto:deckCards(list)}});await pollRoom();
  }),
  roomLeave:()=>attempt(async()=>{await call('sair_sala',{p_codigo:spot.codigo}).catch(error=>{if(!error.status)throw error;});spot=room=null;keep(roomKey,null);})
};
// ---- Sala ----
async function enterRoom(codigo,senha=''){spot={codigo,played:0,senha};keep(roomKey,spot);room=null;await pollRoom();}
async function pollRoom(){
  const code=spot.codigo,[next]=await request('/rest/v1/salas?select=*&codigo=eq.'+encodeURIComponent(code));
  if(spot?.codigo!==code)return;
  if(!next)return lostRoom(code);
  if(room&&!room.convidado&&next.convidado&&next.dono===session.id)welcome();
  // Trocaram alguém depois do fim: a tela da partida velha dá lugar à sala.
  const moved=lounge()&&!cfg.watch&&room&&next.convidado&&(next.dono!==room.dono||next.convidado!==room.convidado);
  room=next;
  if(moved){rematching=false;showMenu();notice=(room.dono===session.id?room.convidado_nome:room.dono_nome)+' vai jogar com você agora.';}
  if(Date.now()-crowdAt>4000){crowdAt=Date.now();crowd=await call('ver_plateia',{p_codigo:code})||[];if(spot?.codigo!==code)return;}
  // Partida já encerrada quando a pessoa chegou na sala não volta a abrir.
  if(room.jogo&&room.partida>spot.played&&(S.phase==='menu'||lounge()))startOnline();
}
let polling=false,keptAt=0;
// A sala continua na lista enquanto o dono está nela, esperando ou jogando.
setInterval(()=>{if(session&&spot&&room?.dono===session.id&&page==='online'&&Date.now()-keptAt>25000){keptAt=Date.now();call('manter_sala',{p_codigo:room.codigo}).catch(()=>{});}},3000);
setInterval(async()=>{
  if(polling||busy||!session||!spot||page!=='online'||!(idle()||lounge()))return;
  polling=true;const before=JSON.stringify([room,crowd]);
  try{await pollRoom();}catch(error){if(!room||!session)notice=error.message;}
  polling=false;if((idle()||lounge())&&page==='online'&&!busy&&(before!==JSON.stringify([room,crowd])||!room))render();
},2000);
// ---- Partida online: os dois aparelhos repetem as mesmas ações numeradas, com a mesma semente ----
let link=null;
// Fim da partida online: "Jogar de novo" marca pronto com o mesmo baralho; quando os dois marcam, a sala começa outra.
let rematching=false;
const lounge=()=>!!cfg?.online&&S.phase==='end';
async function again(){
  if(rematching||!room)return;
  rematching=true;notice='';render();
  try{await call('marcar_pronto',{p_codigo:link.codigo,p_baralho:room.jogo[cfg.seat]});}
  catch(error){rematching=false;notice=error.message;if(lounge())render();}
}
function againHTML(){
  if(cfg.watch)return '<p class="muted">Se eles jogarem de novo, a próxima partida abre aqui.'+(session?' O dono da sala também pode chamar você para jogar.':' Com uma conta, o dono da sala pode chamar você para jogar.')+'</p>';
  const foe=names[1-cfg.seat],gone=!room||!room.convidado||!room.dono,ready=room&&(cfg.seat?room.dono_baralho:room.convidado_baralho);
  return '<p class="deck-feedback" role="status">'+escapeCardText(gone?(!room&&notice)||foe+' saiu da sala.':notice||(rematching?'Esperando '+foe+' aceitar…':ready?foe+' quer jogar de novo!':''))+'</p>'+btn(rematching?'Esperando…':'Jogar de novo','again','',rematching||gone,'gold')+crowdHTML();
}
function startOnline(){
  rematching=false;
  if(openMatch(room,room.dono===session.id?0:1))listen(link);
  else{spot.played=room.partida;keep(roomKey,spot);notice='Um dos baralhos não é válido. Escolham de novo.';}
}
function openMatch(from,seat,watch=false){
  const names=[from.dono_nome,from.convidado_nome||'Amigo'],wrong=[];
  if(names[0]===names[1])names[1]+=' 2';
  const lists=from.jogo.map(x=>readCards(String(x.texto).split('\n').map((line,i)=>[i+1,line]),wrong));
  if(wrong.length||lists.some(list=>deckErrors(list).length))return false;
  link={codigo:from.codigo,partida:from.partida,next:0,inbox:new Map(),outbox:[],sending:false,trouble:'',armed:false,replay:true};
  startMatch({names,decks:from.jogo.map(x=>String(x.nome).slice(0,80)),lists,level:watch?'Você está assistindo':'Sala '+from.codigo,online:true,watch,seat,seed:from.semente});
  return true;
}
// ---- Assistir: quem tem o link repete as jogadas dos dois, com as duas mãos abertas, e nunca envia nada ----
let watching='',watched=null;
function copyWatch(el){
  const url=(onSite?location.origin:'https://pokemon-tcg-campanha.vercel.app')+'/'+room?.codigo;
  const label=el.textContent,say=text=>{el.textContent=text;setTimeout(()=>{el.textContent=label;},2500);};
  if(!room)return say('Tente de novo');
  (navigator.clipboard?navigator.clipboard.writeText(url):Promise.reject()).then(()=>say('Link copiado!'),()=>prompt('Copie o link:',url));
}
pages.watch=()=>pageHead('Assistir',session?'online':'home')+'<div class="home"><h2>'+(watched?escapeCardText(watched.dono_nome+' × '+(watched.convidado_nome||'…')):'')+'</h2>'
  +(watching?'<p class="muted">'+(watched?(swappedOut?'Outra pessoa entrou no seu lugar. Agora você está assistindo. ':'')+'Esperando a partida começar…'+(session?' O dono da sala pode chamar você para jogar.':''):'Abrindo a partida…')+'</p>':'')+noticeHTML()+'</div>';
// swappedOut: quem jogava e trocou de lugar com a plateia.
let swappedOut=false;
async function watch(code){
  swappedOut=false;
  watching=code;watched=null;notice='';page='watch';if(S.phase!=='menu')init('menu');else render();
  const here=()=>watching===code&&page==='watch',stop=text=>{watching='';notice=text;if(S.phase==='menu')render();else linkTrouble(text);};
  let mine=null,satAt=0;
  while(here()){
    try{
      if(session&&Date.now()-satAt>25000){satAt=Date.now();call('sentar_plateia',{p_codigo:code}).catch(()=>{});}
      const ask={p_codigo:code,p_partida:mine?.partida||0,p_desde:mine?.next||0},got=await(session?call('assistir',ask):raw('/rest/v1/rpc/assistir','POST',ask));
      if(!here())break;
      if(!got){stop('A sala foi fechada.');break;}
      if(got.versao!==gameVersion){stop('A partida está em outra versão do jogo. Atualize a página.');break;}
      const news=JSON.stringify([watched?.dono_nome,watched?.convidado_nome])!==JSON.stringify([got.dono_nome,got.convidado_nome])||!!notice;
      watched=got;notice='';
      if(got.jogo&&got.partida!==mine?.partida){if(!openMatch(got,0,true)){stop('Essa partida não abriu.');break;}mine=link;}
      else if(news&&S.phase==='menu')render();
      if(mine){
        if(got.partida===mine.partida)for(const x of got.jogadas)if(x.n<0||x.n>=mine.next)mine.inbox.set(x.n,x);
        if(mine.replay&&!mine.inbox.size){mine.replay=false;presentMatch();callTurn();}
        linkTrouble('');pump();
      }
    }catch(error){
      if(!here())break;
      // Recusa do servidor não muda tentando de novo; queda de internet, sim.
      if(error.status===400&&watched&&session&&/^Você está jogando/.test(error.message)){
        // O dono chamou esta pessoa para jogar.
        page='online';const entering=enterRoom(code);if(S.phase!=='menu')showMenu();
        await entering.catch(()=>{});sfx('turn');notice='Você vai jogar agora! Escolha o baralho.';render();break;
      }
      if(error.status===400){stop(error.message);break;}
      notice=error.message;if(S.phase==='menu')render();else linkTrouble(error.message);
    }
    // shortcut: pergunta de 1 em 1 segundo; trocar por Realtime se houver muita gente assistindo ao mesmo tempo.
    for(let k=0;k<(mine?8:15)&&here();k++){await wait(mine?.replay?20:130);pump();}
  }
  if(watching===code)watching='';
  if(session&&page!=='online'||session&&spot?.codigo!==code)call('sair_plateia',{p_codigo:code}).catch(()=>{});
}
const linkTrouble=text=>{link.trouble=text;const el=document.getElementById('link-status');if(el)el.textContent=text;};
async function listen(l){
  let quiet=0;
  while(link===l&&S.phase!=='end'){
    try{
      const got=await request('/rest/v1/jogadas?select=n,lado,acao&order=n&limit=500&sala=eq.'+l.codigo+'&partida=eq.'+l.partida+'&or=(n.gte.'+l.next+',n.lt.0)');
      if(link!==l)return;
      for(const x of got)if(x.n<0||x.n>=l.next)l.inbox.set(x.n,x);
      if(l.replay&&!l.inbox.size){l.replay=false;presentMatch();callTurn();}
      if(!l.outbox.length)linkTrouble('');
      quiet=got.length?0:quiet+1;
      if(quiet%12===11){const [still]=await request('/rest/v1/salas?select=codigo&codigo=eq.'+encodeURIComponent(l.codigo));if(link!==l)return;if(!still&&S.phase!=='end'){win('draw','A sala foi fechada');render();return;}}
    }catch(error){if(link!==l)return;linkTrouble(error.message);if(!session)return;}
    pump();
    // shortcut: pergunta de tempo em tempo; trocar por Realtime se as jogadas precisarem chegar em menos de 1 segundo.
    for(let k=0;k<(actor()===me?30:8)&&link===l;k++){await wait(l.replay?20:130);pump();}
  }
}
function pump(){
  const l=link;if(!l||S.phase==='menu')return;
  for(const lado of [0,1])if(l.inbox.get(-1-lado)?.lado===lado&&S.phase!=='end'){win(1-lado,names[lado]+' desistiu');render();}
  while(!locked&&S.phase!=='end'&&l.inbox.has(l.next)){
    const {lado,acao}=l.inbox.get(l.next);l.inbox.delete(l.next++);
    if(!acao||acao.d!==dice||actor()!==lado||typeof acao.act!=='string'||viewOnly.includes(acao.act)){win('draw','As duas telas ficaram diferentes e a partida parou');render();break;}
    me=lado;sel=acao.sel;target=acao.target;
    try{choiceHTML();doAct(acao);}catch(error){console.error(error);win('draw','As duas telas ficaram diferentes e a partida parou');render();}finally{me=cfg.seat;sel=null;target=0;}
  }
  if(S.phase==='end'&&!cfg.watch&&spot&&spot.played!==l.partida){spot.played=l.partida;keep(roomKey,spot);}
}
function sendMove(n,acao){link.outbox.push({sala:link.codigo,partida:link.partida,n,lado:cfg.seat,acao});flushOutbox(link);}
async function flushOutbox(l){
  if(l.sending)return;l.sending=true;
  while(l.outbox.length){
    try{await request('/rest/v1/jogadas','POST',l.outbox[0],{Prefer:'return=minimal'});l.outbox.shift();}
    catch(error){
      // Já estava gravada: a resposta da tentativa anterior é que se perdeu.
      if(error.status===409){
        const mine=l.outbox.shift(),flat=a=>JSON.stringify(Object.entries(JSON.parse(JSON.stringify(a))).sort());
        const [row]=await request('/rest/v1/jogadas?select=acao&sala=eq.'+mine.sala+'&partida=eq.'+mine.partida+'&n=eq.'+mine.n).catch(()=>[]);
        // Outra aba da mesma conta jogou antes: recomeça a leitura para as telas baterem.
        if(row&&flat(row.acao)!==flat(mine.acao)){location.reload();return;}
        continue;
      }
      if(link===l)linkTrouble(error.status===401||error.status===403?'A sala foi fechada.':error.message+' Tentando de novo…');
      if(!session||link!==l&&S.phase!=='end'||error.status===403)break;
      await wait(1500);
    }
  }
  l.sending=false;
}
// Só mexem na tela de quem clicou; o resto é jogada e vai para o outro aparelho.
const viewOnly=['hand','skipPower','takeSeat','menu','reset','animations','copyResult'];
// ---- Tutorial: uma partida de verdade, contra um Professor que nunca ataca ----
const TUT_KEY='pokemon-tcg-tutorial';
const tutorSeen=()=>{try{return !!localStorage.getItem(TUT_KEY);}catch{return false;}};
const tutorMark=()=>{try{localStorage.setItem(TUT_KEY,'1');}catch{}};
// Mão inicial (7 cartas) e as próximas compras de cada lado; os prêmios saem do resto e não importam.
const TUT_CARDS=[[['Charmander','Charmander','Charmeleon','Fogo','Fogo',"Lillie's Determination",'Switch'],['Fogo','Fogo']],
  [['Applin','Applin','Planta','Planta','Dawn','Switch','Super Rod'],['Planta','Planta']]];
// Só mexe na ordem: o baralho continua com as mesmas 60 cartas.
function tutorOrder(d,i){
  const [hand,top]=TUT_CARDS[i],pick=n=>d.splice(d.findIndex(c=>c.n.startsWith(n)),1)[0];
  const h=hand.map(pick),t=top.map(pick);
  return [...h,...d.splice(0,6),...t,...d];
}
function tutorStart(){
  tutorOff();
  const [a,b]=['Chamas do Charizard','Floresta Antiga'];
  startMatch({tutor:true,names:[seatName(0),'Professor'],decks:[a,b],lists:[ready().get(a),ready().get(b)],level:'Tutorial',values:npcLevels['Fácil'],bot:true});
}
// O Professor só liga uma energia e passa a vez: nunca ataca nem atrapalha o roteiro.
function tutorAI(){
  if(S.t!==1||S.phase!=='play'||S.winner!==null)return;
  const p=opp(),c=p.h.find(x=>x.k==='E');
  if(c&&p.b[0]&&!p.attached){attach(1,c,0);flush(1);}
  log(names[1]+' encerrou o turno.');render();later(()=>endTurn(1),settle(900));
}
function tutorLeave(){cardDialog.close();tutorMark();page='solo';showMenu();}
function tutorGate(a){
  if(['menu','animations'].includes(a.act))return true;
  const s=TUT[tut.i];
  if(s.ok?.(a))return true;
  tutorNudge(s.dica||'Toque no que está destacado.');
  return false;
}
function tutorNudge(text){tut.nudge=text;clearTimeout(tut.timer);tut.timer=setTimeout(()=>{tut.nudge='';tutorSync();},3500);tutorSync();}

// ---- Passos ----
const tcard=f=>mine().h.find(f);
const hcard=c=>c?root.querySelector('[data-act=hand][data-id="'+c.id+'"]'):null;
const tbtn=(a,j)=>root.querySelector('.controls .actions [data-act="'+a+'"]'+(j===undefined?'':'[data-j="'+j+'"]'));
// Carta da mão + botão: o destaque vai da carta, depois de escolhida, para o botão.
const tpick=(f,act)=>({
  at:()=>{const c=tcard(x=>x.id===sel&&f(x));return c?tbtn(act):hcard(tcard(f));},
  ok:a=>a.act==='hand'?f(tcard(x=>x.id===a.id)||{}):a.act===act&&!!tcard(x=>x.id===sel&&f(x)),
  dica:'Use só o que está destacado: primeiro a carta, depois o botão.',
});
const isN=n=>c=>c.n?.startsWith(n),isE=c=>c.k==='E';
const prizes=()=>root.querySelector('.half:not(.opp) .prizes');
const bench=tpick(isN('Charmander'),'basic');
const TUT=[
  {t:'Seu objetivo',x:'Cada Pokémon nocauteado vale prêmios. Pegue os seus 6 primeiro e você vence!',at:prizes,info:1},
  {t:'Escolha o Ativo',x:()=>sel?'Agora toque em "Colocar como ativo".':'O Pokémon ativo é quem luta. Toque no Charmander da sua mão.',...tpick(isN('Charmander'),'basic'),fim:()=>!!mine().b[0]},
  {t:()=>mine().b[1]?'Tudo pronto':'Coloque no Banco',x:()=>mine().b[1]?'Os dois já estão em jogo. Toque em "Concluir preparação".':sel?'Agora toque em "Colocar no banco".':'O Banco guarda reservas para depois. Toque no outro Charmander.',
    at:()=>mine().b[1]?tbtn('ready'):bench.at(),ok:a=>mine().b[1]?a.act==='ready':bench.ok(a),dica:bench.dica,fim:()=>S.phase==='play'},
  {t:'Ligue uma energia',x:()=>sel?'Agora toque em "Ligar energia".':'Energia dá força aos ataques, uma por turno. Toque na Energia de Fogo.',...tpick(isE,'attach'),fim:()=>mine().b[0]?.en.length>0},
  {t:'Encerre o turno',x:'Quem começa não pode atacar no 1º turno. Toque em "Encerrar turno".',at:()=>tbtn('end'),ok:a=>a.act==='end',fim:()=>S.round>=2},
  {t:()=>tutorReady()?'Sua vez de novo':'Vez do Professor',x:()=>tutorReady()?'No começo do turno você compra 1 carta. É a que está destacada.':'Ele só prepara o campo. Espere um instante.',
    at:()=>tutorReady()?hcard(mine().h.at(-1)):root.querySelector('.half.opp'),ok:()=>false,pronto:()=>S.round>=3&&S.t===0&&!locked&&!pending,info:1,dica:'Calma, o Professor ainda está jogando.'},
  {t:'Evolua o Pokémon',x:()=>sel?'Agora toque em "Evoluir".':'Charmander vira Charmeleon: mais PV e ataque maior. Toque no Charmeleon.',...tpick(isN('Charmeleon'),'evolve'),fim:()=>mine().b[0]?.c.n.startsWith('Charmeleon')},
  {t:'Mais uma energia',x:()=>sel?'Agora toque em "Ligar energia".':'A Combustão do Charmeleon custa 2 Fogo. Toque na outra Energia de Fogo.',...tpick(isE,'attach'),fim:()=>mine().b[0]?.en.length>1},
  {t:'Jogue um Treinador',x:()=>sel?'Agora toque no botão "Usar".':'Apoiador ajuda, mas só um por turno. Toque em Lillie\'s Determination.',...tpick(isN('Lillie'),'trainer'),fim:()=>mine().support},
  {t:()=>tutorReady()?'Leia a carta':'Leia uma carta',x:()=>tutorReady()?'PV é a vida. A Fraqueza a Fogo dobra o dano dos nossos ataques!':'Toque no Pokémon ativo do Professor para abrir a carta dele.',
    at:()=>tutorReady()?[...cardDialogBody.querySelectorAll('p')].find(p=>p.textContent.includes('Fraqueza')):root.querySelector('.duel .active:first-child .poke'),
    ok:a=>a.act==='target'&&a.i===1&&a.j===0,pronto:()=>cardDialog.open,info:1,fecha:1,dica:'Toque no Pokémon destacado.'},
  {t:'Ataque!',x:'O Fogo acerta a Fraqueza do Applin. Toque no ataque destacado.',at:()=>tbtn('attack',0),ok:a=>a.act==='attack'&&a.j===0,fim:()=>mine().pr.length<6},
  {t:'Nocaute!',x:'O dano dobrou: de 50 foi para 100! Você pegou 1 prêmio.',at:prizes,pronto:()=>!locked&&!pending&&S.phase==='play',info:1},
  {t:'Você já sabe jogar!',x:'Também dá para recuar, trocando o ativo por um reserva, e há condições especiais como Sono. Que tal um NPC?',fim:()=>false,ok:()=>false,fin:1},
];
const tutorReady=()=>!!TUT[tut.i].pronto?.();
const tutorV=v=>typeof v==='function'?v():v;
function tutorOn(){
  const el=document.createElement('div');el.id='tut';
  el.innerHTML='<div class="tut-ring"></div><div class="tut-box" role="dialog" aria-label="Tutorial" aria-live="polite"><div class="tut-top"><span></span><button type="button" class="tut-skip">Pular tutorial</button></div><h3></h3><p class="tut-x"></p><p class="tut-nudge"></p><div class="tut-bt"></div></div>';
  el.addEventListener('click',e=>{
    const k=e.target.closest('button')?.dataset.k||(e.target.closest('.tut-skip')&&'skip');
    if(k==='skip')tutorLeave();
    else if(k==='ok'){if(TUT[tut.i].fecha&&cardDialog.open)cardDialog.close();tut.i++;tut.nudge='';tutorSync();}
    else if(k==='npc')tutorLeave();
    else if(k==='again')tutorStart();
  });
  tut={i:0,nudge:'',el,key:'',timer:0,spin:setInterval(tutorSync,250)};
  addEventListener('resize',tutorPlace);addEventListener('scroll',tutorPlace,true);
  cardDialog.addEventListener('close',tutorSync);
}
function tutorOff(){
  if(!tut)return;
  clearInterval(tut.spin);clearTimeout(tut.timer);tut.el.remove();
  removeEventListener('resize',tutorPlace);removeEventListener('scroll',tutorPlace,true);
  cardDialog.removeEventListener('close',tutorSync);tut=null;
}
let tut=null;
function tutorSync(){
  if(!cfg?.tutor||S.phase==='menu')return tutorOff();
  if(!tut)tutorOn();
  while(TUT[tut.i].fim?.()){tut.i++;tut.nudge='';}
  const s=TUT[tut.i],ready=tutorReady(),box=tut.el.querySelector('.tut-box');
  if(s.fin)tutorMark();
  // O painel fica dentro da ficha aberta: o diálogo modal cobre tudo que está fora dele.
  const home=cardDialog.open?cardDialog:table;
  if(tut.el.parentNode!==home)home.append(tut.el);
  tut.el.classList.toggle('still',!animated);tut.el.classList.toggle('in-dialog',cardDialog.open);
  const bt=s.fin?'<button type="button" class="gold" data-k="npc">Jogar contra um NPC</button><button type="button" data-k="again">Repetir</button>'
    :s.info&&(ready||!s.pronto)?'<button type="button" class="gold" data-k="ok">Entendi</button>':'';
  const base=[tut.i,tutorV(s.t),tutorV(s.x)].join('|');
  if(base!==tut.base){tut.base=base;tut.nudge='';}
  const key=base+'|'+tut.nudge+'|'+bt;
  if(key!==tut.key){
    tut.key=key;
    box.querySelector('span').textContent='Passo '+(tut.i+1)+' de '+TUT.length;
    box.querySelector('h3').textContent=tutorV(s.t);box.querySelector('.tut-x').textContent=tutorV(s.x);
    box.querySelector('.tut-nudge').textContent=tut.nudge;box.querySelector('.tut-bt').innerHTML=bt;
    box.querySelector('.tut-skip').hidden=!!s.fin;
    if(bt&&!s.fin)box.querySelector('[data-k=ok]').focus({preventScroll:true});
  }
  const el=s.at?.();
  tut.target=el&&el.isConnected?el:null;
  if(tut.target){
    const r=tut.target.getBoundingClientRect();
    if(!cardDialog.open&&(r.top<0||r.bottom>innerHeight||r.left<0||r.right>innerWidth))tut.target.scrollIntoView({block:'nearest',inline:'nearest'});
  }
  tutorPlace();
}
// Destaque em volta do alvo e painel no primeiro canto que não o cobre.
function tutorPlace(){
  if(!tut)return;
  const ring=tut.el.querySelector('.tut-ring'),box=tut.el.querySelector('.tut-box'),g=8;
  const r=tut.target?.getBoundingClientRect(),w=document.documentElement.clientWidth,h=innerHeight;
  ring.hidden=!r;
  if(r)Object.assign(ring.style,{left:r.left-6+'px',top:r.top-6+'px',width:r.width+12+'px',height:r.height+12+'px'});
  const W=box.offsetWidth,H=box.offsetHeight,cx=r?r.left+r.width/2-W/2:0,cy=r?r.top+r.height/2-H/2:0;
  // Tela pequena: o painel fica longe da mão e dos botões, no lado oposto ao alvo.
  const dock=r&&(w<700||h<500)?[[(w-W)/2,r.top>h/2?g:h-H-g]]:[];
  const spots=[...dock,...(r?[[cx,r.bottom+g+6],[cx,r.top-H-g-6],[r.right+g+6,cy],[r.left-W-g-6,cy]]:[]),[w-W-g,h-H-g],[g,h-H-g],[w-W-g,g],[g,g],[(w-W)/2,h-H-g],[(w-W)/2,g]]
    .map(([x,y])=>[Math.min(Math.max(x,g),w-W-g),Math.min(Math.max(y,g),h-H-g)]);
  // Quanto do alvo (com a borda) ficaria coberto.
  const hid=([x,y])=>!r?0:Math.max(0,Math.min(x+W,r.right+6)-Math.max(x,r.left-6))*Math.max(0,Math.min(y+H,r.bottom+6)-Math.max(y,r.top-6));
  const best=spots.find(p=>!hid(p))||spots.reduce((a,b)=>hid(b)<hid(a)?b:a);
  box.style.left=best[0]+'px';box.style.top=best[1]+'px';
}
function input(a){
  if(cfg?.tutor&&S.phase!=='menu'&&!tutorGate(a))return;
  if(a.act==='watchCopy')return copyWatch(root.querySelector('[data-act=watchCopy]'));
  if(cfg?.watch&&S.phase!=='menu'){
    if(a.act==='hand')zoomCard(S.ps.flatMap(p=>p.h).find(c=>c.id===a.id),[]);
    else if(a.act==='menu'){page=session?'online':'home';link.replay=false;doAct(a);}
    else if(a.act==='animations'||a.act==='copyResult')doAct(a);
    return;
  }
  if(a.act==='again')return void again();
  if(a.act==='crowdSwap'&&lounge())return void swapSeat(a.id,a.j===1);
  if(a.act==='quit'){
    if(!link.armed){link.armed=true;render();setTimeout(()=>{if(link?.armed&&S.phase!=='end'){link.armed=false;render();}},4000);return;}
    if(S.phase!=='end'){sendMove(-1-me,{});win(1-me,names[me]+' desistiu');render();pump();}
    return;
  }
  if(cfg?.online&&S.phase!=='menu'&&S.phase!=='end'&&!viewOnly.includes(a.act)&&!(a.act==='target'&&!pending)){
    if(locked||actor()!==me||link.replay)return;
    a.d=dice;sendMove(link.next++,a);
  }
  // Sair logo depois do fim ainda precisa marcar a partida como jogada.
  if(a.act==='menu'){rematching=false;pump();}
  doAct(a);pump();
}
// ---- Endereço de cada tela, para o voltar do navegador funcionar ----
// No site é /inicio; no arquivo aberto do computador, que não tem servidor, é #/inicio.
const routes={home:['inicio','Início'],solo:['singleplayer','Singleplayer'],campaign:['campanha','Campanha'],multi:['multiplayer','Multiplayer'],local:['multiplayer-local','Multiplayer local'],online:['online','Online'],decks:['baralhos','Meus baralhos'],account:['perfil','Perfil'],ranking:['ranking','Ranking']};
const onSite=location.protocol!=='file:',roomCode=/^[a-z0-9]{5}$/i;
const typedPath=()=>(onSite?location.pathname.slice(1):location.hash.replace(/^#?\/?/,'')).replace(/\/$/,'').toLowerCase();
// Lido antes do primeiro desenho, que já troca o endereço.
const firstPath=typedPath();
const routed=path=>Object.keys(routes).find(key=>routes[key][0]===path);
const linked=onSite&&!routed(typedPath())&&roomCode.test(typedPath())?typedPath().toUpperCase():'';
const inMatch=()=>S.phase!=='menu';
const inEditor=()=>!inMatch()&&!!root.querySelector('.deck-editor');
function address(){
  if(page==='watch')return watching;
  if(page==='online'&&spot)return spot.codigo;
  return inMatch()?cfg.tutor?'tutorial':'partida':inEditor()?'editor':routes[page][0];
}
// trail: por onde a pessoa passou nesta aba. Ir para a tela de onde veio é voltar, não empilhar mais uma.
let shownPath=null,trail=history.state?.trail||[],rewinding=true,bounced=false;
// Telas que deixam de existir quando a pessoa sai delas não ficam no caminho de volta.
const passing=path=>path==='partida'||path==='tutorial'||path==='editor'||/^[A-Z0-9]{5}$/.test(path);
function showAddress(){
  const path=address();if(!path)return;
  const title=inMatch()?'Partida':path==='editor'?'Editar baralho':routes[page]?.[1]||'Assistir';document.title=page==='home'&&!inMatch()?'Pokémon TCG':title+' · Pokémon TCG';
  if(path===shownPath||rewinding)return;
  const url=onSite?'/'+path:'#/'+path,before=trail.at(-2);
  if(shownPath!==null&&path===before){trail.pop();shownPath=path;rewinding=true;history.back();return;}
  // Entrar na sala troca o /online pelo código: voltar dali leva ao Multiplayer.
  const swap=shownPath===null||bounced||passing(shownPath)||shownPath===routes.online[0]&&roomCode.test(path)&&path===spot?.codigo;
  if(swap)trail.pop();
  trail.push(path);shownPath=path;history[swap?'replaceState':'pushState']({trail},'',url);
}
const leaveDialog=document.createElement('dialog');leaveDialog.className='leave-ask';leaveDialog.setAttribute('aria-labelledby','leave-title');
leaveDialog.innerHTML='<h2 id="leave-title">Sair da partida?</h2><p class="muted"></p><div class="actions center"><button type="button" class="gold" data-stay autofocus>Continuar jogando</button><button type="button" data-leave>Sair</button></div>';
// Fora do #game, que é redesenhado a cada jogada.
cardDialog.after(leaveDialog);
let leaving=null;
// Sair no meio perde a partida; assistir, o tutorial e a partida encerrada saem direto.
function askLeave(then,title='Sair da partida?',yes='Sair'){
  if(S.phase==='end'||cfg.watch||cfg.tutor)return then();
  leaving=then;leaveDialog.querySelector('h2').textContent=title;leaveDialog.querySelector('[data-leave]').textContent=yes;leaveDialog.querySelector('p').textContent=cfg.online?'Você desiste e a vitória vai para '+names[1-me]+'.':'Esta partida não fica guardada.';
  if(!leaveDialog.open)leaveDialog.showModal();
}
leaveDialog.addEventListener('click',event=>{
  if(event.target===leaveDialog||event.target.closest('[data-stay]'))leaveDialog.close();
  else if(event.target.closest('[data-leave]')){const then=leaving;leaveDialog.close();then();}
});
function leaveMatch(to='home'){
  if(cfg.online&&!cfg.watch&&S.phase!=='end'){link.armed=true;input({act:'quit'});}
  else{if(cfg.online)input({act:'menu'});else showMenu();if(page!==to&&!(cfg.online&&!cfg.watch))openPage(to);}
}
addEventListener('popstate',event=>{
  if(rewinding){rewinding=false;trail=event.state?.trail||trail;showAddress();return;}
  // O que a pessoa estava vendo continua no caminho até ela sair mesmo dali.
  const stay=()=>{trail=[...event.state?.trail||[],shownPath];history.pushState({trail},'',onSite?'/'+shownPath:'#/'+shownPath);};
  const open=document.querySelector('dialog[open]');
  if(open){open.close();return stay();}
  const path=typedPath(),to=routed(path)||(roomCode.test(path)?'code':path==='editor'?'decks':'home');
  if(inMatch()&&!cfg.watch&&S.phase!=='end'){stay();return askLeave(()=>leaveMatch(to==='code'?'online':to));}
  trail=event.state?.trail||[path];shownPath=to==='code'?path.toUpperCase():path;
  if(to==='code'){
    if(session&&spot?.codigo===path.toUpperCase()){if(inMatch())input({act:'menu'});page='online';render();}
    else if(onSite)watch(path.toUpperCase());
    return;
  }
  if(inMatch()){page=to;input({act:'menu'});page=to;}
  if(inEditor())closeShelf();
  const back=deckBack;// Sem conta, a tela pedida vira a de entrar: ocupa o lugar dela em vez de empilhar.
  bounced=true;openPage(to);if(to==='decks')deckBack=back==='decks'?'home':back;
  render();bounced=false;
});
// Primeira tela: a do endereço digitado. Quem está na sala volta para ela; outra pessoa com o código assiste.
function openLinked(){
  rewinding=false;
  if(linked){if(session&&spot?.codigo===linked){page='online';render();}else watch(linked);return;}
  if(firstPath==='tutorial')return tutorStart();
  const to=routed(firstPath)||(firstPath==='editor'?'decks':'');
  if(to&&to!=='home')openPage(to);else showAddress();
}
// ---- Números do jogador: partidas, carta favorita e ranking ----
// Conta os Pokémon que a pessoa da conta põe em jogo e usa para atacar. Energia e Treinador ganhariam sempre.
const counts=()=>session&&!cfg.local&&!cfg.watch&&!cfg.tutor;
function tally(i,c){if(i===(cfg.seat||0)&&c.k==='P'&&counts()){const key=c.art||c.n,uses=S.uses||={};uses[key]=(uses[key]||0)+1;}}
const resultsKey=()=>'pokemon-tcg-resultados-v1-'+session.id;
let sendingResults=false;
// Guarda antes de mandar: sem internet, o resultado vai na próxima vez.
function recordMatch(){
  if(S.phase!=='end'||S.recorded)return;
  S.recorded=true;
  // Telas diferentes não é resultado de ninguém.
  if(!counts()||/^As duas telas/.test(S.reason))return;
  const result=S.winner==='draw'?'e':S.winner===(cfg.seat||0)?'v':'d';
  const entry=cfg.online?['registrar_duelo',{p_codigo:link.codigo,p_partida:link.partida,p_resultado:result,p_usos:S.uses||{}}]
    :['registrar_treino',{p_id:crypto.randomUUID?.()||Date.now()+'-'+Math.random(),p_resultado:result,p_usos:S.uses||{}}];
  keep(resultsKey(),[...stored(resultsKey())||[],entry].slice(-30));
  sendResults();
}
async function sendResults(){
  if(sendingResults||!session)return;
  sendingResults=true;
  try{
    for(let key=resultsKey(),list;session&&key===resultsKey()&&(list=stored(key)||[]).length;){
      try{await call(...list[0]);}
      // Recusado pelo servidor não adianta repetir; sem internet, fica para depois.
      catch(error){if(error.status!==400)break;}
      keep(key,(stored(key)||[]).slice(1));
    }
  }finally{sendingResults=false;}
}
let myStats=null,standings=null,statsAt=0,statsTrouble='';
function loadStats(){
  if(!session||Date.now()-statsAt<8000)return;
  statsAt=Infinity;const owner=session.id;
  (async()=>{
    try{
      await sendResults();
      const [[row],table]=await Promise.all([request('/rest/v1/perfis?select=vitorias,derrotas,empates,usos'),call('ranking',{})]);
      if(session?.id!==owner)return;
      myStats={...row,owner};standings=table;statsTrouble='';
    }catch(error){statsTrouble=error.message;}
    finally{statsAt=session?.id===owner?Date.now():0;if(idle()&&(page==='account'||page==='ranking')&&!busy)render();}
  })();
}
// O nome da carta vem do servidor: só vale se existir no catálogo.
const favorite=uses=>Object.entries(uses||{}).filter(([key])=>catalogCard(key)).sort((a,b)=>b[1]-a[1])[0];
const cardButton=(key,cl)=>{const c=catalogCard(key),name=escapeCardText(cardName(c));return '<button type="button" class="'+cl+'" data-catalog="'+escapeCardText(key)+'" aria-label="Ver '+name+'">'+cardArt(c)+'</button>';};
const statTile=(value,label)=>'<li><strong>'+value+'</strong><span class="muted">'+label+'</span></li>';
function profileHTML(){
  loadStats();
  const mine=myStats?.owner===session.id?myStats:null,games=mine?mine.vitorias+mine.derrotas+mine.empates:0,best=favorite(mine?.usos),show=n=>mine?n:'–';
  return '<div class="profile"><section class="duelist fav"><h3>Carta favorita</h3>'
    +(best?cardButton(best[0],'fav-card')+'<strong>'+escapeCardText(cardName(catalogCard(best[0])))+'</strong><span class="muted">'+(best[1]===1?'Usada 1 vez':'Usada '+best[1]+' vezes')+'</span>'
      :'<span class="fav-card empty" aria-hidden="true"></span><span class="muted">'+(mine?'Jogue uma partida para descobrir qual é.':statsTrouble?'Sem internet agora.':'Carregando…')+'</span>')+'</section>'
    +'<section class="duelist"><div class="who"><label class="photo">'+avatarHTML()+'<span>Trocar foto</span><input type="file" id="foto" accept="image/*"'+(busy?' disabled':'')+'></label><h3>'+escapeCardText(own.player)+'</h3></div>'
    +'<ul class="stat-tiles">'+statTile(show(games),games===1?'Partida':'Partidas')+statTile(show(mine?.vitorias),'Vitórias')+statTile(show(mine?.derrotas),'Derrotas')+statTile(games?Math.round(mine.vitorias/games*100)+'%':'–','Aproveitamento')+'</ul>'
    +'<button type="button" class="rank-door" data-act="go" data-to="ranking"><span>Ranking global</span><strong>'+(standings?.minha?standings.minha+'º de '+standings.total:standings?'Jogue online para entrar':'–')+'</strong></button>'
    +(notice||statsTrouble?'<p class="deck-feedback" role="status">'+escapeCardText(notice||statsTrouble)+'</p>':'')
    +'<div class="actions center">'+go('Meus baralhos','decks','gold')+btn('Sair da conta','signOut','',busy)+'</div></section></div>';
}
pages.ranking=()=>{
  if(!session)return pageHead('Ranking global','home')+accountHTML();
  loadStats();
  return pageHead('Ranking global','account',go('Jogar online','online','gold'))+'<p class="muted">Vitórias contra outras pessoas, no online. Partidas contra NPC não contam aqui.</p>'
    +(standings?.lista.length?'<ol class="board">'+standings.lista.map(x=>'<li'+(x.eu?' class="me" aria-current="true"':'')+'><b>'+x.pos+'º</b>'+(x.foto?'<img class="avatar" src="'+escapeCardText(x.foto)+'" alt="">':'<span class="avatar" aria-hidden="true"></span>')
      +'<strong>'+escapeCardText(x.apelido)+(x.eu?' <small>você</small>':'')+'</strong>'+(x.carta&&catalogCard(x.carta)?cardButton(x.carta,'mini-card'):'<span></span>')
      +'<span class="score"><b>'+x.vitorias+'</b> '+(x.vitorias===1?'vitória':'vitórias')+'<small class="muted">'+x.derrotas+(x.derrotas===1?' derrota':' derrotas')+'</small></span></li>').join('')+'</ol>'
      :'<p class="board-empty duelist">'+(standings?'Ninguém terminou uma partida online ainda. A primeira vitória leva o 1º lugar.':statsTrouble?escapeCardText(statsTrouble):'Carregando…')+'</p>');
};
function makeDeck(i){return shuffle(Object.entries(deckList(i)).flatMap(([n,q])=>Array.from({length:q},()=>mk(n))))}
function player(i){let d=cfg.tutor?tutorOrder(makeDeck(i),i):makeDeck(i),h=d.splice(0,7),m=0;while(!h.some(c=>c.k==='P'&&!c.stage)){d=shuffle(d.concat(h));h=d.splice(0,7);m++}return {d,h,pr:d.splice(0,6),discard:[],b:Array(9).fill(null),turn:0,attached:false,support:false,retreated:false,items:false,m,ko:0,damage:0}}
const log=m=>{S.logs.unshift(m)};
function init(phase='coin'){if(phase==='menu'){S={phase,ps:[]};render();return}uid=0;sel=null;pending=null;target=0;locked=false;fx=null;[names[0],names[1]]=cfg.names;me=cfg.seat||0;dice=cfg.seed||0;S={level:cfg.values,seat:0,ps:[player(0),player(1)],phase,first:0,t:0,round:0,logs:[],winner:null,reason:'',turbo:0,turns:[],mark:0,stadium:''};render()}
const mine=()=>S.ps[me], opp=()=>S.ps[1-me];
const take=(arr,id)=>{let i=arr.findIndex(c=>c.id===id);return i<0?null:arr.splice(i,1)[0]};
function draw(i,n=1,mandatory=false){const p=S.ps[i];if(mandatory&&!p.d.length){win(1-i,names[i]+' não pôde fazer a compra obrigatória');return 0}const cards=p.d.splice(0,mandatory?1:n);p.h.push(...cards);log(names[i]+' comprou '+cards.length+(mandatory?' carta obrigatória.':' carta(s) por efeito.'));return cards.length}
function win(i,r){S.winner=i;S.reason=r;S.phase='end';locked=false;pending=null;log(`${i==='draw'?'Empate':names[i]+' venceu!'} ${r}.`)}
function place(i,c,slot){tally(i,c);const p=S.ps[i],unit=trainerSim[c.n]?.unit,b=p.b[slot]={c:c.k==='T'&&unit?{...c,...unit}:c,stack:[c],en:[],dmg:0,born:p.turn,evo:-1,block:0,tool:null};take(p.h,c.id);log(`${names[i]} colocou ${show(c.n)} em jogo.`);if(slot)react(fire('onBench',{last:[{i,j:slot,b}]},(e,x)=>b.played!==false&&(!e.foe||x.i!==i)&&e.f(b.c,b)))}
const canBench=(i,c)=>c.k==='P'&&!c.stage&&!locked_(i,c)&&!c.abil?.auras?.some(e=>e.type==='onlyBy');
function findSlot(p){return benched(p).length<benchSize(p)?p.b.findIndex((x,i)=>i>0&&!x):-1}
const chance=trait=>rnd()*100<S.level[trait];
const anyOf=list=>list[Math.floor(rnd()*list.length)];
const threatened=b=>{const foe=mine().b[0];return !!foe&&attacks(mine(),foe).some(a=>payable(foe,a)&&attackDamage(mine(),foe,b,a)>=hpOf(b)-b.dmg)};
function setupAI(){let p=opp(),bas=p.h.filter(c=>c.k==='P'&&!c.stage);bas.sort((x,y)=>((y.n==='Eevee'?100:y.h)-(x.n==='Eevee'?100:x.h)));if(!chance(PLAN))shuffle(bas);place(1,bas[0],0);for(let c of p.h.filter(c=>c.k==='P'&&!c.stage))if(findSlot(p)>0&&p.b.filter(Boolean).length<4)place(1,c,findSlot(p))}
function start(i){if(S.winner!==null)return;closeTurn();S.t=i;S.round++;let p=S.ps[i];p.turn++;p.attached=false;p.support=false;p.retreated=false;p.kieran=0;p.played=[];S.waiting=false;S.timed=(S.timed||[]).filter(e=>e.round>=S.round);pending=null;sel=null;target=0;log(`Turno ${S.round} · ${names[i]}.`);draw(i,1,true);render();if(S.winner===null&&isBot(i))later(ai,settle(450))}
function finishSetup(){
  if(!mine().b[0])return;
  if(cfg.bot)setupAI();
  else if(S.seat===0){S.seat=1;sel=null;target=0;render();return;}
  S.draws=[1,0];openingDraws();
}
// Compras extras de quem viu o adversário trocar a mão inicial.
function openingDraws(){
  const i=S.draws.shift(),max=i===undefined?0:Math.max(0,S.ps[1-i].m-S.ps[i].m);
  if(i===undefined){S.phase='play';start(S.first);return;}
  if(max&&!isBot(i)){S.phase='mulligan';pending={kind:'mulligan',max,who:i};render();return;}
  if(max)draw(i,1);
  openingDraws();
}
function canEvo(p,c,j,candy=false){let b=p.b[j];if(!b||c.k!=='P'||!c.stage||b.evo===p.turn||any('noEvolve',b)||locked_(S.ps.indexOf(p),c))return false;
const own=auras('evolveAs').some(({e,x})=>e.test(unitOf(b),x)&&e.f(c)),quick=!candy&&(c.abil?.auras?.some(e=>e.type==='quickCard')||auras('quick').some(({e,x})=>e.test(unitOf(b),x)&&(!e.into||e.into(c,b))&&(e.first?p.turn===1:!e.late||p.turn>1)));
if(candy)return c.stage===2&&!b.c.stage&&(comesFrom(c.basic,b.c)||Object.values(db).some(x=>comesFrom(c.prev,x)&&comesFrom(x.prev,b.c)))&&b.born<p.turn&&p.turn>1;const boost=j===0&&power(b)==='Boosted Evolution'&&c.prev==='Eevee';const rainbow=power(b)==='Rainbow DNA'&&c.prev==='Eevee'&&c.prize===2;return (boost||quick||p.turn>1&&b.born<p.turn)&&(comesFrom(c.prev,b.c)||rainbow||own)}
function searchTake(p,filter,n,destination=p.h){let picked=[];for(let k=0;k<n;k++){let idx=p.d.findIndex(filter);if(idx<0)break;let c=p.d.splice(idx,1)[0];destination.push(c);picked.push(c)}shuffle(p.d);return picked}
function evolve(i,c,j,candy=false){let p=S.ps[i],b=p.b[j];if(!canEvo(p,c,j,candy))return false;tally(i,c);take(p.h,c.id);b.c=c;b.stack.push(c);b.evo=p.turn;b.evoHand=true;megaDone(i,c,b);clean(b,true);b.powerTurn=0;react(fire('onEvolve',{last:[unitOf(b)]},(e,x)=>e.self?x.b===b:!e.foe||x.i!==i));log(`${names[i]} evoluiu para ${show(c.n)}${candy?' com Rare Candy':''}.`);if(c.ability==='Infernal Reign'){if(!isBot(i)){pending={kind:'reign',left:Math.min(3,p.d.filter(x=>x.k==='E'&&x.t==='Fogo').length)};if(!pending.left)pending=null}else searchTake(p,x=>x.k==='E'&&x.t==='Fogo',3,b.en)}if(c.ability==='Jewel Seeker'&&p.b.some(x=>x?.c.tera))if(!isBot(i))react(fetch(contextOf(i,b,{used:true,src:'ability'}),[{f:x=>x.k==='T',min:0,max:2}],'hand'));else searchTake(p,x=>x.k==='T',Math.min(2,Math.max(0,p.d.length-4)));return true}
function attach(i,c,j,turbo=false){let p=S.ps[i],b=p.b[j];if(!b||c.k!=='E'||!canEnergy(i,c,b)||!turbo&&locked_(i,c))return false;if(turbo){if(!turboOK(p,j,c))return false;S.turbo++}else{if(p.attached)return false;p.attached=true}take(p.h,c.id);b.en.push(c);recycle();react(onAttach(i,b,c));log(`${names[i]} ligou energia ${c.special?c.n:c.t} a ${show(b.c.n)}${turbo?' via Excited Turbo':''}.`);return true}
function turboOK(p,j,c){return j>0&&p.b[j]?.c.t==='Fogo'&&c?.t==='Fogo'&&p.b.some(b=>evoName(b?.c)==='Oricorio ex')&&p.b.some(b=>b&&filterOf('{R} Mega Evolution Pokémon ex')(b.c,b))}
function swap(p,j){if(j<1||!p.b[j])return false;const old=p.b[0],i=S.ps.indexOf(p);if(old)clean(old);[p.b[0],p.b[j]]=[p.b[j],old];
  if(S.t===i){p.b[0].arrived=p.turn;if(old){old.wentBack=p.turn;const fled=!!S.fleeing;react(fire('onLeave',{last:[unitOf(old)]},(e,x)=>x.i!==i));react(fire('onBack',{last:[unitOf(old)]},(e,x)=>(!e.foe||x.i!==i)&&(!e.fled||fled)));}}S.fleeing=false;
  return true}
const retreatCost=b=>Math.max(0,b.c.ret+total('retreat',b));
const canRetreat=p=>!p.retreated&&!stuck(p)&&energyCount(p.b[0])>=retreatCost(p.b[0]);
// Paga e recua. Devolve falso quando um efeito do adversário fez a tentativa falhar.
function retreatPaid(i){
  const p=S.ps[i];p.retreated=true;
  if(auras('slip').some(({e,x})=>e.all||x.i!==i)&&!flip({i})){log(show(p.b[0].c.n)+' não conseguiu recuar: coroa.');return false;}
  payRetreat(p,p.b[0],retreatCost(p.b[0]));S.fleeing=true;return true;
}
// Energias que ainda faltam para pagar o ataque, por tipo.
function lacking(b,at){
  const cost=costOf(b,at),units=energyOn(b),want=Object.entries(cost).flatMap(([t,n])=>t==='C'?[]:Array(Math.max(0,n)).fill(t)),taken=[];
  const need=want.length+(cost.C||0),discount=toolOf(b)==='Sparkling Crystal'&&b.c.tera?1:0;
  // Cada Energia paga um símbolo só; quem serve para vários tipos cede lugar.
  const seat=(k,seen)=>units.some((u,j)=>serves(u,want[k])&&!seen.has(j)&&(seen.add(j),taken[j]===undefined||seat(taken[j],seen))&&(taken[j]=k,true));
  const typed=want.filter((_,k)=>!seat(k,new Set())),plain=Math.max(0,need-units.length-typed.length);
  return {list:[...typed,...Array(plain).fill('Incolor')],discount};
}
const payable=(b,at)=>{if(!b||!at)return false;const {list,discount}=lacking(b,at);return list.length<=discount;};
const lackText=(b,at)=>{const n={};for(const t of lacking(b,at).list)n[t]=(n[t]||0)+1;return Object.entries(n).map(([t,k])=>k+' '+t).join(' + ');};
function attacks(p,b=p.b[0]){
  if(!b)return [];
  const own=b.c.att.flatMap(at=>at.fx==='joker'
    ?p.b.slice(1).filter(x=>x?.c.n.startsWith("N's ")).flatMap(x=>x.c.att.filter(t=>t.fx!=='joker').map(t=>({...t,c:at.c,n:show(at.n)+' · '+show(t.n)})))
    :[at]);
  if(sideOf(b)<0)return own;
  for(const {e,x} of auras('borrow'))if(e.test(unitOf(b),x))for(const at of e.list(unitOf(b),x))if(at.fx!=='joker'&&!own.some(o=>o.n===at.n&&o.eff===at.eff))own.push(at);
  return own;
}
// Ataque GX e Poder VSTAR: um por partida.
const onceOf=at=>(at.eff||"").match(/more than 1 (GX|VSTAR)/)?.[1]||at.n.match(/ (GX|VSTAR)$/)?.[1];
// O adversário não usa ataque que só o prejudica.
const worthIt=(i,a)=>{const p=S.ps[i],b=p.b[0];return attackDamage(p,b,S.ps[1-i].b[0],a)+(a.sim?.bonus(contextOf(i,b,{src:'attack',at:a,base:a.d,d:0,flags:{}}))||0)>-10;};
const spent=(p,at)=>{const w=onceOf(at);return !!w&&(p.limits||[]).some(([n])=>n===w);};
function attackOK(i,at){
  const p=S.ps[i],b=p.b[0];
  if(S.phase!=='play'||S.t!==i||!b||p.over===S.round||b.block===p.turn||!payable(b,at)||spent(p,at))return false;
  if(p.turn===1&&S.first===i&&!at.sim?.early&&!any('early',b))return false;
  if(b.never?.includes(at.n))return false;const ban=b.mark?.ban,only=b.mark?.only;if(only&&only[1]===S.round&&only[0]!==at.n)return false;
  return (!['Adormecido','Paralisado'].includes(b.cond)||any('awakeAttack',b))&&!any('noAttack',b)&&!(ban&&ban[0]===at.n&&(ban[1]===S.round||ban[1]===Infinity))&&(!at.sim?.only||!!at.sim.only(p,i,b));
}
function selectAIActive(p,swapActive=false){
  const attacker=mine().b[0];
  let best=-1,bestValue=-Infinity;
  for(let j=1;j<p.b.length;j++){
    const b=p.b[j];if(!b)continue;
    const value=activeScore(p,b,attacker);
    if(value>bestValue){best=j;bestValue=value;}
  }
  if(best<0)return false;
  if(!chance(PLAN))best=anyOf(p.b.map((_,j)=>j).filter(j=>j&&p.b[j]));
  if(swapActive)swap(p,best);
  else {p.b[0]=p.b[best];p.b[best]=null;}
  log(names[1]+' colocou '+show(p.b[0].c.n)+' como ativo.');
  return true;
}
function activeScore(p,b,enemy){
  const ready=attacks(p,b).filter(a=>payable(b,a)&&b.block!==p.turn);
  const attack=Math.max(0,...ready.map(a=>attackDamage(p,b,enemy,a)));
  const protectedPV=b.c.ability==='Safeguard'&&enemy?.c.prize>1?65:0;
  return (hpOf(b)-b.dmg)/10+attack+protectedPV+b.en.length*12;
}
function resolveKnockouts(endAfter=true,blow=null){
  if(S.phase==='play')shieldCures();
  const down=inPlay().filter(u=>left(u.b)<=0),by=blow?.b&&sideOf(blow.b)>=0?unitOf(blow.b):null;
  const hitBy=u=>by&&!u.b.effectKO&&blow.struck.some(([v])=>v===u.b)?by:null;
  const gones=new Map(),routes=new Map(),losses=down.map(u=>{
    let n=u.b.c.prize;const extra=u.b.mark?.extra,seen=new Set();
    for(const {e,x} of auras('prize')){
      if(!e.test(u,x)||e.by&&!(hitBy(u)&&e.by(hitBy(u),x,u))||e.once&&seen.has(e.once)||e.coin&&!flip({i:x.i}))continue;
      if(e.once)seen.add(e.once);
      if(e.game){const used=S.ps[x.i].once||=[];if(used.includes(e.game))continue;used.push(e.game);}
      n+=value(e,x);
    }
    if(extra?.[1]===S.round)n+=extra[0];
    if(u.j===0&&hitBy(u))n+=S.ps[1-u.i].morePrize||0;
    const lost=auras('koLost').filter(({e,x})=>e.test(u,x)&&(!e.by||hitBy(u)&&e.by(hitBy(u),x)));if(lost.length)gones.set(u.b,lost.some(({e})=>e.all)?'all':'mon');
    const to=auras('prizeTo').find(({e,x})=>x.i===u.i&&(!e.own||x.b===u.b&&hitBy(u)));if(to)routes.set(u.b,to.e.to);
    return {...u,n:Math.max(0,n)};
  });
  for(const {i,j,b,n} of losses){
    const p=S.ps[i],rival=S.ps[1-i];
    const gone=gones.get(b);(b.salvage?p.h:gone?p.lost||=[]:p.discard).push(...b.stack);(gone==='all'?p.lost||=[]:p.discard).push(...b.en,...(b.tool?[b.tool]:[]));
    clean(b);p.b[j]=null;rival.ko++;
    if(S.t!==i){if(p.koRound!==S.round)p.koCards=[];p.koRound=S.round;p.koCards.push(b.c);}
    const prizes=rival.pr.splice(0,n);
    if(rival.tookRound!==S.round){rival.tookRound=S.round;rival.took=0;}rival.took+=prizes.length;
    (routes.get(b)==='lost'?rival.lost||=[]:routes.get(b)==='discard'?rival.discard:rival.h).push(...prizes);
    log(`${show(b.c.n)} nocauteado. ${names[1-i]} recebeu ${prizes.length} prêmio(s).`);
  }
  recycle();
  if(!losses.length&&S.ps.every(p=>p.pr.length&&p.b[0]))return;
  const scores=S.ps.map((p,i)=>Number(!p.pr.length)+Number(!S.ps[1-i].b.some(Boolean)));
  if(scores.some(Boolean)){
    if(scores[0]===scores[1]){win('draw','Nocautes simultâneos com condições de vitória iguais');return;}
    const w=scores[0]>scores[1]?0:1, reasons=[];
    if(!S.ps[w].pr.length)reasons.push('Seis prêmios conquistados');
    if(!S.ps[1-w].b.some(Boolean))reasons.push('Adversário sem Pokémon em jogo');
    win(w,reasons.join(' e '));return;
  }
  if(cfg.bot&&!S.ps[1].b[0])selectAIActive(S.ps[1]);
  const empty=S.ps.findIndex(p=>!p.b[0]);
  if(empty>=0){
    pending={kind:'promote',endAfter,who:empty};
    S.phase='promote';
  }
}
function attackDamage(p,b,v,at,discarded=0,kieran=0,bench=false){
  if(!v||!b||bench&&v.c.tera)return 0;
  const i=S.ps.indexOf(p),q=S.ps[1-i],u=unitOf(v),a=unitOf(b),flags={...at.sim?.flags},pierce=flags.pierce||any('pierce',b),types=typesOf(b);
  const bare=auras('bare').filter(({e,x})=>e.test(a,x)&&(!e.on||e.on(u,x)));if(bare.some(({e})=>e.resist))flags.noResist=true;if(flags.benchToo||any('lens',b))bench=false;
  let d=at.done?at.d:baseDamage(b,at);
  if(at.fx==='inferno')d=90*discarded;
  if(at.fx==='darkness'||at.fx==='blazing')d+=(at.fx==='darkness'?30:50)*(6-q.pr.length);
  if(at.fx==='whirlpool'&&filterOf('Pokémon ex or Pokémon V')(v.c,v))d+=90;
  if(at.fx==='moltres'&&filterOf('Pokémon ex')(v.c,v))d+=90;
  if(at.fx==='jaws'&&b.dmg>0)d+=150;
  if(at.fx==='fangs'&&p.b.some(x=>x&&filterOf('{D} Mega Evolution Pokémon ex')(x.c,x)))d+=120;
  if(at.fx==='stadium'&&!S.stadium)d=0;
  if(at.sim?.ops?.length)d=estimate(at.sim.ops,contextOf(i,b,{v,at,base:d,d:0,src:'attack',flags}));
  const sumOf=(type,fits)=>{const seen=new Set();return auras(type).reduce((n,{e,x})=>{if(!fits(e,x)||e.once&&seen.has(e.once))return n;if(e.once)seen.add(e.once);return n+value(e,x);},0);};
  const foe=u.i!==i;
  if(d>0&&foe)d=Math.max(0,d+sumOf('add',(e,x)=>e.test(a,x)&&e.vs(u,x)));
  if(d>0&&!bench){
    if(filterOf('Pokémon ex or Pokémon V')(v.c,v))d+=kieran;
    if(!flags.noWeak&&weakOf(v).some(t=>types.includes(t)&&!bare.some(({e})=>e.weak===true||e.weak===t)))d*=auras('weakTimes').find(({e,x})=>e.test(u,x)&&(!e.by||e.by(a,x)))?.e.n||2;
    if(!flags.noResist&&types.includes(v.c.resist)&&!auras('noResist').some(({e,x})=>e.test(u,x)))d-=auras('resistAs').find(({e,x})=>e.test(u,x))?.e.n||30;
  }
  if(d>0&&foe&&!pierce)d+=sumOf('more',(e,x)=>e.test(u,x)&&(!e.by||e.by(a,x,u)))-sumOf('less',(e,x)=>e.test(u,x)&&(!e.by||e.by(a,x,u)));
  d=Math.max(0,d);if(d>0&&foe&&!pierce&&any('half',v))d=Math.floor(d/20)*10;
  return d>0&&!pierce&&prevented(v,b,d)?0:d;
}
// Dano impresso, já com o "no próximo turno este ataque causa mais".
const baseDamage=(b,at)=>{const m=b.mark?.stronger;return m?.[1]===S.round&&m[0]===at.n?(m[2]??at.d+m[3]):at.d;};
function linearTarget(p,b,opponent,at){
  const score=(x,j)=>{const d=attackDamage(p,b,x,at,0,p.kieran||0,j>0);return d>0&&d>=hpOf(x)-x.dmg?100*d+x.c.prize:d;};
  return opponent.b.reduce((best,x,j)=>x&&score(x,j)>score(opponent.b[best],best)?j:best,0);
}
function perform(i,at,discardMap=[],energyId=null){
  if(!attackOK(i,at))return;
  const p=S.ps[i],q=S.ps[1-i],b=p.b[0];
  const targetIndex=at.fx==='linear'?linearTarget(p,b,q,at):0;
  if(!q.b[targetIndex])return;
  if(onceOf(at))(p.limits||=[]).push([onceOf(at),p.turn]);
  tally(i,b.c);b.used=[at.n,p.turn];((p.usedLast||={})[p.turn]||=[]).push({n:at.n,c:b.c,b});
  const finish=(d,x)=>{
    resolveKnockouts(true,x);
    const again=p.twice!==p.turn&&p.b[0]===b&&any('twice',b);
    if(again){p.twice=p.turn;if(pending)pending.endAfter=false;}
    fx={d,i,miss:!d&&at.d>0};locked=true;render();
    later(()=>{
      fx=null;locked=false;
      if(S.winner!==null||S.phase==='promote'){render();return;}
      if(again){log(show(b.c.n)+' pode atacar de novo.');render();if(isBot(i))later(ai,settle(300));return;}
      endTurn(i);
    },settle(550));
  };
  if(b.cond==='Confuso'&&!flip({i})){const k=b.confused||3;b.dmg+=10*k;log(show(b.c.n)+' está Confuso: coroa, o ataque falhou e ele recebeu '+k+' contadores de dano.');finish(0);return;}
  const shaky=b.mark?.shaky;
  if(shaky?.[1]===S.round&&!Array.from({length:shaky[0]},()=>flip({i})).every(Boolean)){log(show(b.c.n)+' tentou '+show(at.n)+': coroa, o ataque não aconteceu.');finish(0);return;}
  let total=0;
  if(at.fx==='inferno'){
    discardMap.forEach((n,j)=>{
      const unit=p.b[j];
      for(let k=0;unit&&k<n;k++){
        const idx=unit.en.findIndex(e=>e.t==='Fogo');
        if(idx<0)break;
        p.discard.push(...unit.en.splice(idx,1));total++;
      }
    });
    log(`Inferno X: ${total} energia(s) de Fogo descartada(s).`);
  }
  const x=contextOf(i,b,{src:'attack',at,base:baseDamage(b,at),d:0,flags:{...at.sim?.flags},struck:[]}),queue=[];
  play(i,(function*(){
  if(at.sim){x.known=new Map([...walk(at.sim.ops)].filter(o=>o.when?.first).map(o=>[o.when,o.when(x)]));yield* exec(at.sim.ops,x,queue);}
  if(x.stop){log(show(b.c.n)+' usou '+show(at.n)+', mas o ataque não fez nada.');return;}
  at=x.at;
  const v=q.b[targetIndex],hitting=at.sim?{...at,d:x.base,fx:'',done:true,sim:{ops:[],flags:x.flags}}:at;
  if(v){
    const d=attackDamage(p,b,v,hitting,total,p.kieran||0,targetIndex>0);
    if(!d&&hitting.d>0&&prevented(v,b,hitting.d))log(show(v.c.n)+' está protegido do dano.');
    x.target=v;x.d=strike(x,v,d);
    log(`${show(b.c.n)} usou ${show(at.n)} em ${show(v.c.n)}: ${x.d} de dano.`);
  }
  if(at.eff&&!at.sim&&!at.fx)log('Efeito não simulado de '+show(at.n)+': '+pt(at.eff));
  if(at.fx==='charge'){
    const recipient=p.b.filter(Boolean).sort((x,y)=>activeScore(p,y,v)-activeScore(p,x,v))[0];
    const needs=attacks(p,recipient).flatMap(a=>Object.keys(a.c)).filter(t=>t!=='C');
    for(let j=0;j<2;j++){
      const energy=p.d.find(c=>basicEnergy(c)&&needs.includes(c.t)&&!recipient.en.some(e=>e.t===c.t))||p.d.find(basicEnergy);
      if(!energy)break;
      recipient.en.push(take(p.d,energy.id));
    }
    shuffle(p.d);log('Carga Ardente ligou energias a '+show(recipient.c.n)+'.');
  }
  if(at.fx==='lock')b.block=p.turn+1;
  if(at.fx==='items')q.items=true;
  if(at.fx==='recoil')b.dmg+=10;
  if(at.fx==='flareRecoil')b.dmg+=60;
  if(at.fx==='blazing'&&b.en.length){
    const discarded=energyId?take(b.en,energyId):b.en.pop();
    if(discarded)p.discard.push(discarded);
  }
  if(at.fx==='destructive'&&v?.en.length&&!effectBlocked(v)){
    const heads=flip({i});
    log('Chama Destruidora: '+(heads?'cara':'coroa')+'.');
    if(heads)q.discard.push(v.en.pop());
  }
  if(at.fx==='drain')b.dmg=Math.max(0,b.dmg-30);
  if(at.fx==='draw2')draw(i,2);
  if(at.fx==='family'){
    for(let j=0;j<2&&findSlot(p)>0;j++){
      const card=searchTake(p,c=>c.k==='P'&&!c.stage,1)[0];
      if(card)place(i,card,findSlot(p));
    }
  }
  yield* exec(queue,x);
  yield* afterHit(x,x.struck);
  yield* fillActive(x);
  })(),()=>finish(x.d,x));
}
function endTurn(i){
  if(S.winner!==null)return;
  S.ps[i].items=false;S.phase='play';
  if(S.checked!==S.round){
    S.checked=S.round;
    play(i,checkup(i),()=>{resolveKnockouts();if(S.winner!==null||S.phase==='promote'){render();return;}endTurn(i);});
    return;
  }
  const again=S.again===i;S.again=null;
  start(again?i:1-i);
}
function available(p,c){const i=S.ps.indexOf(p);return c.k==='T'&&!locked_(i,c)&&(!c.sup||!p.support&&(!(p.turn===1&&S.first===i)||!!trainerSim[c.n]?.first))&&(c.sup||!p.items||toolsInGame.includes(c.n)||stadiums.includes(c.n))&&(!stadiums.includes(c.n)||S.stadium!==c.n&&p.stadiumTurn!==p.turn)}
function spend(p,c){take(p.h,c.id);p.discard.push(c);(p.played||=[]).push(c);if(c.sup)p.support=true;react(fire('onCard',{last:[]},(e,x)=>S.ps[x.i]!==p&&e.f(c)));}
function validCost(p,card,ids,n){return ids.length===n&&new Set(ids).size===n&&ids.every(id=>id!==card.id&&p.h.some(c=>c.id===id))}
function payCost(p,ids=[]){for(const id of ids)p.discard.push(take(p.h,id));}
function recover(p,f,n,to,ids){let pool=p.discard.filter(f);let cs=ids?ids.map(id=>pool.find(c=>c.id===id)).filter(Boolean):pool.slice(0,n);cs.slice(0,n).forEach(c=>{let x=take(p.discard,c.id);if(x)to.push(x)});if(to===p.d)shuffle(p.d)}
function playerTrainer(c){let p=mine();if(!available(p,c))return;if(plainSup(me,c)){playPlain(me,c);return;}let n=c.n;
if(trainerSim[n]?.run&&!stadiums.includes(n)){playTrainer(me,c);return}
if(['Energy Retrieval','Superior Energy Retrieval','Max Rod'].includes(n)&&noRecover(p)){log(show(n)+' não funciona: o adversário impede cartas do descarte de irem para a mão.');render();return}
if(toolsInGame.includes(n)){
  const unit=p.b[target];
  if(!unit||unit.tool)return;
  unit.tool=take(p.h,c.id);unit.toolTurn=p.turn;(p.played||=[]).push(c);log(names[me]+' ligou '+show(n)+' a '+show(unit.c.n)+'.');flush(me);return;
}
const draws=n==='Lacey'?(opp().pr.length<=3?8:4):n==="Professor's Research"?7:['Friends in Paldea','Nemona'].includes(n)?3:0;
if(draws){
  spend(p,c);
  if(n==='Lacey'){p.d=shuffle(p.d.concat(p.h));p.h=[];}
  if(n==="Professor's Research"){p.discard.push(...p.h);p.h=[];}
  draw(me,draws);log(names[me]+' usou '+show(n)+'.');sel=null;render();return;
}
if(n==='Rare Candy'){pending={kind:'candy',card:c.id};render();return}
if(n==='Switch'||n==="Boss's Orders"){pending={kind:n==='Switch'?'switch':'boss',card:c.id};render();return}
if(['Ultra Ball','Earthen Vessel','Superior Energy Retrieval'].includes(n)){pending={kind:'cost',card:c.id,n:n==='Earthen Vessel'?1:2};render();return}
if(['Nest Ball','Mega Signal','Dawn','Firebreather'].includes(n)){pending={kind:'search',card:c.id};render();return}
if(['Energy Retrieval','Energy Recycler','Super Rod','Max Rod'].includes(n)){pending={kind:'recover',card:c.id};render();return}
if(n==='Kieran'){pending={kind:'kieran',card:c.id};render();return}
if(n==="Professor Turo's Scenario"){
  const unit=target>0&&p.b[target];
  if(!unit){log("Professor Turo's Scenario: selecione antes o Pokémon do banco que volta para a mão.");render();return}
  spend(p,c);p.h.push(unit.c);p.discard.push(...unit.stack.filter(x=>x!==unit.c),...unit.en,...(unit.tool?[unit.tool]:[]));p.b[target]=null;target=0;
  log(names[me]+' usou '+show(n)+': '+show(unit.c.n)+' voltou para a mão.');sel=null;render();return;
}
if(n==='Glass Trumpet'){if(aiTrainer(p,c))sel=null;else log('Glass Trumpet precisa de um Pokémon Tera em jogo, um Incolor no banco e Energia básica no descarte.');render();return}
if(n==="Grimsley's Move"&&p.turn===1){log("Grimsley's Move só pode ser usado a partir do segundo turno.");render();return}
if(searchSpec(c,p)){pending={kind:'search',card:c.id};render();return}
if(Object.hasOwn(customCards,n)){if(!playOtherTrainer(p,c)){log(show(n)+' não teria efeito agora.');render();}return}
if(n==="Lillie's Determination"){spend(p,c);p.d=shuffle(p.d.concat(p.h));p.h=[];draw(me,p.pr.length===6?8:6);log(`${names[me]} usou ${show(n)}.`)}sel=null;render()}
function commitSearch(c,ids){let p=mine(),n=c.n,spec=searchSpec(c,p);let cs=ids.map(id=>p.d.find(x=>x.id===id)).filter(Boolean);if(n==='Nest Ball'&&(findSlot(p)<0||cs.length!==1))return;if(spec?.bench&&p.b.slice(1).filter(x=>!x).length<cs.length){err('Não há espaço no banco.');return}if(n==='Crispin'&&new Set(cs.map(x=>x.t)).size!==cs.length){err('Escolha Energias de tipos diferentes.');return}payCost(p,pending.paid);spend(p,c);for(let x of cs){take(p.d,x.id);if(n==='Nest Ball'||spec?.bench){const k=findSlot(p);p.h.push(x);place(me,x,k);p.b[k].played=false}else p.h.push(x)}shuffle(p.d);log(`${names[me]} usou ${show(n)}: ${cs.map(x=>show(x.n)).join(', ')||'nenhuma carta'}.`);pending=n==='Crispin'&&cs.length?{kind:'crispin',ids:cs.map(x=>x.id)}:null;sel=null;render()}
function benchFromDeck(p,filter,n){
  for(let j=0;j<n&&findSlot(p)>0;j++){
    const card=searchTake(p,filter,1)[0];
    if(card)place(1,card,findSlot(p));
    else break;
  }
}
function aiAbilities(p){
  if(p.turn===1&&p.b.some(b=>power(b)==='Fan Call')&&p.d.length>4){
    const got=searchTake(p,c=>c.k==='P'&&c.t==='Incolor'&&c.h<=100,Math.min(3,p.d.length-4));
    log('Chamado Ventiladoresco: '+got.length+' carta(s).');
  }
  for(const b of p.b){
    if(!b)continue;
    if(power(b)==='Sinister Surge'&&b.powerTurn!==p.turn&&p.d.length>2){
      const targets=p.b.slice(1).filter(x=>x?.c.t==='Sombrio'&&hpOf(x)-x.dmg>20);
      targets.sort((x,y)=>Number(y.c.n==='Mega Sharpedo ex')-Number(x.c.n==='Mega Sharpedo ex')||x.en.length-y.en.length);
      const t=targets[0];
      if(t&&searchTake(p,c=>c.k==='E'&&c.t==='Sombrio',1,t.en).length){
        b.powerTurn=p.turn;t.dmg+=20;log('Surto Sinistro ligou energia e colocou 2 marcadores em '+show(t.c.n)+'.');
      }
    }
    if(power(b)==='Trade'&&b.powerTurn!==p.turn&&p.h.length>0&&p.h.length<5&&p.d.length>5){
      b.powerTurn=p.turn;
      p.discard.push(p.h.splice(p.h.findIndex(c=>c.k==='T')>=0?p.h.findIndex(c=>c.k==='T'):0,1)[0]);
      draw(1,2);log("N's Zoroark ex usou Troca.");
    }
  }
}
function aiTrainer(p,c){
  const n=c.n,b=p.b[0],size=p.d.length;
  if(trainerSim[n]?.run&&!stadiums.includes(n)&&!npcOwn.has(n))return playTrainer(1,c);
  if(['Energy Retrieval','Superior Energy Retrieval','Max Rod'].includes(n)&&noRecover(p))return false;
  if(Object.hasOwn(customCards,n)&&!toolsInGame.includes(n)){
    return playOtherTrainer(p,c);
  }else if(Object.hasOwn(customCards,n)){
    const rule=toolFx[n],unit=rule&&p.b.find(x=>x&&!x.tool&&(!rule.fits||rule.fits(x.c,x)));
    if(!unit)return false;
    unit.tool=take(p.h,c.id);unit.toolTurn=p.turn;(p.played||=[]).push(c);
  }else if(n==='Rare Candy'){
    const pair=p.h.filter(x=>x.k==='P').flatMap(x=>p.b.map((_,j)=>[x,j])).find(([x,j])=>canEvo(p,x,j,true));
    if(!pair)return false;
    spend(p,c);evolve(1,pair[0],pair[1],true);
  }else if(n==='Firebreather'||n==='Mega Signal'){
    const filter=n==='Mega Signal'?megaEx:x=>basicEnergy(x)&&x.t==='Fogo';
    if(size<8||!p.d.some(filter))return false;
    spend(p,c);searchTake(p,filter,n==='Mega Signal'?1:Math.min(7,size-7));
  }else if(['Energy Retrieval','Superior Energy Retrieval','Energy Recycler','Super Rod','Max Rod'].includes(n)){
    const toDeck=['Energy Recycler','Super Rod'].includes(n),filter=x=>basicEnergy(x)||n.endsWith('Rod')&&x.k==='P';
    const costs=n==='Superior Energy Retrieval'?p.h.filter(x=>x!==c&&x.k==='T'&&!x.sup).slice(0,2):[];
    if(p.discard.filter(filter).length<2||toDeck&&size>12||n==='Superior Energy Retrieval'&&costs.length<2)return false;
    spend(p,c);recover(p,filter,({'Energy Retrieval':2,'Superior Energy Retrieval':4,'Super Rod':3})[n]||5,toDeck?p.d:p.h);
    payCost(p,costs.map(x=>x.id));
  }else if(n==='Punk Helmet'||n==='Sparkling Crystal'||n==='Rescue Board'){
    const unit=n==='Punk Helmet'?p.b.find(x=>x?.c.t==='Sombrio'&&!x.tool):n==='Sparkling Crystal'?p.b.find(x=>x?.c.tera&&!x.tool):b&&!b.tool?b:null;
    if(!unit)return false;
    unit.tool=take(p.h,c.id);
  }else if(n==='Buddy-Buddy Poffin'||n==='Nest Ball'){
    const filter=x=>x.k==='P'&&!x.stage&&(n==='Nest Ball'||x.h<=70);
    if(findSlot(p)<0||size<5||!p.d.some(filter))return false;
    spend(p,c);benchFromDeck(p,filter,n==='Nest Ball'?1:Math.min(2,size-4));
  }else if(n==='Great Ball'){
    if(size<5||p.h.length>5||p.b.filter(Boolean).length>=5)return false;
    spend(p,c);
    const first=p.d.slice(0,7).filter(x=>x.k==='P');
    const match=first.find(x=>p.b.some(unit=>evoName(unit?.c)===x.prev))||first[0];
    if(match)p.h.push(take(p.d,match.id));
    shuffle(p.d);
  }else if(n==='Ultra Ball'||n==='Earthen Vessel'){
    const count=n==='Ultra Ball'?2:1, filter=n==='Ultra Ball'?x=>x.k==='P'&&p.b.some(unit=>evoName(unit?.c)===x.prev):basicEnergy;
    const costs=p.h.filter(x=>x!==c&&x.k==='T'&&!x.sup);
    if(size<6||costs.length<count||!p.d.some(filter)||n==='Earthen Vessel'&&p.h.some(x=>x.k==='E'))return false;
    for(const cost of costs.slice(0,count))p.discard.push(take(p.h,cost.id));
    spend(p,c);searchTake(p,filter,n==='Ultra Ball'?1:2);
  }else if(n==='Crispin'){
    if(size<5||!p.d.some(basicEnergy))return false;
    spend(p,c);
    const types=[...new Set(p.d.filter(basicEnergy).map(x=>x.t))];
    const needs=attacks(p,b).flatMap(a=>Object.keys(a.c)).filter(t=>t!=='C');
    types.sort((x,y)=>Number(needs.includes(y)&&!b.en.some(e=>e.t===y))-Number(needs.includes(x)&&!b.en.some(e=>e.t===x)));
    searchTake(p,x=>basicEnergy(x)&&x.t===types[0],1,b.en);
    if(types[1])searchTake(p,x=>basicEnergy(x)&&x.t===types[1],1);
  }else if(n==="Grimsley's Move"){
    if(p.turn===1||findSlot(p)<0||size<5)return false;
    if(p.b.filter(Boolean).length>=5)return false;
    spend(p,c);
    const top=p.d.splice(0,7);
    const dark=top.filter(x=>x.k==='P'&&x.t==='Sombrio');
    const match=dark.find(x=>x.stage)||dark[0];
    p.d.push(...shuffle(top.filter(x=>x!==match)));
    if(match){p.h.push(match);place(1,match,findSlot(p));}
  }else if(n==='Dawn'){
    if(size<7||p.h.length>5)return false;
    const stages=[0,1,2].filter(stage=>p.d.some(x=>x.k==='P'&&x.stage===stage&&(!stage?p.b.filter(Boolean).length<4:p.b.some(t=>t&&evoName(t.c)===x.prev))));
    if(!stages.length)return false;
    spend(p,c);
    for(const k of stages)searchTake(p,x=>x.k==='P'&&x.stage===k&&(!k||p.b.some(t=>t&&evoName(t.c)===x.prev)),1);
  }else if(n==="Boss's Orders"){
    if(!b||!chance(AGGRO)||!attacks(p,b).some(a=>attackOK(1,a)))return false;
    const threat=attacks(p,b).filter(a=>attackOK(1,a));
    const damage=x=>Math.max(...threat.map(a=>attackDamage(p,b,x,a)));
    const front=mine().b[0];
    const j=mine().b.findIndex((x,k)=>k>0&&x&&damage(x)>=hpOf(x)-x.dmg&&damage(front)<hpOf(front)-front.dmg);
    if(j<0)return false;
    spend(p,c);swap(mine(),j);
  }else if(n==='Switch'){
    if(!b||!p.b.slice(1).some(Boolean))return false;
    const enemy=mine().b[0], score=activeScore(p,b,enemy);
    if(!p.b.slice(1).some(x=>x&&activeScore(p,x,enemy)>score+30))return false;
    spend(p,c);selectAIActive(p,true);
  }else if(n==='Glass Trumpet'){
    const bench=p.b.slice(1).filter(x=>x?.c.t==='Incolor');
    if(!p.b.some(x=>x?.c.tera)||!bench.length||!p.discard.some(basicEnergy))return false;
    spend(p,c);
    for(const x of bench.slice(0,2)){
      const energy=p.discard.find(basicEnergy);
      if(energy)x.en.push(take(p.discard,energy.id));
    }
  }else if(n==='Kieran'){
    if(!b||mine().b[0]?.c.prize<2)return false;
    const best=Math.max(0,...attacks(p,b).filter(a=>attackOK(1,a)).map(a=>attackDamage(p,b,mine().b[0],a)));
    if(!best||best>=hpOf(mine().b[0])-mine().b[0].dmg)return false;
    spend(p,c);p.kieran=30;
  }else if(n==="Professor Turo's Scenario"){
    const unit=p.b.find((x,j)=>j>0&&x&&x.dmg>hpOf(x)*.7);
    if(!unit)return false;
    spend(p,c);
    p.h.push(unit.c);p.discard.push(...unit.stack.filter(x=>x!==unit.c),...unit.en,...(unit.tool?[unit.tool]:[]));
    p.b[p.b.indexOf(unit)]=null;
  }else{
    const remix=n==='Lacey'||n==="Lillie's Determination";
    const draws=n==='Lacey'?(mine().pr.length<=3?8:4):n==="Lillie's Determination"?(p.pr.length===6?8:6):n==="Professor's Research"?7:['Friends in Paldea','Nemona'].includes(n)?3:0;
    if(!draws||p.h.length>(chance(SAVE)?4:6)||size+(remix?p.h.length-1:0)-draws<4)return false;
    spend(p,c);
    if(remix){p.d=shuffle(p.d.concat(p.h));p.h=[];}
    if(n==="Professor's Research"){p.discard.push(...p.h);p.h=[];}
    draw(1,draws);
  }
  log(names[S.ps.indexOf(p)]+' usou '+show(n)+'.');return true;
}
function ai(){
  if(cfg.tutor)return tutorAI();
  if(S.t!==1||S.phase!=='play'||S.winner!==null)return;
  const p=opp();
  if(!p.b[0]&&!selectAIActive(p)){win(0,'Adversário sem Pokémon em jogo');render();return;}
  // Para quando algo acabou o turno ou espera a resposta da pessoa; a resposta chama a vez de novo.
  const stopped=()=>{
    const over=p.over===S.round;
    if(S.phase==='play'&&S.winner===null&&!pending&&!over)return false;
    if(over&&S.phase==='play'&&S.winner===null&&!pending)later(()=>endTurn(1),settle(350));
    render();return true;
  };
  if(stopped())return;
  for(const c of p.h.filter(x=>canBench(1,x))){
    // Proteção do banco: evita expor quem vale mais prêmios sem evolução a caminho.
    const exposed=c.prize>1&&p.b.filter(Boolean).length>2&&!p.h.some(x=>x.prev===evoName(c));
    if(exposed&&chance(GUARD))continue;
    const slot=findSlot(p);if(slot>0){place(1,c,slot);flush(1);if(stopped())return;}
  }
  for(let j=0;j<p.b.length;j++){
    const b=p.b[j];if(!b)continue;
    const ready=attacks(p).some(at=>payable(p.b[0],at)),choices=p.h.filter(c=>canEvo(p,c,j)&&!(ready&&endsTurn(c,b)));
    choices.sort((a,b)=>((b.n==='Sylveon'&&mine().b[0]?.c.prize>1?500:b.h)-(a.n==='Sylveon'&&mine().b[0]?.c.prize>1?500:a.h)));
    if(choices.length&&(chance(PLAN)||chance(AGGRO))){evolve(1,chance(PLAN)?choices[0]:anyOf(choices),j);flush(1);if(stopped())return;}
  }
  aiAbilities(p);if(stopped())return;
  aiPowers(p);flush(1);if(stopped())return;
  let opposite=mine().b[0],front=p.b[0];
  const readyBench=p.b.slice(1).some(x=>x&&activeScore(p,x,opposite)>activeScore(p,front,opposite)+40);
  const cost=retreatCost(front);
  const rescue=front.dmg>0&&threatened(front)&&p.b.slice(1).some(x=>x&&!threatened(x))&&chance(GUARD)&&!chance(RISK);
  if((readyBench&&chance(PLAN)&&(cost<3||!chance(SAVE))||rescue)&&canRetreat(p)&&p.b.some((b,j)=>j>0&&b)){
    if(retreatPaid(1))selectAIActive(p,true);
    flush(1);if(stopped())return;
  }
  for(const card of [...p.h])if(S.phase==='play'&&S.winner===null&&!pending&&p.over!==S.round&&p.h.includes(card)&&available(p,card)&&!card.sup&&(chance(PLAN)||Math.random()<.6))aiTrainer(p,card);
  if(stopped())return;
  front=p.b[0];
  // Planejamento: com o ativo pronto, prepara o próximo atacante no banco.
  const next=attacks(p,front).every(a=>payable(front,a))?p.b.findIndex((x,j)=>j>0&&x&&attacks(p,x).some(a=>!payable(x,a))):-1;
  const spot=next>0&&chance(PLAN)?next:0,taker=p.b[spot],energies=p.h.filter(c=>c.k==='E');
  const needs=attacks(p,taker).flatMap(a=>Object.keys(a.c)).filter(t=>t!=='C');
  const energy=chance(PLAN)?energies.find(c=>needs.includes(c.t)&&!taker.en.some(e=>e.t===c.t))||energies.find(c=>needs.includes(c.t))||energies[0]:anyOf(energies);
  if(energy){attach(1,energy,spot);flush(1);if(stopped())return;}
  const supporters=p.h.filter(c=>c.sup&&available(p,c));
  supporters.sort((a,b)=>Number(b.n==='Crispin'||b.n==="Boss's Orders")-Number(a.n==='Crispin'||a.n==="Boss's Orders"));
  for(const card of supporters)if(aiTrainer(p,card))break;
  flush(1);if(stopped())return;
  aiPowers(p);if(stopped())return;
  front=p.b[0];opposite=mine().b[0];
  let options=attacks(p,front).filter(a=>attackOK(1,a)&&(a.fx!=='stadium'||S.stadium));
  const selfHit=a=>a.fx==='recoil'?10:a.fx==='flareRecoil'?60:a.sim?.self||0;
  const safe=options.filter(a=>selfHit(a)<hpOf(front)-front.dmg&&!a.sim?.coins&&a.fx!=='lock'&&!a.sim?.lock);
  if(safe.length&&!chance(RISK))options=safe;
  // Quem não explora fraquezas escolhe o ataque como se elas não existissem.
  const seen=chance(EXPLOIT)?opposite:{...opposite,c:{...opposite.c,weak:'',resist:''}};
  const frugal=chance(SAVE);
  const fire=p.b.map(unit=>unit?.en.filter(card=>card.t==='Fogo').length||0);
  const totalFire=fire.reduce((sum,count)=>sum+count,0);
  const evaluation=a=>(a.fx==='linear'?(()=>{const j=linearTarget(p,front,mine(),a);return attackDamage(p,front,mine().b[j],a,0,p.kieran,j>0);})():attackDamage(p,front,seen,a,a.fx==='inferno'?totalFire:0,p.kieran))-(frugal&&a.sim?.drop?30:0)+(a.fx==='draw2'&&p.d.length>5?12:0)+(a.fx==='family'&&findSlot(p)>=0&&p.d.length>5?12:0)+(a.fx==='items'?4:0)+(a.sim?.bonus(contextOf(1,front,{src:'attack',at:a,base:a.d,d:0,flags:{}}))||0);
  options=options.filter(a=>worthIt(1,a));
  options.sort((a,b)=>evaluation(b)-evaluation(a));
  if(!chance(PLAN))shuffle(options);
  // Agressividade baixa às vezes segura um ataque que não nocauteia.
  if(options.length&&evaluation(options[0])<hpOf(opposite)-opposite.dmg&&Math.random()<(1-S.level[AGGRO]/100)*.35)options=[];
  render();
  if(options.length){
    const attack=options[0];
    let discard=[];
    if(attack.fx==='inferno'){
      let needed=0;
      if(!frugal)needed=totalFire;
      while(needed<totalFire&&attackDamage(p,front,opposite,attack,needed,p.kieran)<hpOf(opposite)-opposite.dmg)needed++;
      discard=fire.map(count=>{
        const amount=Math.min(count,needed);
        needed-=amount;
        return amount;
      });
    }
    later(()=>perform(1,attack,discard),settle(300));
  }
  else{log(names[1]+' encerrou o turno.');later(()=>endTurn(1),settle(350));}
}
// Uma bolinha por carta; a especial mostra quantas Energias vale agora e se serve para qualquer tipo.
const slotsOf=p=>Math.max(5,benchSize(p),benched(p).length);
// Quem já está no Banco e, depois, as vagas que o limite de agora permite.
const benchHTML=i=>{const p=S.ps[i];let free=slotsOf(p)-benched(p).length;return p.b.slice(1).map((b,j)=>b||free-->0?pokeHTML(b,j+1,i):'').join('');};
function orbHTML(e,b){
  const units=e.special?energyUnits(e,b):[[e.t]],wild=units.includes(ANY),t=!wild&&units[0]?.[0]||e.t;
  return `<i class="orb${wild?' wild':''}" title="${escapeCardText(e.special?show(e.n)+': vale '+units.length:e.t)}" style="--pc:${color[t]}">${units.length>1?`<b>${units.length}</b>`:sym[t]}</i>`;
}
function pokeHTML(b,j,i){
  if(!b)return `<div class="slot">Vazio</div>`;
  const c=b.c,full=hpOf(b),left=Math.max(0,full-b.dmg),share=100*left/full;
  return `<div class="poke ${i===me&&target===j&&(j||sel!==null)?'sel':''} ${fx&&j===0?(fx.i===i?'strike':''):''}" role="button" tabindex="0" aria-label="Ver ${escapeCardText(show(c.n))}, ${left} de ${full} PV" data-act="target" data-j="${j}" data-i="${i}" style="--pc:${color[c.t]}"><div class="name">${escapeCardText(show(c.n))}</div>${cardArt(c)}`
    +`<div class="plate"><div class="tiny"><b>${left}</b>/${full}</div><div class="hp"><i class="${share>50?'':share>25?'mid':'low'}" style="width:${share}%"></i></div></div>`
    +`<div class="energies">${b.en.map(e=>orbHTML(e,b)).join('')}</div>`
    +(b.tool?`<button type="button" class="card-info tool" data-inspect="${b.tool.id}" aria-label="Ver ${escapeCardText(show(b.tool.n))}">${escapeCardText(show(b.tool.n))}</button>`:'')+(conditionsOf(b).length?`<span class="cond">${conditionsOf(b).join(' · ')}</span>`:'')+'</div>';
}
function stats(i){let p=S.ps[i];return `<div class="stats"><strong>${escapeCardText(names[i])}</strong><span class="deckname">${escapeCardText(deckName(i))}</span><span class="statpill">Deck <b>${p.d.length}</b></span><span class="statpill ${audit(i)?'audit-ok':'audit-fail'}">${audit(i)?'60/60 íntegras':'Inventário inconsistente'}</span><span class="statpill">Mão <b>${p.h.length}</b></span>${pileHTML(i)}<span class="prizes"><span class="prize-count" title="Prêmios já pegos"><span>Prêmios </span><b>${6-Math.min(6,p.pr.length)}/6</b></span>${Array.from({length:6},(_,j)=>`<i class="prize ${j<6-p.pr.length?'won':''}"></i>`).join('')}</span></div>`}
function hand(i=me){return S.ps[i].h.map(c=>`<div class="handcard ${sel===c.id?'chosen':''}" style="--pc:${color[c.t]}" role="button" tabindex="0" aria-label="Selecionar ${escapeCardText(cardName(c))}" aria-pressed="${sel===c.id}" data-act="hand" data-id="${c.id}"><strong>${escapeCardText(cardName(c))}</strong>${cardArt(c)}<em>${c.k==='P'?`${c.h} PV · ${c.stage?'Estágio '+c.stage:'Básico'}`:c.k==='E'?(c.special?'Energia especial':'Energia básica'):c.sup?'Apoiador':stadiums.includes(c.n)?'Estádio':toolsInGame.includes(c.n)?'Ferramenta':'Item'}</em>${sel===c.id?cardInfoButton(c):''}</div>`).join('')}
const btn=(s,act,extra='',disabled=false,cl='')=>`<button class="${cl}" data-act="${act}" ${extra} ${disabled?'disabled':''}>${s}</button>`;
function choiceHTML(){if(!pending||locked||actor()!==me)return '';let p=mine(),r=pending,c=p.h.find(x=>x.id===r.card),html='';
if(r.kind==='mulligan')return `<div class="choice">O adversário não tinha Pokémon Básico e embaralhou a mão. Você pode comprar ${r.max===1?'1 carta':'até '+r.max+' cartas'} a mais. <label>Comprar <select id="mulligan-count">${Array.from({length:r.max+1},(_,i)=>'<option'+(i===r.max?' selected':'')+'>'+i+'</option>').join('')}</select></label> ${btn('Confirmar','mulligan','','','gold')}</div>`;
if(r.kind==='ask')html=askHTML(r.q);
if(r.kind==='promote')html='Escolha um Pokémon do banco para assumir a posição ativa.';
if(r.kind==='reign')html=`Reino Infernal · ${r.left} energia(s) disponíveis. Clique nos seus Pokémon para distribuir. ${btn('Concluir','cancel')}`;
if(r.kind==='switch'||r.kind==='boss')html='Clique no Pokémon do banco que deseja tornar ativo.';
if(r.kind==='kieran')html='Kieran: '+btn('Trocar o Pokémon ativo','kieranSwitch','',!p.b.slice(1).some(Boolean))+' '+btn('+30 de dano contra ex ou V neste turno','kieranBoost');
if(r.kind==='crispin')html='Crispin: ligue uma das Energias a um Pokémon. A outra fica na mão.<div>'+p.h.filter(x=>r.ids.includes(x.id)).flatMap(x=>p.b.map((b,j)=>b?btn(x.t+' → '+show(b.c.n),'crispinAttach','data-id="'+x.id+'" data-j="'+j+'"'):'')).join(' ')+'</div>';
if(r.kind==='candy'){let pairs=[];p.h.filter(x=>x.k==='P'&&x.stage===2).forEach(x=>p.b.forEach((b,j)=>{if(canEvo(p,x,j,true))pairs.push(btn(`${show(b.c.n)} → ${show(x.n)}`,'candy',`data-id="${x.id}" data-j="${j}"`))}));html=pairs.join('')||'Nenhuma evolução disponível neste turno.'}
if(r.kind==='blazing')html='Escolha uma energia do Reshiram ex para descartar. '+p.b[0].en.map(x=>btn('Descartar '+x.t,'blazingConfirm','data-id="'+x.id+'"')).join(' ');
if(r.kind==='inferno'){let total=p.b.reduce((s,b)=>s+(b?.en.filter(x=>x.t==='Fogo').length||0),0);html=`Selecione as energias a descartar de cada Pokémon (90 de dano por energia).<div id="infernos">${p.b.map((b,j)=>b?`<label style="display:flex;justify-content:space-between;margin:4px">${show(b.c.n)}<select class="inferno-count" data-j="${j}">${Array.from({length:b.en.filter(x=>x.t==='Fogo').length+1},(_,n)=>`<option>${n}</option>`).join('')}</select></label>`:'').join('')}</div><strong id="forecast">0 de dano base · ${total} energias no campo</strong> ${btn('Lançar Inferno X','infernoConfirm','','', 'gold')}`}
if(r.kind==='cost')html=`Escolha ${show(r.n)} carta(s) para descartar.<div>${p.h.filter(x=>x.id!==c.id).map(x=>`<label class="pickcard"><input type="checkbox" class="costpick" value="${x.id}" aria-label="${escapeCardText(show(x.n))}">${cardArt(x)}</label>`).join('')}</div>${btn('Confirmar descarte (0/'+show(r.n)+')','costConfirm','',r.n>0,'gold')}`;
if(r.kind==='search'){let n=c.n,f=x=>true,max=1;if(n==='Nest Ball')f=x=>x.k==='P'&&!x.stage;if(n==='Mega Signal')f=megaEx;if(n==='Dawn'){f=x=>x.k==='P';max=3}if(n==='Firebreather'){f=x=>x.k==='E'&&x.t==='Fogo';max=7}if(n==='Ultra Ball')f=x=>x.k==='P';if(n==='Earthen Vessel'){f=basicEnergy;max=2}const spec=searchSpec(c,p);if(spec){f=spec.f;max=spec.max}r.max=max;html=`${n}: selecione até ${max} carta(s) do baralho.<div style="max-height:140px;overflow:auto">${p.d.filter(f).map(x=>`<label class="pickcard"><input type="checkbox" class="searchpick" value="${x.id}" aria-label="${escapeCardText(show(x.n))}">${cardArt(x)}</label>`).join('')||'Nenhuma carta elegível.'}</div>${btn('Confirmar busca','searchConfirm')}`}
if(r.kind==='recover'){let n=c.n,max=({'Energy Retrieval':2,'Superior Energy Retrieval':4,'Energy Recycler':5,'Super Rod':3,'Max Rod':5})[n];r.max=max;html=`${n}: escolha até ${max} cartas.<div>${p.discard.filter(x=>basicEnergy(x)||['Super Rod','Max Rod'].includes(n)&&x.k==='P').map(x=>`<label class="pickcard"><input type="checkbox" class="recpick" value="${x.id}" aria-label="${escapeCardText(show(x.n))}">${cardArt(x)}</label>`).join('')||'Descarte sem cartas elegíveis.'}</div>${btn('Recuperar','recoverConfirm')}`}
return `<div class="choice">${html}${!['promote','reign'].includes(r.kind)&&(r.kind!=='ask'||r.q.cancel)?' '+btn('Cancelar','cancel'):''}<div class="muted" id="err"></div></div>`}
// ---- Animações: comparam o campo antes e depois de cada desenho, sem tocar nas regras ----
const table=document.getElementById('tcg');
const layer=table.appendChild(document.createElement('div'));
layer.className='fx-layer';layer.setAttribute('aria-hidden','true');layer.inert=true;
let animated=true;
try{animated=localStorage.getItem('pokemon-tcg-animacoes')!=='nao';}catch{}
function toggleAnimations(){
  animated=!animated;layer.replaceChildren();motions=[];quietAt=cinemaFree=0;
  try{localStorage.setItem('pokemon-tcg-animacoes',animated?'sim':'nao');}catch{}
  render();
}
// Resultados de moeda (true = cara) à espera do próximo desenho.
let tosses=[];
let shown=new Map(),shownMatch=null,motions=[],quietAt=0,cinemaFree=0;
// Espera mínima do jogo, esticada até a animação em curso terminar.
const settle=ms=>Math.max(ms,quietAt-performance.now());
const isBig=c=>c.prize>1;
const nodeAt=(i,j)=>root.querySelector('.poke[data-i="'+i+'"][data-j="'+j+'"]');
function boxOf(node){
  let x=0,y=0;
  for(let n=node;n&&n!==table;n=n.offsetParent){x+=n.offsetLeft;y+=n.offsetTop;}
  if(node.closest('.hand'))x-=node.closest('.hand').scrollLeft;
  return {x,y,w:node.offsetWidth,h:node.offsetHeight};
}
const centerOf=b=>({x:b.x+b.w/2,y:b.y+b.h/2});
// Um redesenho troca os elementos, então cada movimento do campo guarda o início e é retomado.
const move=(unit,start,duration,frames,options={})=>motions.push({unit,start,duration,frames,...options});
function resume(now){
  motions=motions.filter(m=>shown.has(m.unit)&&m.start+m.duration>now);
  for(const m of motions){
    const {i,j}=shown.get(m.unit),node=nodeAt(i,j),el=m.part?node?.querySelector(m.part):node;
    if(el)el.animate(m.frames,{duration:m.duration,easing:m.easing||'ease-out',fill:'backwards'}).currentTime=now-m.start;
  }
}
// Elemento solto na camada de efeitos, removido quando termina.
function spark(el,box,wait,duration,frames,options={}){
  Object.assign(el.style,{left:box.x+'px',top:box.y+'px',width:box.w+'px',height:box.h+'px',opacity:0});
  layer.append(el);
  el.animate(frames,{delay:wait,duration,easing:'ease-out',fill:'forwards',...options}).finished.then(()=>el.remove(),()=>{});
  return el;
}
const shape=(name,tone)=>{const el=document.createElement('div');el.className=name;el.style.setProperty('--pc',tone);return el;};
const around=(p,size)=>({x:p.x-size/2,y:p.y-size/2,w:size,h:size});
function ring(p,size,wait,tone,duration=520){
  spark(shape('fx-ring',tone),around(p,size),wait,duration,[{opacity:1,transform:'scale(.15)'},{opacity:0,transform:'scale(1)'}]);
}
function burst(p,size,wait,tone,duration=600){
  spark(shape('fx-burst',tone),around(p,size),wait,duration,[{opacity:1,transform:'scale(.2)'},{opacity:.9,transform:'scale(.8)',offset:.3},{opacity:0,transform:'scale(1.15)'}]);
}
function rays(p,size,wait,tone,duration){
  spark(shape('fx-rays',tone),around(p,size),wait,duration,[{opacity:0,transform:'scale(.3) rotate(0)'},{opacity:.95,transform:'scale(1) rotate(35deg)',offset:.3},{opacity:.8,offset:.75},{opacity:0,transform:'scale(1.2) rotate(100deg)'}],{easing:'linear'});
}
function quake(wait,force){
  root.parentElement.animate([0,1,-1,.7,-.5,.2,0].map(k=>({transform:'translate('+k*force+'px,'+-k*force*.6+'px)'})),{delay:wait,duration:380});
}
function ghostOf(node){
  const el=node.cloneNode(true);
  el.classList.remove('sel','hit','strike');
  el.querySelectorAll('img').forEach(x=>{x.loading='eager';});
  return el;
}
// Centro do campo, sempre dentro da parte visível da tela.
function stagePoint(){
  const field=root.querySelector('.field,.coin'),p=centerOf(boxOf(field)),top=-table.getBoundingClientRect().top;
  return {x:p.x,y:Math.max(top+150,Math.min(top+innerHeight-150,p.y))};
}
// Entrada de ex: a carta gira no centro, se apresenta e cai no lugar. Devolve o tempo até a queda.
const cinemaTime=1250;
function cinema(c,node,from,wait){
  const to=centerOf(boxOf(node)),mid=stagePoint(),tone=color[c.t],land=cinemaTime*.84;
  const w=150,h=206,shift=(p,rest)=>'translate('+(p.x-mid.x)+'px,'+(p.y-mid.y)+'px) '+rest;
  spark(shape('fx-dim',tone),{x:0,y:0,w:table.clientWidth,h:table.clientHeight},wait,cinemaTime,[{opacity:0},{opacity:1,offset:.2},{opacity:1,offset:.7},{opacity:0}]);
  rays(mid,420,wait+120,tone,900);
  const art=shape('fx-card',tone);
  art.innerHTML=cardArt(c).replace('loading="lazy"','');
  spark(art,{x:mid.x-w/2,y:mid.y-h/2,w,h},wait,land,[
    {opacity:0,transform:shift(from,'scale(.35) rotateY(0)')},
    {opacity:1,transform:'translate(0,0) scale(1.12) rotateY(360deg)',offset:.36},
    {opacity:1,transform:'translate(0,0) scale(1) rotateY(360deg)',offset:.45},
    {opacity:1,transform:'translate(0,-6px) scale(1.04) rotateY(360deg)',offset:.76,easing:'ease-in'},
    {opacity:1,transform:shift(to,'scale(.42) rotateY(360deg)')}]);
  const title=shape('fx-title',tone);title.textContent=c.n;
  spark(title,{x:mid.x-170,y:mid.y+h/2+6,w:340,h:34},wait+380,560,[{opacity:0,transform:'translateY(14px) scale(.8)'},{opacity:1,transform:'none',offset:.25},{opacity:1,transform:'none',offset:.8},{opacity:0,transform:'scale(1.1)'}]);
  burst(to,230,wait+land,tone);ring(to,260,wait+land,'#ffe3a0');ring(to,190,wait+land+90,tone);quake(wait+land,6);
  return land;
}
// Nocaute: a carta treme, racha e voa em pedaços. No ex a carga é maior e termina em explosão.
function shatter(old,wait){
  const big=isBig(old.c),tone=color[old.c.t],{box}=old,at=centerOf(box);
  const charge=big?700:260,flight=big?950:650,cols=big?5:3,rows=big?6:4;sfx('ko',wait+charge,big?1.2:.9);
  const shake=Array.from({length:13},(_,k)=>{const f=(k%2?1:-1)*k*(big?.75:.4);return {opacity:1,transform:'translate('+f+'px,'+f*-.4+'px) rotate('+f*.35+'deg) scale('+(1+(big?k*.012:0))+')',filter:'brightness('+(1+k*(big?.16:.06))+') saturate('+(big?1+k*.08:1-k*.06)+')'};});
  const ghost=spark(ghostOf(old.node),box,wait,charge,shake,{easing:'linear'});
  ghost.style.opacity=1;
  if(big){
    const cracks=shape('fx-cracks',tone);
    spark(cracks,box,wait,charge,[{opacity:0},{opacity:.5,offset:.4},{opacity:1}],{easing:'ease-in'});
    rays(at,330,wait+charge*.45,tone,charge+350);
    burst(at,330,wait+charge,tone,750);ring(at,360,wait+charge,'#fff1c4',700);ring(at,260,wait+charge+120,tone,700);quake(wait+charge,11);
  }else burst(at,150,wait+charge,tone,420);
  const corner=(x,y)=>{const inner=x>0&&x<cols&&y>0&&y<rows;return [(x+(inner?Math.random()*.7-.35:0))/cols*100,(y+(inner?Math.random()*.7-.35:0))/rows*100];};
  const grid=Array.from({length:rows+1},(_,y)=>Array.from({length:cols+1},(_,x)=>corner(x,y)));
  for(let y=0;y<rows;y++)for(let x=0;x<cols;x++){
    const piece=ghostOf(old.node),quad=[grid[y][x],grid[y][x+1],grid[y+1][x+1],grid[y+1][x]];
    const cx=(x+.5)/cols,cy=(y+.5)/rows,push=(big?230:110)*(.6+Math.random()*.7);
    piece.style.clipPath='polygon('+quad.map(p=>p[0]+'% '+p[1]+'%').join(',')+')';
    piece.style.transformOrigin=cx*100+'% '+cy*100+'%';
    const dx=(cx-.5)*push+Math.random()*30-15,dy=(cy-.6)*push,turn=Math.random()*(big?540:260)-(big?270:130);
    spark(piece,box,wait+charge,flight,[
      {opacity:1,transform:'none',filter:'brightness('+(big?2.6:1.5)+')'},
      {opacity:1,transform:'translate('+dx*.8+'px,'+dy+'px) rotate('+turn*.6+'deg)',filter:'brightness(1.1)',offset:.45},
      {opacity:0,transform:'translate('+dx*1.25+'px,'+(dy+(big?150:90))+'px) rotate('+turn+'deg) scale(.5)',filter:'brightness(.7)'}]);
  }
  return charge+flight*.6;
}
// Joga as moedas para o alto; cada uma cai com a face sorteada. Devolve a duração.
function tossCoins(results){
  const seen=results.slice(0,8),mid=stagePoint(),size=seen.length>4?64:96,gap=size+16,time=1250,step=110;
  const total=time+(seen.length-1)*step+450;sfx('spin');seen.forEach((up,k)=>sfx('land',time*.8+k*step));
  spark(shape('fx-dim','#000'),{x:0,y:0,w:table.clientWidth,h:table.clientHeight},0,total,[{opacity:0},{opacity:.75,offset:.12},{opacity:.75,offset:.85},{opacity:0}]);
  seen.forEach((heads,k)=>{
    const x=mid.x+(k-(seen.length-1)/2)*gap,wait=k*step,face=heads?0:180,turns=1800+face;
    const coin=shape('fx-coin','#f6ce73');coin.innerHTML='<b>★</b><i>◆</i>';coin.style.fontSize=size*.5+'px';
    const pose=(y,turn,scale)=>'translateY('+y+'px) rotateX('+turn+'deg) scale('+scale+')';
    spark(coin,around({x,y:mid.y},size),wait,total-wait,[
      {opacity:1,transform:pose(150,0,.7),easing:'cubic-bezier(.2,.7,.4,1)'},
      {opacity:1,transform:pose(-130,turns*.52,1.35),offset:.32,easing:'cubic-bezier(.6,0,.8,.4)'},
      {opacity:1,transform:pose(0,turns,1),offset:.62,easing:'ease-out'},
      {opacity:1,transform:pose(-22,turns,1),offset:.69,easing:'ease-in'},
      {opacity:1,transform:pose(0,turns,1),offset:.75},
      {opacity:1,transform:pose(0,turns,1),offset:.94},
      {opacity:0,transform:pose(0,turns,1)}],{easing:'linear'});
    ring({x,y:mid.y+size*.2},size*2,wait+(total-wait)*.62,'#ffe3a0',420);
  });
  const title=shape('fx-title','#a35d27'),heads=results.filter(Boolean).length;
  title.textContent=results.length===1?(heads?'Cara!':'Coroa!'):heads+(heads===1?' cara':' caras')+' em '+results.length+' moedas';
  spark(title,{x:mid.x-170,y:mid.y+size*.75,w:340,h:34},total*.66,total*.34,[{opacity:0,transform:'scale(.6)'},{opacity:1,transform:'scale(1.12)',offset:.25},{opacity:1,transform:'none',offset:.85},{opacity:0}]);
  return total;
}
function enter(unit,x,before,start,now){
  const node=nodeAt(x.i,x.j),box=boxOf(node),at=centerOf(box),card=before.hand.get(unit.c.id);
  const from=card?centerOf(card):{x:at.x,y:x.i?-60:table.clientHeight};
  if(isBig(unit.c)){
    start=Math.max(start,cinemaFree);
    const land=cinema(unit.c,node,from,start-now);sfx('big',start-now);
    move(unit,start,cinemaTime,[{opacity:0},{opacity:0,offset:.83},{opacity:1,transform:'scale(1.14)',filter:'brightness(2)',offset:.84},{opacity:1,transform:'none',filter:'none'}],{easing:'linear'});
    cinemaFree=start+land+120;
    return start+cinemaTime;
  }
  sfx('card',start-now);
  move(unit,start,460,[
    {opacity:0,zIndex:4,transform:'translate('+(from.x-at.x)+'px,'+(from.y-at.y)*.6+'px) scale(1.25) rotate('+(x.i?-8:8)+'deg)'},
    {opacity:1,zIndex:4,transform:'translate(0,-12px) scale(1.12)',offset:.68},
    {opacity:1,zIndex:4,transform:'scale(.96)',offset:.85},{opacity:1,transform:'none'}]);
  ring(at,box.w*1.7,start-now+370,color[unit.c.t],420);
  return start+460;
}
function evolveInto(unit,x,old,before,start,now){
  const node=nodeAt(x.i,x.j),box=boxOf(node),at=centerOf(box),tone=color[unit.c.t],card=before.hand.get(unit.c.id);
  if(isBig(unit.c)){
    start=Math.max(start,cinemaFree);
    // A forma anterior continua no lugar até a nova cair sobre ela.
    const ghost=spark(ghostOf(old.node),box,start-now,cinemaTime*.84,[{opacity:1,filter:'none'},{opacity:1,filter:'brightness(2.4)'}]);ghost.style.opacity=1;
    return enter(unit,x,before,start,now);
  }
  const ghost=spark(ghostOf(old.node),box,start-now,420,[{opacity:1,filter:'brightness(1)'},{opacity:1,filter:'brightness(4)',offset:.6},{opacity:0,filter:'brightness(5)',transform:'scale(1.15)'}]);ghost.style.opacity=1;
  if(card)spark(shape('fx-burst',tone),around(centerOf(card),70),start-now,300,[{opacity:1,transform:'none'},{opacity:1,transform:'translate('+(at.x-centerOf(card).x)+'px,'+(at.y-centerOf(card).y)+'px) scale(.6)'}]);
  move(unit,start,760,[{filter:'brightness(4)'},{filter:'brightness(4)',transform:'scale(1.12)',offset:.45},{filter:'none',transform:'none'}]);
  burst(at,190,start-now+260,tone);ring(at,200,start-now+300,tone);
  return start+760;
}
function before(){
  const hand=new Map(),units=new Map();
  if(shownMatch!==S||!animated||calm())return null;
  root.querySelectorAll('[data-act=hand]').forEach(x=>hand.set(Number(x.dataset.id),boxOf(x)));
  for(const [unit,old] of shown){const node=nodeAt(old.i,old.j);if(node)units.set(unit,{...old,node,box:boxOf(node)});}
  return {hand,units};
}
// Dano, contadores, cura, condições e energia perdida: compara cada Pokémon antes e depois e desenha na camada fixa, que o redesenho da mesa não apaga.
const blows=new WeakSet();
const healthOf=b=>100*Math.max(0,left(b))/hpOf(b);
function floatText(text,kind,box,wait,size){
  const el=shape('fx-num '+kind,'');el.textContent=text;el.style.fontSize=size+'px';
  spark(el,{x:box.x-box.w,y:box.y+box.h*.28,w:box.w*3,h:size*1.1},wait,1150,[{opacity:0,transform:'scale(.4)'},{opacity:1,transform:'scale(1.3)',offset:.16},{opacity:1,transform:'scale(1)',offset:.3},{opacity:1,transform:'none',offset:.76},{opacity:0,transform:'translateY(-'+box.h*.22+'px)'}]);
}
function wounds(unit,old,box,wait){
  const d=unit.dmg-old.dmg,at=centerOf(box),size=Math.max(30,Math.min(88,box.w*.44)),now=performance.now(),blow=blows.delete(unit);
  const sick=conditionsOf(unit).filter(c=>!old.sick.includes(c)),lost=shown.has(unit)?old.energy.filter(e=>!unit.en.includes(e)):[];
  let end=0;
  lost.slice(0,6).forEach((e,k)=>{const orb=shape('fx-orb',color[e.t]);orb.textContent=sym[e.t];spark(orb,{x:box.x+box.w*.2+k*16,y:box.y+box.h*.8,w:24,h:24},wait+k*70,620,[{opacity:1,transform:'scale(1.4)'},{opacity:0,transform:'translateY(70px) rotate(140deg) scale(.7)'}]);end=500;});
  if(d>0&&!unit.effectKO){
    let hitAt=wait;
    if(blow){burst(at,box.w*1.5,wait,'#ff3b1f',420);sfx('hit',wait,Math.min(1.3,.6+d/250));}
    else{
      // Um contador para cada 10, caindo sobre a carta.
      const n=Math.min(13,Math.round(d/10)),side=Math.max(18,Math.min(34,box.w*.24)),cols=Math.min(4,n);
      for(let k=0;k<n;k++){
        const row=Math.floor(k/4),rows=Math.ceil(n/4),inRow=row===rows-1?n-row*4:cols,token=shape('fx-counter','');token.textContent='10';token.style.fontSize=side*.46+'px';if(k<8)sfx('counter',wait+k*60+250);
        spark(token,{x:at.x+(k%4-(inRow-1)/2)*side*1.08-side/2,y:at.y+(row-(rows-1)/2)*side*1.08-side/2+box.h*.02,w:side,h:side},wait+k*60,1250,[{opacity:0,transform:'translateY(-'+box.h*.7+'px) scale(1.7)',easing:'ease-in'},{opacity:1,transform:'none',offset:.22},{opacity:1,transform:'translateY(-5px)',offset:.3},{opacity:1,transform:'none',offset:.38},{opacity:1,transform:'none',offset:.84},{opacity:0,transform:'scale(.6)'}]);
      }
      hitAt=wait+250+n*60;
    }
    floatText('−'+d,blow?'blow':'counter',blow?box:{...box,y:box.y-box.h*.3},hitAt,size);
    if(shown.has(unit))move(unit,now+hitAt,420,[{transform:'none'},{transform:'translateX(9px) rotate(1.5deg)',filter:'brightness(1.7)',offset:.2},{transform:'translateX(-8px)',offset:.45},{transform:'translateX(5px)',offset:.7},{transform:'none'}]);
    end=Math.max(end,hitAt-wait+(blow?820:900));
  }else if(d<0){
    sfx('heal',wait);floatText('+'+-d,'heal',box,wait,size);ring(at,box.w*1.6,wait,'#52e08a',620);ring(at,box.w*1.2,wait+140,'#b8ffd2',620);end=Math.max(end,850);
  }
  if(d&&shown.has(unit))move(unit,now+wait,600,[{width:old.health+'%'},{width:healthOf(unit)+'%'}],{part:'.hp>i'});
  if(sick.length&&shown.has(unit)){sfx('sick',wait+(d>0?350:0));floatText(sick.join(' · '),'sick',{...box,y:box.y+box.h*.3},wait+(d>0?350:0),Math.max(17,size*.42));ring(at,box.w*1.5,wait,'#b26bff',620);end=Math.max(end,1150);}
  return end;
}
// Pilha de descarte: clicar abre todas as cartas, da última para a primeira.
const pileDialog=table.appendChild(document.createElement('dialog'));
pileDialog.id='pile';pileDialog.setAttribute('aria-labelledby','pile-title');
const pileHTML=i=>{const l=S.ps[i].discard;return '<button type="button" class="statpill pile" data-pile="'+i+'" aria-label="Ver o descarte de '+escapeCardText(names[i])+', '+l.length+' carta(s)"'+(l.length?'':' disabled')+'>'+(l.length?cardArt(l.at(-1)):'')+'<span>Descarte <b>'+l.length+'</b></span></button>';};
root.addEventListener('click',event=>{
  const i=event.target.closest('[data-pile]')?.dataset.pile;if(!i)return;
  const l=[...S.ps[i].discard].reverse();
  pileDialog.innerHTML='<div class="card-detail-head"><h2 id="pile-title">Descarte de '+escapeCardText(names[i])+' · '+l.length+'</h2><form method="dialog"><button type="submit" autofocus>Fechar</button></form></div><div class="pile-cards">'+l.map((c,k)=>'<button type="button" data-k="'+k+'" aria-label="Ver '+escapeCardText(cardName(c))+'">'+cardArt(c)+'</button>').join('')+'</div>';
  pileDialog.onclick=e=>{const k=e.target.closest('[data-k]')?.dataset.k;if(k)openCardDetails(l[k]);else if(e.target===pileDialog)pileDialog.close();};
  pileDialog.showModal();
});
pileDialog.addEventListener('error',onCardImage,true);
// ---- Som: gravações reais de cartas, fichas e dados ("Casino Audio", Kenney, CC0). Música: menu de Bi_N (CC BY 4.0), luta de cynicmusic (CC0). ----
const clips={"slide1": "SUQzBAAAAAAAIlRTU0UAAAAOAAADTGF2ZjYzLjEuMTAxAAAAAAAAAAAAAAD/+2DEAAAIvIEzoYRLoc8vJRDzDfgBBgKNBxpAqDBxeaIggq48Y7BcZLgBAuQAIGqE1PnPz5xBOs+FjlAkG8EFBjggcUD4n+o4IAxP4gzhAnLgR3SUOF6i/hE+AnEkQAJNFlM5swjZ3JcuLCaJ/m87ZVGtLRAmNs8w4FaygpFeol44q85ijJqj9MyNbUN/ei5IoYyHnpHfvCKSlGJ/p206yg+6YaPbGJrniwY5B45Iyq3qIBnup4IT+X+Im7IE/8IXAYbBWi/6d3/4I8Ken0IERFkAASwuRnFqZMZGQyXLyHnbKmzAVzSo2SEx3lthcs07yI3kDVlqcmLf2r5/GnYVrESmm9X/+2LEGwDPwYkoh5hVwdSwZZGDDfkYbF+ylr6N/lUjGOV/rZpeku5CJwuDy5iEGJs+JQP9Hky8I6720G7/sY/zewEh3PYarFhCB/IwUUoeCUxEbqYFMpGqRt+DK4ZAxNoAERl6KvkD8NmcGP0ECPu0x34y+kKoY5LDFXZHJB0xjptZOY2nrGVnrnGlVe/n9CGi/v+F4U5NYwpJyohLTBH0LRgNgBw5xlFxVyXQQNHZ1IHqZgq8BvTOxv6oviE+DYJyuK/No+IJ6YfP5q+qT+//4kXVH/9QAB6RSSuLUl6tP0pTJTxPDwUCGKxD2xC1TfLooMIigYQ2K9qddyjfZ2rfmQQO53XL//tgxBmAzxFnMQekb8IYL2ZQ9Jn4GGKu00coN3TGYsqjejWtLdRiiDeFcDxZucZnhQRLQBYZk1O6GUJPH8OTkiquE7IUyTU1NHtiEVrlsqu/k77+CUwtCOGZFN1thgBWg5R6VAdRmEoNI42VPG6tnq8guleCNo1SQ9nEYcGjxOTpZ82s2KXuOJJRpCuvrNRYEixhzHbUpyPjDSTCPelAPKEFHmDSkU2ZJMSTSYiTOITpa0u1x+3/ZFiff+P45fbGFLWv+8ZUxpXRe3K9Wavx5IprM6HQ0uy2/P/bf/8Kwfk1LzjTQAuS9HToC0SxcMKFm4uWK8dDl2pWtqZk45oREgYYqQvy//tgxBIA0N2NNoeZEYHsr2eQ9hh5iem79bZtuhHm3KLSoYmNWGMK3SZrPW6Shra9rXHrRtyLg4JjC2oF48UDmREOhBdCD2k33qB2eMLtpPPkVOecjgcYpz6oZZsPcj7OWRrHmW7ppSM46CDbaaszuxnHHTy/0dwa3dlpWCcFYS9gCwDw9ikdESWSyvIr5RMnzxMZEI5SEkuQ3khWNjtmZBd3n3+/p/UToyFw4yHmnZ9l3rNnld8auj3n2XdMYbZMmjwrEIz+JyN5HX3v03Puude9mRhf5a2N9c89LTtw+H5m0p4jwrn3kqszldRfbU+V0D7cU9t7aMgAATA0TsOMcZMECi7I//tgxAkAD0FxRYeYc8G8ran48w4Yt5dVJ84GB7Z/TE2INGc2UH2kekogiT24wyyraFGOe81iWapIt8+KKlF40fUH73Q/ajd+Uzt3OitJCBhq8Y7eyj13Izlwf1FOEMtbghuCD9geSEMShC3OuYIuvhkYXfOmxmUumPkic8lVh4uFchFAASCrglZ4I8PSZL6dilVhLDiP5DFFp8pC9PFj6mmRPPKzH++M130wZ5SPoUMzJ/dEKsRzu4Lco8Rf2UpfeFiN5RaIQev+8RcjqfnDk67/2c/LNU3CF63iInk9QkH8CCoIIh5BT5xrYAUqOKuHd0EVAAAE3yHk7MBGFuHrjHEbr9Ro//tixAwAT0VtTcY8wYHcrap48w34Y/QtjXgg0OL3rhMic0UZu7EFnbMM+5/+gVMwusISXMkRST0gcxTb0uxj99hmb6jv6GNf3kX3VkaT7rZ/238nWTl42TfMnco64/tqq9U+f1v5iE9/EbBpNMwOzHsQ/211N4q0XNOpoYSAQ06xuORjk+RJBzxNVFKiFo61Oc7PIWL7ogkfSmrSDQg2y3M09m/bH0qLPvKXbZvcvYfWgLJp2ldGAYGKDgq49b7CYSEJw7UI4wsJQ4sy/MIADd8L1AmRobe6+k+VTAxe/1LMOnKmUOwzcG5oBjsv5apZmJZ0dklZRALUHa+aM50qmGGZp5b9yv/7YMQLgA/EsXHssHSB3Y3t/cwxMAAACj2wJiAAo1FDMEXYuxrisbYAQAYACsGMQXIwxdcXv0jlCoAIBwt6OY7lRFc4EgzP41jlGHNc/67uhRKyPIQcXCDv1+9AwIBAwomXPpiCTG3p/U5ZPnNRwg2pbxPBABsE4YLg+OVE/Xu5oixwAEpFVPmUS0FR0aTNxnOinPjOYcIJisqA1amKTGw0tzK2KGeDrMqhphqDq6Zhh0XaSsV6EeWm0Dsv69sQXM/06IIERFPXXTk5eZYJx9crFp5MjqAxvBqsFX6CoK4lWrrOxdU8jlXFnr6sRP1txLBo8WoMAAAIpZ9VsYpl1QqC1BZIcP/7YMQIgI7M6VCsMSfBhQ2qdPYNMQEQ8PlJSGiw0lUoh4G5DIKIcvKStIIw+nXkKqEt9ExM2mlHpMs6sHiJDP+0YWe3G381b0k7KiUnVRX3y6daq0l4puyVZuYrntqttnf0xOeKjVtKunkWi5KTXNnrFhNxHCg5a1P9Y7rbAABTg7jbLiNqIZZ8EGRqeHEyfEMsJwOqY2CSalhNWlIZs0qz9nhhRkXDjT9hUuY4lHZhPxXhdrQO3K1+0vZAob8Wg//VnePinH9kV7V4KMyG885zf/5vf9h+I2E+/40IgAABJETaU7y8kvcBSDkSb1CSgKomxNzPfnWO5XowvcY3GZeZEfyWVP/7YMQUgZD5Gz8HsFPB662nZPSKcHdIdSyLiqanp6XSwoOWWFWtsoKAennt1eXR1eXtrC1dMQV0Lxi3PLE5walbI0qS1nfvA9jTMEDEO/LC3lTOZeru0mDBZkV/M+MJu6YoFSIxpFxWbAUSOIw7yY543Y6/sgAi/rSbRvSx3ExXjtQw5h2FcpiTmeuAvhayIQ5DXpsKZUHkYSUfKAVbJqIj5uViLFUlSpXIqpYuqumosY7KGWNPamdSYRpvXFBEhbUairJFKnMRpeQ9QAQjlhzqGVkwV2nZ3USrePnSQ+BA1V0ZE2+Uqf/C+dsG+jAScJRAAAAAELWDmQs6xiJA46thonQnTf/7YsQLAI+E2zmHsM8BuBqm7PSaKGTDpSowfq8TvFp2PicJz8HAFLlxSG6wgl3iopVLnMUKxIAFaaEgBSm08BFmiTdONkxE5ZQ70FiYHuaq6o5Mk8zQFVmX56KXr+L5xxoeJB5gaBEMwiGgoAnCcfYBb97PkYRTWfVUhCpZQIAGOwC+aZBzOPQmridCtJ+hbKQk0Fc3nQyDvH4pBeoPCwfGY2FhlJdtl6gJKRUaibys73k2fxv/xFpoWyFTreuMyqYsTWKE4dp1dpkuH1k6v/lc0oeokICywWfENqq1NgBiUUWUv6lLjuiKVQYa0AAAAEnQbYx1hEE/ONHJ05T+Sy5LwhJdkcn/+2DEDgCPMU81h5h2wbWV5mD2GdjVwO8fpfi9mInn2hb1rcpwOUJJMUxphhjCjVZYGWeeZaOadb74PLhwXYb0tEsbb2WBgRxWlWoHTIFx9znijaHtlDy/rdptN2P9yNbD6pMN01C/t+X5A3arCKHa1TiaqUAGN81x6zTOkuStMs5EZHM9cq9rGSpj/A0KQ8HZsRSr1XSxusUyxqRJCAPqoCt9CkSSRtXhqjnEEqtLOuaK6J0/dpi0S0XtFgbB8O0CMq0RrcEBdx52sCtkZYCrlyYRWs2uTPKErrVZ5XqtJkkq0AAAABF0PeQ3YxJj8PkyjhUKJOVnTiCebYFgOcYHoBMqGwL/+2DEEoCNiKEzh6TOiZgXphGGDTB6ZZM4ocNKQSJ529JUtFEuTkGmZzEm779hR87MXPUtCxxNmCc3+8ReGjd8B4fvs0Pd/8d63swt6lt+v/9fAtDIOqHyXM6vl0CqIEACRXIfl+WO4wxDD+NosVIZU1cDZeX1IGyYX1B0eVKyn+PGrMIURmO3g0wHg6jY5qXzFmRmFCHIGlJB284RHm/rgog+KrWaVBdTByzMPuYsNaws9txJjj6RmiCrkC8wwPPfeipZ2aIkMqqwjxJRKErMh6P2GjE6fpxBYZA0LEzqNislxy6cDBuuxUKhpRsWcIXhoFIDPFpEE1CUoegQDD1Ejp0kwYv/+2DEIQALQFU3h6RqwYUTJjD2DHigLnV5hNKXNu8yPj1UxjyqUaHKAl9j9RgGzNBAMAAIBskSMqYAIsByOooOFIwfJRMXKzdgnHrSZpW44oWSOFK0mMx/AV/DkW0uGRrkT4Q/iscwQjaOCSAoaLPWZS8WGEZ46hM2HgI1IktJoM4/S8wy2tTEQ6o/Ov2Gagk3YgAwAAGUTsXytJOgi5n+0H+rTINMv64boSRsByHtSOYQV8JL5Sen4SIf9FmcohzFdcry1y+Qm9tK4MFgRGLYkyoeBlpadeeFpa50NhY2MqFE3GBLASnHlHkpVTcJpGW2SIKiTjAAEFoiB/GkhKjXBzNhkJ7/+2DEOwAMZKEvh5hvAZ2hJezzDdBTJJWGcb6PM8aPH6agefwbO5i4HXowm3hlRPGOH5GNumToWXPNHOKyCBz831UxRvVD2Js2R5cL5S+Ujv+pwRVFp9/D4yAlgQkoJS2WE5E+VLB9AmFKBLlzJKQAAECDckMupoF3JqlD/LYPWdyEWMhAZk0TURomsUaf01kSiO3Ujr8YI4bzFBtM/1dp0O5ecfc7acoKU6xsdh+UeZV+K1pTk/cmOfVhn/5CicKvZLHbgbpTBevSLz0qGYnZckjJGBOAGY8xuj5HK1RC5JRYbisfvGVSTGJBIQYWcSRaWdGZOlUmQ+sabv9MjKEt/K7TP0P/+2LETYBMqRUvh6RtAYMXZezzDeCPLVvbBsNzeidYFIhWAyBMrD5kobVQCCAi8XMLJR5km/xG0ePZGb3NsPVrBUSrQBnBmHYLaW01EIThmSIm85oH+fStaiYA5VJk6krEErTIONnkRAjOfmJaGRpgyPIjGP2eSJ92Nf2jspRWr7Wj81jxj/IiXz3+KxclPWGfZlnpwy/HyEgwYEWRlVzYkyygIWCyUCkIwQA9jsK3Qy+DgNBEyNGXIhOCCuGmDNoWlmElYoJAhC1wzI7KuQV+IIqYURBvf23h5ULLLxR1ugcyHNBqYEOmxKZ9IlBj08uGyKEnMr7lkn+WTr47FRa5F+0HKjFt//tgxGMAzFE7LIeYboGaJiVRhI0oL92NBiRYIQKwkyxuNKLv4+zoQ08kXn4NpIUUUDj9dFjT9gmadSC60+Ca0WEE+Sl4lFyd0QnA/Myh7mexNFYmp5uOY973O2how8skryfCZjMsqhwlzbPhNvT+n7t8lUvyPPxz4q8LgOYyOwT73ehA2DWy0yNLGhI7mRgIo73H4jphdUlurUJ4XqQ6g6IHC+DyVSaEpn/KD70qhqhbb/nMiDmQjIzJ/PgphrHLVctigpPx8NohNx8gVfuJhZR+TQBrCZRzjcii/eglNy1EYCIWhCmStgalDDurMgh7H9xcObj1qFUNbtyVBAVxJoHUWpXx//tgxHaATQ1TLIwYbQFyl2XhhgyoA7BzRGIvI3k+kG9kmXGGvcpkrJO1mJw+vVXuoMfeQ7uyFtJW6nKyb1ausiU8nT9lZLNpR4LlySr0HX/mZIA04ogADYN0uk5Ly/vD3LsYjGgW5VNKElhNNncOtQtyPwQA4et+MghQzP3V93MPIMGe9riF77TI/m8Rp1NmI3yRbsZq7NE5V+nSHu16DHRDcoYjVB8+zLR2b7IKqxVbrQcDty8KXwYo2kCYxBSRnsDYVEoKBArwfOpTJANXjw29ii9pYDQC2eG9E/RSVX5pX+MPjfjNNlh+Zfck0CYMUkbsx9YZKZlanf5+hEbnw+Zf/bCI//tgxIwADK1dL2wMUcmWKGWQ8Yp4jyy7uE6Km/hp2t6ywf++YW7x/qG5AyW11KVABAOzGNRMl9IWgVMXg6GpqN1DWVsMmZ51MxQKZ1ElgP3lsTySsI1aCepxIVHiLw/0JLL/mXC4eV+yZKhFOlutJik2T+ltNFWv9e07k7dSeurVZq/qpU/eZ1Pcpupx8gBq6AAHmDrI8lhYYxA8aGBUdPngeLjkSw+H1SWCvBST40aaeOAlB4hao78AE3M1hkJnFNTBgx3GEThbQmDC9fTMycYlYOjV1smRgq/6kaqXLciUy3B18lr+6UDf7qXLeLDQpXf/1LibC3/0tFJTRlOQABBXsh+H//tixJ6ADEUpLIewY8mPsOYw8YrpAoS9BgTSqKyQWEQ5FwwIZ/7Lj6tBPKpYCjxkqIr4KggYMKblVKQmx5YixjIeA90n2MjwbrOKkaWXcyv2Z38ddNZn7f7uvz99bH+837uhN8Vdn3pv6tNhy+IQJQQAAIIpVAbFyYqoDx8JZWMBwPvMiQMyQGTQHOiR7A0qOcNjYk9NZOTlXJUq1hGZZZTs8slNIW6i6DTBhDL26WFQPse4waqNKG/HIdBB3T+XcIsvDzJ3ZWz/0HzIoVPVsUa4Qi9TLp8+dE4cSAlCBlaookM7ATBsIiGAI4RAyRMQOID4UULewW3Qg4Y6VxLHnxLwpu820//7YMS0AA19CSsHsGXJkBCl8PYMubb3VpSQel17YfG1dI6d5e/0rCle+3bK+h5I7XxOZMp9xqr9Vc5O7n8Cu/rNrmw/+x439piEsU7ffUzWmXT40xa/Hs67Pz3yhb4AACEgwCqSKIVSqSKeJoaSNZlIzxUzGEziJ5cByutr6A8ml941tKSL+0VDXpg2VbhUDmKd3MwzFwBccARGONB8XXB5g5dWQIdO1J6aBS9XuEOEmTE5EXgt+n/owgUPSz3/BChGnF7MnIb/g/pg0EUxAHeEFAljTN860KO2EoKOKIO8ksBwcAMAICEjqxKikAjnER5Wlm0ZnuHxzX+xeZfz/UMZ6faE/P/7YMTEAM21cykGGG+BxavlIYSYcXtmwqviHBhkFnlVfXBHwHhEtSKDMwlF/9BCnDDSnnSCwn4RFhV+Ijg0NxG+TuTfukx6gdDZebDM7h4BWlIEAUj0QdBcTdqAXsZ5WRIiSvDskJhxV9Cijh992Bqnsas5iAUmz9osum5OEd2gv6LSIVj5YKXJV3aOOSAsWERB08dCi1FzztREbf5d/lQQf/lwiBF2rE4RYcKvEzqCBOp6l1p8kAq00QCSD9TCKMBQkGMFgWFIX9GHkqHSuXYggtGiB6zkp5ZKsTIyRHT4BnaouDi4aBBDBCVRAW5eX2pljmk1P/ZrbKz08MB4IhMkYUczmf/7YMTMgM35fykHmG8BzSslIPMN+BkWefIL5ofMiLUvBZRV4ilAgcbCBYQ33kV1ugjCmQAS8oTTJSW82yUnWeicOheP5cJyCnlIa6ISeqS0XqILBtKdXJa+9q8OhJ9nimtXcgu6biuKfQiA+08GDE/0GCJxs3VlUYszV2sC60oubCfLXn4oQvFyTg1BU5PNJcMiPLuCVFKrZEnEF69kXYtp0obNpTIchyHGkdUZTK1Oq2KChMkQVJ4JJVRwNjznNIzNHJHAIK00jXVVVoCcAhXszVSDCvoUCFfszNGOMx/8DAQUN+F4KDFST99d4KacCuCt/cKOlxd/5BSV3xfy/KFjJ4KbFv/7YMTTAMz1HSyMMGmBpKUlkPMN2ExBTUUzLjEwMKqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqv/7YsTigM0pCyqHmG9BrhojlPMOIaqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqo=", "slide2": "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", "slide3": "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VVVVVVVVVVVVVVVVVVX/+2DE6AAPHWU2lZMACyiuprM1gAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/+2DEpQPHVAkTvGCAIAAANIAAAARVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVU=", "place1": "SUQzBAAAAAAAIlRTU0UAAAAOAAADTGF2ZjYzLjEuMTAxAAAAAAAAAAAAAAD/+2DEAAAMVUse1DMACfoup3MegAEgAQAAiIW7nu4GBgbu7xEREZ7IIR3vWIAMBhZMmTTvfd3d97iI/e73+IiCCEXd3d7/d32gyPEd7u7TIEIj+/33//vcRERH/73faIz/3d3dx/7u773f/8QTJpj8BHxw///MPH2BqRNtpIJTggAAAB0HSAYhwkphwEJiuKmXZ1MkjtGRA0KmsSIJJ6iY4OjlY66PDpRwwSKViOofmGwNeFB80UV67uouKRFHjJH3CU0uOfakTeTpJq5dbTmZ3io4bkpBzwv8tI6YXRNdfiYee+f+p+8qZe+kv/idPq/Hf4csws2qKbUJAASEDRIMTxDC5Er/+2LEBwDPPYUwnPMAAaCo5lDxinnY0MOJpU66gqRqmskLk3gbLpFIJWcgrpVkJbSFtKVw8uUXuKdMovnp9lrT50nGFGwifP9XbVJp64mWvWQw0V0PNJposxutm+e+fvFdX3d+fM1s/lu0eJ2vW/9/sdmplc01FyvjyzM/bJ/puXhUmkUIGeTw9E6hBoCSkuMB3DOcuamcnOEunJIdwbp8QiBK8DqWNDi0UYYIXePglq1z2oOc65EGnC3yUipFaAAu/EBgtRAdyO6cN3jofmmfvZjtXq6Zr7oiNZ+rxtHg6T+yX5RqB4rF3AnHUiAPMMEnWhrMJfCTo5PqJKqNlcGxGp51dsg4//tgxA6AT9mHMoeYc8oEMWbs9hgo3JpLnkji/iOsay0aGnk31g2hO8gZkX21SK3KiliO2BfhBuk6Allz7vE0r8aGPz4mlhA0eRIGWefD78JlBZwqbkhF1yRdneHQ7nDa5h/4IAEUhycGOLcwhHlZyLLQ/m8oc8wLMySBAp01xPGwhixcFQ6IZ+ySqixwkZ00+hrWm0rhRlUtvJdnz5pZyLEE6JHsovthBN8My4U1wyEInsq3MJmusvUzJJukbO8oZcYpHoFnpmXRaekBEmLPz8uoV+ecePN2jEP+h6av+QINETiHYjq0H0xIw5Ahn7Htf57TrLr+Py67e7Pt1hAAEi5K85mE//tgxAaADp11R6ekcMnULym48w4404zglXSqUqUZoyNeVeLSnJYcfmq2wiYQ2J4kRwMFpqni5AqBwYc3meiIj5YIZmRxLCJw74Bv3d/y48vnp+Q3AcUZ/rwa8D79c/2/rECuc0In2Duo+cw7wjjbkvqbsyh9EEUsOgzRA3izNRUqhFQqADNZSCHCpy8LJ5Hgn5lIcz9zb3qkeLGrMc/JHXXPtn55GC/CeP6aHzv7qNT7W+M5t5FezBhyGyn0ELPLvC9vDD9pPPraUgMODV9yvVFgzQsR8G/8uSh/BELT7csG5x/PY0JPK6UyjukQq5GKc9VpmqeGcw0AABMXI4DrRZLCCyKA//tgxAmATv1zUceYc8ndrWp4wZoo35UbCP4nL9IMs6whJ+R40F27ZmSKRUy5xs8XHbdb6gyoM7WmUQza8O0vLNdRtSghc3O+zMaKdN7QP4Y7DJqAz+NfHt4Y5Qj4/R/3ih3FfDvhAjgi4d2BeRtuW8sC8I+UUSAk+oiXL5KIolIAYcJh2IAdFciATOw+Exe2XYLEmJ589OIFe4I4dMQalSmoLy7wYMH0iQMe/97m9L0muj9pmTeCpLWSdrtdCbQEq0g+maWtjBBCIZ/FKxtmMXdt/5sideRHjHvNU+Rlvhe40179vMPqDzWeiBIsQB4V5JWLiIZ2NCpAAAgZOgKBBU8pbIWY//tixAmAD3WBV8eM0wHcr+y9hI3qTtvYnBIn/Eoz4xCmgq6rkgo4nekw105wvorQQadBUhYta7+H3vc+s2lZb81cxHSn+ImkCwxAIHpmFp8urozPzF0MYn/tM+Xuf/un/6QUQzkCdY2Moz/Lz+PGlSlkVh77nMbP/bPRep90PUOyspm4iAACC3IjILvkWrBxR5KkX8ZfEWyWIxAcqqviA4Yc3OidRInjTPvPrzawrQIRh2w91cTnknRbJu7lQvOnnNtySE71jSf8wiTpH2Ongu4RyDuIIj/9g+56F8/ysRLT9j78pZzjXPaGogS7m+hc8EgU9kFVh2VVQz5AAHATATobQw504P/7YMQIgA9Q5WfVpoAZ1SYtgx7QAN02rM04tVIypkFB1rvQ2lheafbYQGwF8JYd5TNWEvEvQIhqbmRYYIKPWN0nTdSetTILe2jd6aboOpaKCm63oINrX+pSSlWZJN2e5snZRt34X//xKfFrKq8RfDq/3CfrZxl8MfRsVUj64GTB4wbpeMkhbpc6Vg5RA2Ens1wlwbCKCLhaxymxeXWuXyKPIciKZdQQZ1nEECwl6SSlqZMvuMIMMUTdSO6SklUzclGJce5MRWaF9FbKrRupndjNA4k1Samq6rm6bummhqW79nUv/6CmN3vQJAyARGLO/V3Fz61gOQppttpIQBYBjwMe25b2RP/7YMQIgA81WXWZhYAJ1q0q97KAAft7I1/xKGYC02GISCTXI0QIgy1OFQQBmcJJScnpUg0S8pSajX5cioSTqJ1tG3/jvNXtNmTG3//zcwfEnT27t3Lvv8+xBBNSaf07/if//z7IqKSmZptRTv/r///zh1xKXWvehMJvOzvYkAkjAAAAAATATEi3miakjckbzRV3o/CLLsTL7VZ0VDkHQwDYPw9ID5ijnrWLt7AVOq8onKiyRUwo1qEFIHiGmKuxQ+oVIjm2HyU7mXrTJvDNd93v6jGr/fqK/b6+q27/bmf5u+qv//6+v+pmupmt6skKFDba9lUyRpAggAAAuOZhC5FEdxCmk//7YMQIgA1BQVOnpE3BpKuqNPGKcaEKMFdvVQxMJQJKCokRUwNFoImW7RS+/rc+bc4i50m1IrHtTS6ZmEY9mfaUtiZEd3uQyjGtbrMnodlZikrM+6LunVN22yr13c7C32y9oJDBdJ08e5hUTV1Jd2krICAACbw9KccyZjmOpTELN1WHWhKHWUqoQpVsr56qp3kCEGZVRgEbioPAjFaw4wE1IYxy6JuBGKLILSy8v6SMRKUzkI7yaHct/XR3Q8jVMYZlL5kkLv7idSk6Vpei/6A/HvdU/6cuKraSmAAAAVgUIZ3jgJhKwHY9lQ6OC4HamhqcFYpo3LMWNGdI5yHa9NIgRo4mav/7YsQWgAzAq0eHsMVBlRZoZYSNuASsBVedkyyxbBiwZ0VuqFYdnbetsUZTp6UcfJgY8kA0h01FTpVTwEoekTuqK0Uzk7n1j++2STV76/gmAQAW0VAQdHp0X8LmvgsVaUca1G3JlsdJS9nCIStWJWRJKDJlTc2n9ULD4ZJPPXk6nj0lURE40xM5moZd3/lQMY6hGtfVGxQyAMKDFkCKBGw+LMHjmCLdc+R47og1633AdJ36an422SCAA3i8CIFh1EoexBDoAcUGyESwVXxEdAcMfPcCUziIwvpc/S9YwnkB8Ke3GEg8FzizzsyF+0tYUL8jyNuWUYKibWVi7Q+DgsWJKfvOJLv/+2DEKQCMKKdDhhhxQZ0Xp1DEmwjdfmStBUrgJXzJqdzdlXvMaIAABwsFyEI4fk0KURgOpweQqU55RaVTEvpit5dLRXMlJZlZc6qSb4SRaVGHzBttYRsITmLsjxDCU5xjvPHkcLxA/pSU6dLkcvcfr+9JBYXBURlA1eHci10RGE/WgzIUyWhF2v/Q6hQCCAAE1CRJuISyLnRep4CncMk5MG1FaUSh9OolKdIVj5bbGlq1ZjKlmX05VSrjMPYz5Z57i8stMUSkjrmbANuQv29UlmzklBwSFgQUOabUHnJeHQyiSrFwKVCyl4qFitlFqaFXaMn1m5l4gCABUdj8COGSlmdzN4z/+2DEPIANBKk2h7DLwZwZ5zDzDmBULNk30+TZjSrdAbHi7suKQIBouWHCT04MQJ2kTHeNsmXZ1uSLTeEjSzkM6AnOF1LBqQfEEBmRZotyzPIuhXLhg4bPDllXXSZSQCNou0++1y0SVi+utNUCJyMAAEME3ThQ0kpwNgyD+MgqBCacMy5EC8DBy2LotZISgSej8I0mcskmBFXUJBe9IojY3B3wh9c3Gn9HHSNi4STHEYSz6oKCFLjzzJktGlVHNzNT6ICbKEy6hKyTvlNT/srWCk3SAQjC3lzWWktMgZpMTfp5pYseFyIWbUpxELcqZ9mEqU1XujkGVJoc7aCeL5JimBS2HAf/+2DETICMfLM3Z7DFAYkeJlGEjXiFP8J2nWqiikYoCO7BLXRUdCP4s0m97z+BQWg+SBU3thXGuYsIqX79a3EjvpSqCDThAI+hUB4RirEPYbg0YAHLI9E0akqkOIkLFYQ5MdnPY/DldoDHtKkWI7ZZuoII+Ul6pCzPyn0+X5td5p7gqFLmO791wh2yikOxHq42Y16vNnu7Z2T+9Vn43OPRF3KdkDxIiT+BgGo0SQNbd5a117IpC7jcp+hkQgLnRGQikWbb1AVtOGrY/rpV0k6XTRtIbyN/Vi3tE8qutwQSucyuhKWl0pCfzIiN0hE7BSc8+xypGzoz6zIl+MX8Lx8GwwJeTYH/+2DEYQDMySswhhhRwaAjZdGEjXjGhVK3YlDlgZX1IUSqARcaAB/D/LGYh4IPfM5ZO5SPToYI6wnA8iA5eFyu9mPieH7DotV/KK/iPjcoWZJV5/WPL3OCazuWVmAn0ILIxzAlYzJXlOS8qhp0sxkbXlVycmXQa2SUH0nElEWyCVDqzXbIApqRkgLwQ6MQonK8PwsJ5KtHKK8iZWEGnSQiyL10uLQmxDNq74jC+Ysyek2CkbV1L7lrInfIiNaow5dnGEvTgoAVLarnE5FySM2/AEK9t5u/nbd7uej79yl/dENlt/iNflUBVyJASAIGb5dTkLqlUoh52ZMpaQ9IuXV6wgAki5P/+2LEcYDMZScuh5hPgYUVpdDzDdEjsZeJ26WCJLue+lmUwu38Cnzbxzga3djdD4XhVqb9YsvFbQKRJ0lwY/pCg34+NKVOtTj2G0VFnSYqqUk1k4tPKGvZLAPSyogzgXoqYLQMQHByIA9gmEI6GLQ6lZ104LJ8OODrKJ4EUKhEZR3YoGQYo27PnkTop7m71aSexfwim8I58SJGx1i8D5MgpgVIkhU6P1HCqUrrXSLFxW2KvNtQ8FJSHaAyFztQAB4zLHNgSGoBda8wsHwMCwYEoYEQ+QKLuQal0Mosre2F3KgJUKIpVMxZTJiVgzCGdetwDiLB+d6LVKJtrg2wbpBGxcYqCgb7//tgxIeATDzzMWeYbwGIGWYQ9gw48IoWMFQVOILCzsXcoLC4Z9Z8PZcciNHOQ+1J6XDkbrSMBpF5hniWA0I4sQ5AKGiEUEUyVku5Zt9AIqQfFLgmAXhJGjBjPZ4rekbJQx5d8o2CzIFDBEcBBslEwfQLRcAEEGR6mAURMa68wYcoY0Yh5axJm4/dckwuyXRtmQJFLEAgBxuYz+rBSihV0dLq9jikrMl6jlUjyAF8LtrkNy3L8pvGEGvA1XNTqmRs6+aAnDqZfmZ5kgOo5M0nw/eG44Eq96n3d2uM/dtjVvmh6hr/Lz1n/r9/lWo62Jnzv/kkq4aKmaINiXXlz7E0Kh2VEOAW//tgxJ2ATPDxLwwkZ8F+FOYs9gzgEEeCTVfEUqOLXUetcKWogg9cXNzPrwzirerRrZPaHUlPmZuQI9Z4XrGZEjyUiK2FLrmfJXMcky4a/bJ65/6xTMGr/H82yBL6b0SqagC5QAARoVvoloNLo3/pXla3GKkMW5EmUMy6JIRg3CEunmFujqPm8bKGHPDSfjrc8Y6+OzMY5XuxLwIHprUGHNjNlyWIFEZE+kjkjVVQVD3PFmfQYYl9cs6b8GPR3E/D4X/5KTpPzIu9L7dnMGUpWiMi4HUQk+D8JwQ1R3QR5rs4bv4yEqAHLAQijWTD3KXxi1JH+lgDDKag0T1Sremrf88yA1Ju//tgxLIATGTJL2eYbslwpWXRhgx4WiJ9cwykSEhf25QnIoppnKgJhOdikHitbWsjaTgW3UxopjckcSsfBJMbZDgBDgPtjPS75IKBjQZ+XUB7r6xGfBY0wQcu0+jlvsV03t1lFSlU3dJZLYUTrEJXD3/LXi9zi7cMRJCNgzFnpXsSuOTqiZj3Z7fy+a5zHKdcERSfYhXPYn+nLkfeldOlng03dO34kCKVtIyACllBFO7C+oaft9nTd+SwKaNgkyBDIus4q56/ZymkJt3RLLtswUqS3vFI5qlG8zg0X/ekRGx7EfOPYT8NLJh4SCQZOkAuMNl3ooPMvWLJfCU6IklhG6MaLZZc//tixMoATXUnKwwYbYl9HaXs8w3Yddg26WUBxJsgJrg4kPNec+EQhm5DXAwJQzL5+qEBWbciP13rWPrBAwi1BiJDDVxT3J3OD8CGwGY7GdZUugJ1iHimC2mDBOZuITFKo4OgBgsaA8gqvPZIMjbKXiTz5PFQ4LVDUhW2DWjpdGH7mCsZ0XI15qGEEpAJ11QnigCAQ9FdKz21ljgMfG4yICsrFZBOGBRCVUkwpnHVv1Xm9iAaVHc7HSBbE74y8+cnCkqTZiazng4w6vaD7HMQ2vZ5ZenW5GoIJRtlwOedshmY5D825lBJ9MqIz83GR/u33MN2obZ8u+bMPr+vMyRuzWMPf5Pa8f/7YMTdAE0xby9nmG9JkBkmMYSNcLf55+f2lh+aigZdAAACAJmMrYGFIOhwXx9DJUJRkIw5FflhusjasmJELDnaRKJlN/hSJmrNH76PTUwiMldd3YvZmTEYDYtabz6siaYfykMzW5qvyi1u49JPKgzGtV7M6fbm0bLYfjP9bcLqEmPykGXUfcq5+aZVzz5mDIeaimkrtvbf9J464LbFQIIowAA/x0K5+yk/cEAnUKRaw1KJXpNXnhBpAUpwkxTtBTlgRCUc1kn8hzfy6Ib7gS8pwfD8LjJXMppBhKUVUdQ55Cki7oCAPNgeqCOIgNwMOyi5jHNFh4TVKQdkhRcsboXMqI/L5f/7YMTuAM6dZyqMMGeB/jBlIYYY8Xfvh9TNd/eF7DfjODchAScAAFgCdLeL1XfDwMDogBEBQeCUeiKrCsS4U6Hc1xh8SjQuictSQCQPVr//o9w/+jc7TzPGuBJk7Kn9iL1yldKCFFZzkpdIb0xAEBN0PQdRedMuqqYRIqhcmWWfNHW8bx37Wf+hRI2klkGPLJpPmZ0y9L//KhX/8F4l/zG1C8/RQOzsrpnA2XISQIkKMN6X4fF437g2zGn5d+BXIfOvHModp5yxREwxzMMRQPJwLWv+/pbR7tycNXvmbBq92tyNbz7QybdCInQcjEvWVh1+nMGV9iEUAMIw6lCR0IgasDhvfv/7YMTrgNARdycMMMOJ0a/lEPMOIDIfOrkOAmi0qUKixLpEKKpO/0XMc86s0hTiqgZ5AAADgDGDtLemiwnEWI92dDFiGdTGolw0x4rWsrytmluhBuo2Pog9RJpLSXJgatdjKuvrpa1KLgpzHz+snCUQlEJHFPflWko9lMpHZeOWfONqRdIMe/71I5GYW3xY1QqZFEo0e/VCsdFYHhmV6P4Jg+2DzkFZD6UoCTiRg/DqMxrPc6k4SeEukeqEmpjxqAgUcYR0+jytQOshj4etBJbXCLIpd9kxkIXuRSuX8Mk/34St97MZPSLpurDdzAKcLQ9ai0dDUcvw90i/6VN8XBRdw0IV/v/7YMTpANDRgSUMMMXJ16tlEYMOOKOI7uZ7++Yi/m6VE//NMr/c+xhs30reCMrvygIm3AQgAFO3rqyYdArq/k4USeaGb7nv48srgkrQ5ZMTlzW48rLnCZqSS7SR0yvJSzXClc8jI8zTb5NpbgjUVuoU2Cn5nQbEmqqRzOvnOFbkSHOyTzCcx0r5+Zqb59S/8/BC0MydVQCSsy0BugAB9R5DuwAup/VYBzwGQtPIxJEMQCsPEaMmwF7nlxrtNxIigiF9CAaEMYk64UK/Z0U4/OT/TKt2KJh3UcaoWmVMhjMRIFVJr2fphaZTCXbUP/4LzJPj5kl30ORXfamqzshTmP9jdP/euv/7YsTigM7lfSkHmFPJ4aylIYeYMXKcr74l2rO04eW/x8//7K/93JHl1Mh/DgpIq0TQAMYJ0filTBLgODuNztK6PxoWjkaWytCo08WVamCFIFzourKFflGexv1aNCVdzq1FnWplpTPhSCI+W2rs8hPgM5GWTvOuGnW+ap1Wz4X55zS/ny3fK+wn/9/7/r1+QI0AABm0Y1Y2UuJCAVAqTgHFAtAiOycRyu4Jo8PlU+OD5AdM+Rry5MYIkm1GiRogMNHJ8yyyKs5ilJMG88YJ5aBGq5NPOK/0WOr+jMugyiqjEh3q0hlD/oViNfG/5nxXFkll8LmPGO/zQ76ghx6cxGfiqth31Df/+2DE4wBNQVMtbBhvAgsxJOGGGLkXn/aie9HjRif/PRT/iQb+7w/8pIfkvTutlvoC5oAAAfcY7TjOFQHZLKq3xoC5AEFGQEJcBwR7BBh97m/SahR550YWY+UQixDSrYWqklqDwJ5+SjqX5DP9gU1EtJj4I3RwZH8C/r+32G/SPrmh3VPh558EJwrDqatE8Hgpn/qS/+0FfHXnFAoQ9oGkK/hxY7XBiUTYVsImSqSjEwNjEyZYEmCcIguIkukKLS0lLnMtvRHWljfFS5GmuZLmZRydVnOS/Wz425jmmLdqOy1Ojku2zLPKOlauLp4vGf5dHob/5f75RqC1FBXr9k4/Z634ktn/+2DE5IBMTLEvZ7BlikSx5GGGJLiSI/xuXyOf+M///LMh8rVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVUAIGICYsjUC6UufFaq0nPWFjbOaSHrcpQJadc//Zbu3Y0wKBTwk60TrROwlc9qmJw5ZExLmujW8NQyH0mpNGUmcTG2okM5c2y+k0ZUFBUZahrDWG1Jqu1arDWH+1LarVjKsFBXE+ziYKDGS4lkf1FN/FlMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVX/+2DE4oDNQX8rB6RrCeWvpKGGGKhVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/+2LEwAPOOVsQzBhtyAAANIAAAARVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV", "place2": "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pSVs8w3gVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//tixLQDzK1XGweYZ8gAADSAAAAEVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVQ==", "place3": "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", "open": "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", "lay1": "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", "lay2": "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", "shove": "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i5RFiuzpsx6x/8Mk65+P9afL81Ln/wBWMVjbIMAgzzQDRRaLIk6SDjSRApRgyFLI4FdLyGwzBJUEwEjLAMwQfY4lvIZhEzTMPYQWxnNeZ7FauHI7rpT2lzpnDMzhpLMohKrTuXkefse96chkZlmS6fw9/kzfWf/g+Hw/coxX/4HXFAgAAGDU1hkDkhsN0Mrk19aiLyMG6ono1y0+OmOw//tgxLIATiF3RIekbYmwKCihhgz5oZVB+KDCxwlILxo6x03EFIwi0eMyoJx1XKS029HbvJUv0d2Mplz4uUai0Vqdx48kmpVuTEt7F4vrg2Mm+eGiae1mJ7c6BcTTFbensYtojPy/wg69P9fhKN/7cgwr/NABF1IUOY4j9NxyPRCW0518/D9aXKCvwHbMhsvb4EOFvcWLlqntD6V6KdguJgE5iD1UwqDCYxtoR/OKhQXk7KTbCTV7cnXTGr0zYGaE9zlSSMhDE7K7XKFvqg/f/VrlcyIraBY84387fHgigNLAAJWCIEYSpoog4obeZLmln9WdWpZxFAeIKkPGHTaqg96MMdZq//tgxLuADR2HR2ewZwHosWghliBweUpIk1Y37tYlJO5W64HLF+qqN42uOZ6HTCzXFcxNT6bmb3FpT/P9sr/z3U7DKv4j11Ha/9QaCZtf0D9Hv8wBf6sAhstkpuyyuYFkBEsmvUu1Sk6l0tvG2at+gorU3Bt26kgFKlzk5SRpo0R4ryZoY5DyVZKh2jhG6Qk51YmzVfHWYd0QuDlW2xhTKVhqd4sMRiN6vOlLs76ZiUuZ4TnHW/ETzS6i2XLRGrWaK4ZjwLQ/Gexn1WaaHCkjV2xPoquWZo8lmtjkYYsSMpHNhhQ57vq3lpa9qQt41Evvcu6Wi6pXUTb7byEvRr6w2d89g0g6//tgxMIAjaWLRQeMV0GfJiiinoAB+4mX+Jt6q+vqN/AiZeai0i2nvVx0QC5YIAGgEqgCgCgAgdEURRJA6ZNkkCIHRFMTEkszMBNrxmZmZm/ZmAgICWMzMf7H1VVf9V43GZj/jM35f6quzf//1VLjMf////7M37MzMxRmY/9VLZgICN/woJd4UFO/4puIK6EqTEFNRTMuMTAwqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq//tgxM+AGH2XQZmHgAGVKKYzmDABqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq", "throw1": "SUQzBAAAAAAAIlRTU0UAAAAOAAADTGF2ZjYzLjEuMTAxAAAAAAAAAAAAAAD/+2DEAAAMNYEjFMGACgmxJ/MwgAEAACwAA4TGRzBMCYNxLMzxYsWLFixZRz+Inon/+7u7u7uiIiIiI7u7u7n+iInUT/9wAAEIieju/xN0RC93dETd3fv/7uIREREQv4iIVRC67uf//5+iInohf/uf/1wAAEAAAmrY5a1oo3+gAAAEHBh0eauMWK2F3opp/Hjp7crxlcQlYoC8CYqMFCxGoGo4JzRBJKNWg/HqQNksPJeyWFdCkHnB6cHQpaLJFwktwyW0z6W1aLDD5uksxpPr6ZKruF+epNy7RfUYt3K1HxM1OvMdtv8+37z/FS/+ulLxH/+Phz1OalcBtuJgjhgm0hRlE1L/+2LEBgDNqYE0nPQAAfQwZaGGGCgCkJ0LSzGhxooa0NrCEDYKoK5MUcVbFIoyId1uhqtS3ED2qZiamjY2b4fvGcRDCzd3AxasqFs9ZYmrX662lLekmdov+sc08vwM9Z+P/mPnKjj5har6Tinm4mIqVapuL+M6zV9QOL0c0ZiBY1TBBYGR6JQ6CSfnA4MDhRdxQUbyyDP+i+4QWdWF10TCnnlO+k0s7Lrll/8tncn/enNbIzzUMZOKRTL1zWNhLlFctA3Tm8RDnlyjpk0kmmQtM7rMlvL7LiST4nhet7nOxclr3Pz0Lpykq18f9vj1Wy6WmnrVK19AADCqfUafhv27vLBcNPfA//tgxAkADf17MRWEAAoTG6x3MPAA92io3gf+GqMPwTEcUGGUK3Ild6eRUxCWHoyS8xf8w2RdcX1I7+mO1l7G7Sh7R83CS1r5y3NcpURHRdRSaF2vKPHG81W7XtSS8OzdWZDxN/dXc9TeOn/v7/nmHggvIUBAIBgIBxRyx2W22i0JrpoKAITh1Ctr8JzhEDAdgFdjyuDHBPWkjx5C2BaCDwltUDgbSWk9RuYOlXEzcvy2dJvWviyvZ93kZWpzjPsWzrUSmt32u2ZhbHr7518elM71fctYsCDSNq//zm+NfH/8aMZBlVqfn0lRGDgPCYt+wplHWhoNYMoAAAAEhgZTba3bbDYW//tgxAaADsDPZbmHgAHLGSjPtrAABnwKoCfhYRaF9nxQgBwkjvjCAtGtFJ39dAREApmeHpH6PxO7gz/o031Er2WFGhZzBu4Mz1Wq/fg28TGNdWNTp/imbV8tdbx/iBP/SHA1rN7fOM//5ZosfYRDcKoSe+cFQuBGa/+wVN/rAAKTjGQIxYPO1FB4THhkw0KRzEQUChZUCGbYy3jK2XhwMyx8wEgdh4HQP47COOoG6HeO9YpNT59KU3nEmMpqx1Fja5pWfru3R33XTfmHRdU57p+HM4r4vUo2JDqrIlY9UooX3HnNe0FCtUXASGBjTs1+SiAAFOSSJbAUcHsoYqrMyT2a23Rf//tgxAoADLCtRuywboGvL6iZh4ktKsjOVyxl8mSvNbXQLi0vOQOtkFg/ntANYJUBgOlKRwltPD6k2ccwWocFt8M13sI4GMVtGseMHuBueYJDw1Qe6HucdHo03SjAhKlKTlhjZ3B6gQgMwOo2u4U6sMrtIBx21Xo25MUKJof71MLqj41k2/YXE6nb1yVDHzjiAVhQVpxAKgMg7KIPij6PJVBKsV6uculAsSMR22V0x9fMiu66tIycuy+nddEZ1qy1a77ORJt7euqOcxX7HfUUMgcCqggAptCE87YxIdFIu6PITCETBBQ5kDhCLrSC8wCWqqV0wGcFlnjdMW4EuW0tS7J9FLkx//tixBkDEITNMi080Mn2JObJhI5p00fUFleodEZWJMJeGu2UWx4k3TQ5ZAolZoZfP/LzZLKPGSnevkGPsTPbPbN6neVCV2TyG9CY3DOLsX2esKHH/LrX0/fQ33bn1btnxvur3enEyaNyyj6FQj9U+TSwiMCgrbVkmFKGXrCF+Gws9Za/TJpG7MkdeYZ82cnFxCgQFWR3KgYVnGbTTJFGHbQs1Szev3GupsIdBmWtT2dN9QnJFEo35EJa2E23opGRRs2M+NaWQQjNPRza7mZLkgYhSB6049r3cdQ9T8/47XPsQ2NcpQgAyIqwpxKocmQAULjJszIM1nAQkxlMTpBnKe87tCdqFf/7YMQQgA4JXzbMPGXBq5Vm2rCQAFJxHKg/WdmiCxgJvAEMnCAD4IS44hgJIpmgLggQHRI3BEN2/KMXlC1pRtOoi5J0ysMko3/M53nz/bv/f+mSGWU8ye8TI+/YQqtwdsnyq2IAQBCAiAQtotovRk0EKLQY/0DvLWcB9os/0gp2osAiLE01T6IhYdK4swqCeNLb6UelLahWXSb8zwhTKh2/XqvdX63M2lBY6IATAoWZc00KqBByw48idk3HlTl4w7M9Dg0xsuEwPW5XlgiFCCogQigRCEQiIwhAMgJAGLRUGIDUpr1gT5m7viR4WQONCTXH4CEC068AUEOwpAvUBIBCpcGYPP/7YMQagBN9J1G5mYAB6h8qdzCwAGoIiBtgfmITE0RY3cvrGKNsUAVDpATQmjdqbitC0XCcHPWs1Mj9l1IOOMZREnC+YrNTIyfUggjVSPFUi5g9GZJXTf1yDE6SZuhsbsp1t//zcuF8xUtMwWaj2Elq/0AuCTiguzaJbCQAAHKyPJudywDZtYiARgyoqFIEwjGB5mNW21rtrRMqe21SwU7gVJk1MjmAOQR1CpJpZlBy6cgCQT3D4gHgsVpKnFJy7iB2ExxpKXsd/yxhIJkQzf+70tinyc+n25tzHFdXX8TrKHGm5+wf/MOLYYAhACAmf//0jUkHw9UgNKyW6W22SySSyW2wAf/7YMQHAA79BWm5hIAZrJ4ot7JQAV+X7bWRLYshrcWS/li5T7RWD87xID0BihAHlXAMcCwYIJAl2gSeeYx9oassFisP/XgzOfLSiiJmqzbXjvrLi5XF7JUPrZZ5NwyU/Xmz0sWlsf7yv/rvf+frTUlTIFcfbg3/2d5nSqkWN8wAJTyIJRCUkLVG3AIeREKhTE3IfOSS19aaFRl/XQduHwGAEaIsVBQPHORDMlDi8rHjpaPSxGbpeVGRUeZUoqKrIRi5yOpGRSqxRDNX0kr7DP+0e36SHMrYMGQoE+oOgpS1UiZrn/7tXjf/xgHLK4z3CL0jBjTh31YHWYk80taw5kgicPQdZv/7YsQNgA2NiUeVgoAqSrFutx8QAz1QBBEaKGFB41GKqh0e7iJhVyIORjGnsxjCZkGocirOVDMZt6XRzNMbqdKpd+/RLzP72VCvqvmU6O5G1RHQzVmZ0L6I5+yIdHKvR6v/9HFA5jYv59vr/fp9PZttqNgKELJekTWJAIYojWQRBxGAY94ECoRoOxIni4Zh0YWFnTdzA0NwxmBwAaRim6J+gaCcAbBYXBiP1qWdqTPpQbwB8gpQLZi59JNW7bETD5CIFwd5fsu9Cy3TsaClBXxpkXHPHHV1rqvr1yCGiZFzfW//1f2xzD12mZfL5UKH////5oX3oIMYI4pXLLCAAFLuVAfwEMP/+2DEBoCM5ItjvPMAAZomqbWDCfgEvhLh/K4tyGoSoUNQ0/UNVqtAQCJYdzl/PVVVVUooyaRIybRxJI6qOJEUZmSJGTSVbVJA0FTAadEsGg7i7ZV0FYif92KCIGgCGgVMQ6DQoFCTrglbvg1PCLeAlbGUAS7pBMAkLibabgGVLrcN9H7oHaqZTkuCmIsmaS+t+sv1m6VRajXIJjTnTYJ51c15NLiWV5NQRpkqKraIqr2vKRO29WkdipV1het+1PdTr67fReRqjlV5Vx2UOBk4LrEDjdFaIMsebQAABTrYYoARuM1F/4CbV+oHAAFwbSIJg444saTXUZt2+bbakF8l3WAR8yL/+2DEF4CMVHVNrCRpSZ2ZKHGDDfB80jhRNGNksOYqTiOi/vW3u/ZQBimVkT/+3+d5lbv4f7v9/FdX/uEXD8EBq348bhTmX98wAKSrJB+cZEHFSJiDjPrXgWJSdyp+7Ow7uVEUj5ezC2nC51RV0U6rmTiUyGfYwDIGuFQ6RbEZcsxxECLXpyqUs+2My0K1aZmJw1PRRLpQMpYL86q0Y1YSEjZVMoeDwEe1qgEDVb30DALdQAFXbQBd0CPiwRS0dHQqJpBDkkEREcmSs65nI00q65vlMkg80hNW2SmkZdFNchsjkMTMqH2g3tnlRDkolS09LD1b4bJFzLXkQKGgg8OzbjoaNlz/+2DEKoCNYKc5DDEjAZMYpy2HmGC6RiHpH4oMgxTb6HvKtIpDGLPw/ywcAZccJMUxU4QSKkFfgHMiCWsiMcTkQ9rNoBkwaOvDpNjmNCyicdaoRe5TARwCUkcReyjYlAlQmpbOBHdWu7/IIzJF1GGv7rMe8ZAw89b08ToG0qNHcm17aVZBky1bsQ8ymkYYzKYBJxuIBDQGMEcWxTlsOxDUOVa5UssJCl1AgU6kdKJr8USb51HpTR1SYmSNRUcxN8KTLScumRk1KDVKvuUF3UKQ3f5x0gMDzSGF0pBU2H18r9A76ODZT6gxzlwBplXJotXZtwqnFjvQFd5vYlUBstVcU6UFwLH/+2DEOoAM3O02h5hxwXIaKDDximgYSkFlV6w8go120LyilZGZUWeMXqnGpdap5hlOKKhVg0czns59iHpJ/btNmXszX0nUQRCYIMoQcehY69GXeelwPL1gDIXQwilrJNKLAtKVAjitaAAkYVpiLJ/mOgmB4fLe2ol+rG+I1tUN+r3OJbt4Ie87W9L8ZurpVkT3goPeuXE0UjFOUrI5fJvzoUWuK/i/qaFkhAtZi+BP2ZQpAxPMOb8qKxGlKzN5c2ggo+jL3ssvElUj00hKkPf91pqAAxbjkLA0kBOiAWNjLg6N2rGzJRQtlvI5R7MT060hvx0OQujB566CioZ1AD4ZCodJd2f/+2LEUIANMRk5Z5hTwZkbZ/DzDdDGBQ38OXmowJ98YwSgQDSDxw4IK4Q8SphkMnySGresa3QQZPge/fcAI404sc4coVJdJmnCANuAvyfncc6menESdqGDLKMKg3QByZY/SiCeBJV+hyfpyy9uYTsVDRL2WfVsyIX1EOWxJcQk18pdcWPiKVh5VjRhAl5IBeJHIgiHDpNLFHlGRugu0+eS8BU4WKxd4DA7+GaVLproVAADGgJBWEAjDqII4iMWALlo1PR6vcjx7GckmdBjAx8Ruwm3Bdh2sVpaX6ZBlIhd9gutOaupCyy8foGxZZdMQmM5gWMRyBkMiwLAUEC7IgG04+tj6KU1//tgxGEADPDXQYelCEGXmygwwZooEVoIT+XSVuaf1LHKM4V4Z1Q2gAC3SXxjCOAkw+CcIxUpY3ko8eB/BksVOpyUYxe59Jtte05sqnESo/8yfVfR+T6P7ocy/Mi7wcGtvtjaKlZjRZN1Z3/yP11/vyPuS96Sf+Wafa4a3qWpNv9n+vBAVwFapiWIIistYAAv0FuB2EjRXBbOhexRp4BcqFA8RgkAQogaOtktX2FRmFF99qC2hjjZ0pQOOCUMQYYgKdwVChANBIqwANSsVRAb/g4oU2jYZzNP7P9m/BO1rGOPQlDSEOnTZxr13HiSQgSMnWSF9RAUh1UxFAABTVCgjqGwOSpB//tgxHIADSFvS+eka0GlnugthI0YAwA5aOvD2YCSeklIs9DcRAUhjjKjmCOmvevjRAYGwvek9KIYdxeMVRIJUQji41FHaCtX73VQTELE0hAxIvpPrUb6ih5srVSC86NJa0VybjwKi0PIVUbjAAYRUMiEAhHCcgdHOFGRxcVE1KRDnzIaJ4DO0mnZAhV/VnYrummf4RNCd7/xNbBAOKD6tXWAsgzpqYNzcFAtO04CcNkCzCWv5BH/BoJLxEdusHYvVTvqMXkwwB3RE1iVCr0qEIiGVUU5QB8u5oFm4BegDIXSDRBlJZrbUzAc2Z+f94D2KmVrLw0wRkIXnwt4jFIJHKKGcpEI//tgxICAjQjxPcwwY4GInef48w2Y01vmDyYgxllJL0jYyUne4sMRhTlKAsu/06pV6XTp11Z9qEmf6qzVoxMjFQSwjQ2Ah9zDBXl3ZDKNAAMwnZyD+qK6dBlGGhyFqdPl9PF8oFK8gxmeCxsCOmRWGEyMKAnRNJuMdX7L066mXey1qijMRHfUVqWs3LJSbDJK3/9yo8uzsedWWy/9f+9k9EZDOCGCKwOYmZ2x2UIRRVlVI05QG1GQkpWQnatPBjNJVZb5kPcUcvqw8siWHMu0DLQeJEQSXCrCQTKk9NHRy+KpP+7CdVJMtafOiBxcsIBILEQnCADe6/Ab+toDbQlyyVlgENuF//tixJMADRFdQ8eMU4GWLOi88Yo5AGhzAMeKhFzMCgm6eSxtkApQ5icPwh4x3IbhfFIbiEMq0W9WOcdqc043scsVjfWrDY7qYAcc8r6FRYKAt4EQokJ8Px665nj+cLI3O3m1c23PlV5mwpEXP4X+YI+/XOjP+i9dfUnc08+inUdH8TpPHfQv8lUBNS1NIAASmBlUY0LOhlhq7X9A0VHyYEgukiIQzcUiLWEWurFVQqx/v+xzP2OZnZpyESBj7DcjB6koUTJFoVIwOAmGgmocCgKjD1MXRYyV1IjedMVne1cDyUSF4IkmaAHqlc0wAAkucRbVkeKlBchgbMkI9kyddKq0iNl3WP/7YMSkgAw8r0HHmG6BpSvodPGKsUl3jhF1prmc0lSEYvPjZtbWRcTheY2U6meK1T3R8fmPFS7Q8GtlOxj4lrgT4cgaDzgfMiUIJQowkdxhCzVbH4x2MU5TwcQHB0pcAFY5dGMWQAITEvATywgR/wS9IRc/0chTgc0dWJ5wN9JOeIWshQvm6Uhis2cuIr6gidxTIdeWcaITq5DwMtUkPYLiTSsZsWsjFx6mQ7HSbOFvT/X/fozS6G07p1o/wbJZcEpBywqBZZWCcBCOmQSZwBQaQOLy4DAdX4z4FS0nLW/77j8FAEZY+CVhtHVRDGDbfYlh1derUUUdRobUSpGTRBDkhhjLdf/7YMS2gAvgrz2MJGeBn5qncPYYqFtM1hEUn9qlcyMy5r7+1KqX+TlS612Px9L0sg5Uf+7PBnxjNezG/f6qAKjSIIcekLQsqvqvg9ur+vu5UXKDg5IUCpAwSkTp8YSm5mAswztVPShgZnaSo7w/dUP74feLPLYNRERgAWMSuIsNzX14Qm565KJJSWE5cHVP8MftBMWr/xsY/Kba8qc8j+HM+t/IF7aJAEopRABmhWphRAkRj3VsIggiBEdVpikBs60fWa9a6ykwEK4zKqiSqqFbpfhQEGg609LFQV4KqBkJBQGhLDtQMtBqqIgaPRLiIFQVkoNHtgiPQZDS3FiwNPUOPTtQd//7YMTLAAylXT3HjFPBpKZmrPYMeYapLOpMQU1FMy4xMDCqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqkxBTUUzLjEwMKqqqqqqqqqqqqqqqqqqqqqqqqqqqv/7YMTbgM0xby6MJGsBhA2kkPYMeKqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqv/7YsSHA8AAAaQAAAAgAAA0gAAABKqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqo=", "throw2": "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", "stack1": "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", "stack2": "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", "stack3": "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", "handle": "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", "collide": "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", "scatter": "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LOMMSubqwYR/ItoOkJcXDH+26TFYj5zULEeqnblI5p6Gywp0u2wupHZp//tgxKyAzzVNTcwkb8HasKnSsGAAo5EJhfUCyqoMrirjeS56FEtpdvVKMhNkqhiqpcnWwP15RobatFdLZ9Ggtcr+RQPWR01QX9ZWyKyvXZkMMDOMyoa4Pdbhb37TZaMRP8O//v51K43f/5t//6/NcwtiIiCACEEECAAAAAGKRgKDPBumTXk8vw5RD8QYJsMv8kDI2Jv/cdo9Rxf+ElHCaJkkb//mqJJCakkSIN7//CbDzGYvJoIsr//+sxMTxJEkfLpi3////SWqZJJnA7//xEo8IlHhEo8xTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//tixKwAGMWNR5mXgAmSqyQnKNAAVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVQ==", "shake": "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0Oo4ypvN2P6ekZ/VQmj/+2DEaYBNBVlFh5hRgaIr6LjxinF1Z0McAAAOgdSBjkINM6yUo8vKhYnqEpQ0YlGWSDeCoHe8KrQdFFDnyepqZ7LlR9WxWtaFdRTeCFFmTEU+Hekh5TStSGIYm1NWV+ertu26/tMqGt0ROrmzHdXmO24Unj5raF+tnHcA1aIekIoAIImzKbyWwnyQURJHGWAhrEZbiqqub+ImBOLJxLnmEbbY5ClLTIIEVQW+ghhUEA9q0TMzhLtZ/b59SlS+Y7NureTR0//QyoqRVQ5WM6oyNRS/ZXwpQSkB5KYokQHDMyAIQfy2yvjiOGFGjoyAcCjOBwblkhLMmqJOKOKrvGdGXatmn2f/+2DEeQBNCV1Dx4xTiYcqZ/jxijjXNxqI/MlUiqhqWpVYUDSbAWBTHUmOXeMBrj+mZ9q1S6QVbmi//w3EHeq6Gi6kpKpQ5N11+TpfHEwxIZWdU8JHtIMbhZAJ6B5L0jBb3KOTxtLyfLKepUmKjPUON6knAjDH+ELLeGzFmuDrRkEjkH1WBCKSECZPZlhLq5M1t1tctOabvrPRs7/LDgLBnRyUcTUYeM78JjX7df/8kXU8xb8vtfkVATciZAOYG6ZVVCT4nSLbA6PxJJCUGaMiFwyMEsa3nYG8hZuiA4hBHbASoJhvCmIXikCMLXg5boRR7ikW6uFkcGQEX+L/cqA7wYKZ1Nr/+2DEjADNJV00h5hvgYae5hD0jVkqWdpctEUYNCCaaN5Pgr93t/utCFff/x860ZEAgtBiHRbLNqnR9Cu/mjJOJKlMJLB9WZgGSYlpqLbLS2zla+S2tpuVU+qOSciE3PNE7MbGFJjjVtmoCTXuvt/SZqS/ShrG+M1XOsxqqrAJdtYKMWfYd5XEsGnA1ndZ0sVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/+2LEnoDNBK8sh7BniYCj46DDDihVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV", "fan": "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", "shuffle": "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VVVVVVVVVVX/+2DE7ADOtWUyjBhxwgKtpRT0GphVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/+2DEu4PM5SUExBh6yAAANIAAAARVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVU="},menuTune='musica.mp3?v=1d74084fc5',fightTune='luta.mp3?v=3aca3bd529';
// nome: [gravações possíveis, volume, velocidade (menor = mais grave)]
const effects={
  tap:[['lay1','lay2'],.3,1.5],
  draw:[['slide1','slide2','slide3'],.55,1],card:[['place1','place2','place3'],.9,1],big:[['open'],1,.85],
  energy:[['lay1','lay2'],.8,1],evolve:[['shove'],.9,1],hit:[['throw1','throw2'],1,.7],counter:[['stack1','stack2','stack3'],.6,1],
  heal:[['handle'],.6,1.1],sick:[['collide'],.5,.75],ko:[['scatter'],1,.8],spin:[['shake'],.5,1],land:[['lay1','lay2'],1,.9],
  turn:[['fan'],.6,1],clash:[['shuffle'],.9,1],win:[['scatter'],.9,1]
};
const soundModes=['Som e música ligados','Só efeitos','Sem som'];
let soundMode=0,ac=null,bus=null;const tracks={};
try{soundMode=+localStorage.getItem('pokemon-tcg-som')%3||0;}catch{}
// O navegador só libera áudio depois de um toque ou tecla.
function wakeSound(){
  if(soundMode===2)return;
  try{
    if(!ac){
      ac=new AudioContext();bus=ac.createGain();bus.gain.value=.7;const squash=ac.createDynamicsCompressor();bus.connect(squash);squash.connect(ac.destination);
      for(const [name,data] of Object.entries(clips))ac.decodeAudioData(Uint8Array.from(atob(data),c=>c.charCodeAt(0)).buffer).then(x=>{tracks[name]=x;},()=>{});
    }
    if(ac.state!=='running'&&!document.hidden)ac.resume();
    playTune();
  }catch{}
}
// Uma música no menu e outra na luta; cada uma só baixa quando vai tocar e some aos poucos na troca.
const tunes={menu:{src:menuTune,volume:.24},fight:{src:fightTune,volume:.11}};
let tunePlaying=null;
function playTune(){
  const name=soundMode||S.phase==='end'?'':S.phase==='menu'?'menu':'fight';
  if(!ac||name===(tunePlaying?.name||''))return;
  const now=ac.currentTime;
  if(tunePlaying){tunePlaying.gain.gain.setTargetAtTime(0,now,.25);tunePlaying.source.stop(now+1.5);tunePlaying=null;}
  if(!name)return;
  const tune=tunes[name];
  if(!tune.track){tune.loading||=window.fetch(tune.src).then(x=>x.arrayBuffer()).then(x=>ac.decodeAudioData(x)).then(x=>{tune.track=x;playTune();},()=>{tune.loading=null;});return;}
  const source=ac.createBufferSource(),gain=ac.createGain();source.buffer=tune.track;source.loop=true;gain.gain.setValueAtTime(0,now);gain.gain.linearRampToValueAtTime(tune.volume,now+1);
  source.connect(gain);gain.connect(ac.destination);source.start();tunePlaying={name,source,gain};
}
for(const type of ['pointerdown','keydown'])addEventListener(type,wakeSound,true);
document.addEventListener('visibilitychange',()=>{if(ac)document.hidden||soundMode===2?ac.suspend():ac.resume();});
function sfx(name,wait=0,power=1){
  if(!ac||ac.state!=='running'||soundMode===2||document.hidden||calm())return;
  const [names,volume,speed]=effects[name],track=tracks[names[Math.floor(Math.random()*names.length)]];if(!track)return;
  const source=ac.createBufferSource(),gain=ac.createGain();source.buffer=track;source.playbackRate.value=speed*(.96+Math.random()*.08);gain.gain.value=volume*power;
  source.connect(gain);gain.connect(bus);source.start(ac.currentTime+Math.max(0,wait)/1000);
}
const soundHTML=()=>{const label=soundModes[soundMode];return '<button type="button" class="sound" data-sound aria-label="'+label+'. Clique para mudar" title="'+label+'"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z" fill="currentColor"/>'+(soundMode===2?'<path d="m16 9.5 5 5m0-5-5 5"/>':'<path d="M15.5 9a4.2 4.2 0 0 1 0 6'+(soundMode?'':'M18.2 6.5a8 8 0 0 1 0 11')+'"/>')+'</svg></button>';};
root.addEventListener('click',event=>{
  const el=event.target.closest('[data-sound]');if(!el)return;
  soundMode=(soundMode+1)%3;try{localStorage.setItem('pokemon-tcg-som',soundMode);}catch{}
  playTune();if(soundMode===2)ac?.suspend();else wakeSound();
  el.outerHTML=soundHTML();root.querySelector('[data-sound]')?.focus();
});
let finished=null;
// Depois de cada desenho: música do momento, compra de carta e fim de jogo.
function soundAfter(past){
  playTune();
  if(past&&S.phase==='play'){const n=root.querySelectorAll('[data-act=hand]').length-past.hand.size;for(let k=0;k<Math.min(n,7);k++)sfx('draw',k*90);}
  if(S.phase==='end'&&finished!==S&&!calm()){finished=S;if(S.winner!=='draw'&&(!cfg.bot&&!cfg.online||cfg.watch||S.winner===me))sfx('win',settle(0));}
}
// ---- Enfeites do menu: pokébolas em 3D caindo no fundo, entrada das telas e resposta ao clique. Seguem o botão Animações. ----
const sky=document.createElement('canvas'),pen=sky.getContext('2d');sky.className='sky';sky.setAttribute('aria-hidden','true');table.prepend(sky);
// Cada bola é uma esfera pintada ponto a ponto em 30 posições, de olhar para cima a olhar para baixo: o botão nunca some.
// A luz vai por cima e fica parada, como numa bola de verdade.
const turns=30,ballSize=132,ink=[18,18,22],cream=[232,230,226];
const balls3d=[
  [(x,y)=>[228,42,38]],
  [(x,y)=>Math.abs(Math.abs(x)-.62)<.11&&y>.28?[226,46,52]:[38,112,226]],
  [(x,y)=>Math.abs(Math.abs(x)-.46)<.1?[255,203,32]:[38,38,46]],
  [(x,y,z)=>Math.hypot(Math.abs(x)-.62,y-.55)<.23?[255,116,190]:[118,58,196]],
  [(x,y)=>Math.abs(y-.42)<.07?[226,46,52]:[40,38,44],[255,203,32]]
];
// Na memória comum: na de vídeo, o navegador apaga estes desenhos quando ela aperta e as bolas somem.
const inRAM={willReadFrequently:true};
const sheets=[],shade=document.createElement('canvas');
function* bake([top,belt=ink]){
  const sheet=document.createElement('canvas'),D=ballSize,R=D/2-1,g=sheet.getContext('2d',inRAM);sheet.width=D*turns;sheet.height=D;
  let r=0,e=0,u=0;
  const soft=(v,at)=>{const k=(at-v)*R/1.3+.5;return k<0?0:k>1?1:k;},over=(t,k)=>{if(k>0){r+=(t[0]-r)*k;e+=(t[1]-e)*k;u+=(t[2]-u)*k;}};
  const white=[252,252,252],grey=[170,172,180],light=[255,255,255];
  for(let f=0;f<turns;f++){
    const img=g.createImageData(D,D),data=img.data,lean=(f/(turns-1)-.5)*2.1,c=Math.cos(lean),s=Math.sin(lean);
    for(let j=0;j<D;j++)for(let i=0;i<D;i++){
      const x=(i+.5-D/2)/R,v=(D/2-j-.5)/R,q=x*x+v*v;if(q>1.05)continue;
      const w=Math.sqrt(Math.max(0,1-q)),y=v*c+w*s,z=w*c-v*s,p=y>0?top(x,y,z):cream;r=p[0];e=p[1];u=p[2];
      over(belt,soft(Math.abs(y),.085));
      if(z>0){const hub=Math.sqrt(x*x+y*y);if(hub<.4){over(ink,soft(hub,.33));over(white,soft(hub,.235));over(grey,soft(hub,.15));over(light,soft(hub,.12));}}
      const o=(j*D+i)*4;data[o]=r;data[o+1]=e;data[o+2]=u;data[o+3]=255*soft(Math.sqrt(q),1);
    }
    g.putImageData(img,f*D,0);yield;
  }
  sheets.push(sheet);
}
let painter=null;
// Alguns milésimos por quadro: a tela responde desde o começo e as bolas aparecem uma cor de cada vez.
function paintBalls(){
  const end=performance.now()+5;
  while(sheets.length<balls3d.length&&performance.now()<end){painter||=bake(balls3d[sheets.length]);if(painter.next().done)painter=null;}
}
function bakeShade(){
  const D=ballSize,R=D/2,g=shade.getContext('2d',inRAM);shade.width=shade.height=D;g.beginPath();g.arc(R,R,R-.6,0,7);g.clip();
  const glow=(x,y,r,stops)=>{const k=g.createRadialGradient(x,y,0,x,y,r);stops.forEach(([at,tone])=>k.addColorStop(at,tone));g.fillStyle=k;g.fillRect(0,0,D,D);};
  glow(D*.36,D*.3,D*.8,[[0,'#0000'],[.42,'#0000'],[.78,'#05051088'],[1,'#030308ee']]);
  glow(D*.78,D*.86,D*.3,[[0,'#ffd98a55'],[1,'#ffd98a00']]);
  glow(D*.34,D*.26,D*.26,[[0,'#ffffffe6'],[.35,'#ffffff80'],[1,'#fff0']]);
}
// Plano de trás: pequenas, escuras e lentas. Plano da frente: grandes, com peso, batem e rolam nos painéis.
let flock=[],dust=[],bits=[],ledges=[],words=[],wide=0,tall=0,lastTick=0,ledgeAt=0,nextPop=0,wordsAt=0,running=false;
const mouse={x:-999,y:-999};
function drop(b={},anywhere=false){
  const near=b.near??false,r=near?16+Math.min(10,tall*.014)+Math.random()*Math.min(26,tall*.04):9+Math.random()*10,side=Math.random();
  // Na tela larga a maioria cai pelos lados, para não brigar com o texto do meio.
  const x=wide>900&&side<.6?(side<.3?Math.random()*.2:1-Math.random()*.2)*wide:Math.random()*wide;
  return Object.assign(b,{near,r,x,y:anywhere?Math.random()*tall:-r-Math.random()*tall*(near?.9:.3),vx:(Math.random()-.5)*(near?70:16),vy:near?60:24+r*2.4,turn:Math.random()*6.3,spin:(Math.random()<.5?-1:1)*(near?.7+Math.random()*1.3:.3+Math.random()*.5),tilt:Math.random()*6.3,fade:1,kind:Math.floor(Math.random()*balls3d.length),dim:near?0:.62-r*.015});
}
function fit(){
  const ratio=Math.min(1.5,devicePixelRatio||1);wide=innerWidth;tall=innerHeight;sky.width=wide*ratio;sky.height=tall*ratio;pen.setTransform(ratio,0,0,ratio,0,0);pen.imageSmoothingQuality='high';
  const front=Math.round(Math.min(12,Math.max(4,wide*tall/95000))),back=Math.round(front*1.8);
  flock=Array.from({length:back+front},(_,k)=>drop({near:k>=back},true));
  dust=Array.from({length:wide<700?14:30},()=>({x:Math.random()*wide,y:Math.random()*tall,v:8+Math.random()*16,p:Math.random()*6.3,r:.8+Math.random()*1.5}));
}
function pop(b){
  const tone='rgb('+balls3d[b.kind][0](0,.2,.5)+')';
  bits.push({x:b.x,y:b.y,ring:b.r,life:1});
  for(let k=0;k<16;k++){const a=k/16*6.3+Math.random()*.3,v=90+Math.random()*170;bits.push({x:b.x,y:b.y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-40,r:2.5+Math.random()*4,tone:k%3?'#ffe08a':tone,life:1,spin:a});}
  drop(b);
}
function star(x,y,r,turn){pen.beginPath();for(let k=0;k<8;k++){const a=turn+k*Math.PI/4,q=k%2?r*.36:r;pen.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q);}pen.fill();}
function tick(now){
  if(sky.hidden||!sky.isConnected){running=false;return;}
  requestAnimationFrame(tick);
  const dt=Math.min(.04,(now-lastTick)/1000);lastTick=now;
  if(sheets.length<balls3d.length)paintBalls();
  if(now>ledgeAt){ledgeAt=now+200;wordsAt=now;ledges=root.querySelector('.deck-editor')?[]:[...root.querySelectorAll('.door,.duelist')].map(el=>el.getBoundingClientRect()).filter(q=>q.top>60&&q.top<tall);}
  // Texto solto na tela: a bola que passa por trás dele se apaga.
  if(now===wordsAt)words=[...root.querySelectorAll('h2,h3,.credit,label,p,.muted,.room-code strong,button:disabled')].filter(el=>!el.closest('.door,.duelist')).map(el=>{const k=document.createRange();k.selectNodeContents(el);return k.getBoundingClientRect();}).filter(q=>q.width&&q.bottom>0&&q.top<tall);
  if(now>nextPop){const seen=flock.filter(b=>b.near&&b.y>tall*.12&&b.y<tall*.8);if(nextPop&&seen.length)pop(seen[Math.floor(Math.random()*seen.length)]);nextPop=now+3200+Math.random()*2600;}
  pen.clearRect(0,0,wide,tall);
  pen.fillStyle='#ffd877';
  for(const d of dust){d.y-=d.v*dt;d.p+=dt*2;if(d.y<-4){d.y=tall+4;d.x=Math.random()*wide;}pen.globalAlpha=.16+.3*Math.abs(Math.sin(d.p));pen.beginPath();pen.arc(d.x+Math.sin(d.p*.6)*9,d.y,d.r,0,7);pen.fill();}
  pen.globalAlpha=1;
  for(const b of flock){
    const foot=b.y+b.r;
    if(b.near){
      b.vy=Math.min(300,b.vy+330*dt);
      const dx=b.x-mouse.x,dy=b.y-mouse.y,far=Math.hypot(dx,dy);if(far<b.r+70){b.vx+=dx/far*520*dt;b.vy+=dy/far*420*dt;}
    }
    b.x+=b.vx*dt;b.y+=b.vy*dt;
    if(b.near&&b.vy>0)for(const q of ledges)if(foot<=q.top+6&&b.y+b.r>=q.top&&b.x>q.left-b.r*.3&&b.x<q.right+b.r*.3){
      b.y=q.top-b.r;b.vy=b.vy>70?-b.vy*.52:0;
      // Parada em cima do painel, rola para a beirada mais perto e cai.
      const way=b.x<(q.left+q.right)/2?-1:1;if(Math.abs(b.vx)<90)b.vx+=way*(b.vy?26:150*dt);
      b.spin=b.vx/b.r;
    }
    b.turn+=dt*1.7;b.tilt+=b.spin*dt;
    const hid=words.some(q=>b.x>q.left-b.r&&b.x<q.right+b.r&&b.y>q.top-b.r&&b.y<q.bottom+b.r);b.fade+=((hid?.13:1)-b.fade)*Math.min(1,dt*7);
    if(b.y>tall+b.r*2||b.x<-b.r*3||b.x>wide+b.r*3)drop(b);
    const sheet=sheets[b.kind%Math.max(1,sheets.length)];if(!sheet)continue;
    const r=b.r;pen.globalAlpha=b.fade;pen.save();pen.translate(b.x,b.y);pen.rotate(b.tilt);pen.drawImage(sheet,Math.round((Math.sin(b.turn)*.5+.5)*(turns-1))*ballSize,0,ballSize,ballSize,-r,-r,2*r,2*r);pen.restore();
    pen.drawImage(shade,b.x-r,b.y-r,2*r,2*r);
    if(b.dim){pen.fillStyle='rgba(8,8,10,'+b.dim+')';pen.beginPath();pen.arc(b.x,b.y,r+.5,0,7);pen.fill();}
    pen.globalAlpha=1;
  }
  bits=bits.filter(e=>(e.life-=dt*(e.ring?1.9:1.3))>0);
  for(const e of bits){
    pen.globalAlpha=e.life;
    if(e.ring){
      const size=e.ring*Math.max(0,1+(1-e.life)*2.6),k=pen.createRadialGradient(e.x,e.y,0,e.x,e.y,size);k.addColorStop(0,'#fffbe6');k.addColorStop(.35,'#ffe08a99');k.addColorStop(1,'#ffe08a00');pen.fillStyle=k;pen.beginPath();pen.arc(e.x,e.y,size,0,7);pen.fill();
      pen.strokeStyle='#ffe9ad';pen.lineWidth=3*e.life;pen.beginPath();pen.arc(e.x,e.y,size*.9,0,7);pen.stroke();
    }else{e.vy+=240*dt;e.x+=e.vx*dt;e.y+=e.vy*dt;e.spin+=dt*5;pen.fillStyle=e.tone;star(e.x,e.y,e.r*(.5+e.life),e.spin);}
  }
  pen.globalAlpha=1;
}
addEventListener('resize',()=>{if(running)fit();});
sky.addEventListener('contextrestored',fit);
addEventListener('pointermove',event=>{mouse.x=event.pointerType==='mouse'?event.clientX:-999;mouse.y=event.clientY;},{passive:true});
let enteredPage='';
function decorate(){
  const menu=S.phase==='menu';sky.hidden=!menu||!animated;
  if(!sky.hidden&&!running){running=true;if(!sheets.length)bakeShade();fit();lastTick=performance.now();requestAnimationFrame(tick);}
  // Só anima ao trocar de tela: redesenhar a mesma não repete a entrada.
  root.classList.toggle('enter',menu&&animated&&enteredPage!==page);root.classList.toggle('lively',menu&&animated);
  enteredPage=menu?page:'';
}
table.addEventListener('click',event=>{
  if(!sky.hidden&&event.clientX){const hit=flock.find(b=>b.near&&Math.hypot(b.x-event.clientX,b.y-event.clientY)<b.r+10);if(hit&&!event.target.closest('button,input,select,a,.duelist,.door,dialog')){pop(hit);sfx('energy');return;}}
  const el=event.target.closest('button,summary,select,[data-act=hand],[data-act=target]');if(!el||el.matches('[data-sound]'))return;
  sfx(el.dataset.act==='go'?'draw':'tap');
  if(!animated||S.phase!=='menu'||!event.clientX)return;
  const box=table.getBoundingClientRect();ring({x:event.clientX-box.x,y:event.clientY-box.y},90,0,'#ffc93c',420);
},true);
function animate(past){
  root.style.setProperty('--end-wait','0ms');
  const now=performance.now();
  shown=new Map((S.ps||[]).flatMap((p,i)=>(p.b||[]).flatMap((unit,j)=>unit?[[unit,{i,j,c:unit.c,en:unit.en.length,energy:[...unit.en],dmg:unit.dmg,health:healthOf(unit),sick:conditionsOf(unit)}]]:[])));
  if(shownMatch!==S){shownMatch=S;motions=[];quietAt=cinemaFree=0;layer.replaceChildren();tosses=[];return;}
  if(!past||!root.querySelector('.field'))return;
  // Com moeda no ataque, dano e nocaute só aparecem depois que ela cai.
  const coins=tosses.length?tossCoins(tosses):0;tosses=[];
  root.style.setProperty('--fx-wait',coins+'ms');
  let wait=coins,step=0;
  if(fx?.miss){fx.miss=false;const node=nodeAt(1-fx.i,0);if(node)floatText('Sem dano','sick',boxOf(node),coins,Math.max(20,node.offsetWidth*.2));}
  // O número aparece primeiro; o nocaute quebra a carta logo depois.
  for(const [unit,old] of past.units)if(!shown.has(unit)){const hurtFor=wounds(unit,old,old.box,coins);wait=Math.max(wait,coins+shatter(old,coins+hurtFor*.6));}
  let end=now+wait;
  for(const [unit,x] of shown){
    const old=past.units.get(unit),start=now+wait+step*140;
    if(!old){end=Math.max(end,enter(unit,x,past,start,now));step++;continue;}
    if(old.c!==unit.c){sfx('evolve',start-now);end=Math.max(end,evolveInto(unit,x,old,past,start,now));step++;}
    else if(old.i!==x.i||old.j!==x.j){
      const box=boxOf(nodeAt(x.i,x.j));
      move(unit,now+wait,420,[{zIndex:3,transformOrigin:'0 0',transform:'translate('+(old.box.x-box.x)+'px,'+(old.box.y-box.y)+'px) scale('+old.box.w/box.w+','+old.box.h/box.h+')'},{zIndex:3,transformOrigin:'0 0',transform:'none'}],{easing:'cubic-bezier(.3,.8,.3,1)'});
      end=Math.max(end,now+wait+420);
    }
    const shock=wounds(unit,old,boxOf(nodeAt(x.i,x.j)),start-now);if(shock)end=Math.max(end,start+shock);
    if(x.en>old.en)sfx('energy',start-now);
    for(let k=old.en;k<x.en;k++)move(unit,start+(k-old.en)*110,480,[{opacity:0,transform:'translateY(-26px) scale(3.4)',boxShadow:'0 0 18px 6px #fff8c8'},{opacity:1,transform:'scale(1.5)',boxShadow:'0 0 14px 5px '+color[unit.en[k].t],offset:.6},{transform:'none',boxShadow:'none'}],{part:'.orb:nth-child('+(k+1)+')'});
  }
  resume(now);
  quietAt=Math.max(quietAt,end);
  root.style.setProperty('--end-wait',Math.max(0,quietAt-now)+'ms');
}
// Quem joga pelo teclado não perde o lugar quando a tela é refeita.
function heldFocus(){
  const el=document.activeElement;if(!el||el===document.body||!root.contains(el)||!el.dataset.act)return null;
  return [{act:el.dataset.act,id:el.dataset.id,i:el.dataset.i,j:el.dataset.j}];
}
function giveFocus(held){
  if(!held||S.phase==='menu'||root.contains(document.activeElement))return;
  const [{act,id,i,j}]=held,all=[...root.querySelectorAll('[data-act]:not(:disabled)')];
  (all.find(x=>x.dataset.act===act&&x.dataset.id===id&&x.dataset.i===i&&x.dataset.j===j)||all.find(x=>x.matches('.choice *'))||all.find(x=>x.matches('.controls *'))||all.find(x=>x.dataset.act==='hand'))?.focus({preventScroll:true});
}
// Leitor de tela: as novidades do histórico são lidas em voz alta.
const newsBox=Object.assign(document.createElement('div'),{className:'unseen'});newsBox.setAttribute('role','status');document.body.append(newsBox);
let newsTold=null;
function tellNews(){
  const top=S.phase==='menu'?null:S.logs?.[0];if(!top||top===newsTold)return;
  const list=[];for(const x of S.logs){if(x===newsTold||list.length>5)break;list.unshift(x);}
  newsTold=top;newsBox.textContent=list.join(' ');
}
// Recarregar ou fechar no meio de uma partida contra o computador perde a partida: o navegador pergunta antes.
addEventListener('beforeunload',event=>{if(S.phase!=='menu'&&S.phase!=='end'&&!cfg?.online&&!cfg?.tutor&&S.logs?.length>3&&!window.semAviso)event.preventDefault();});
function render(){
  // Enquanto a jogada do outro aparelho é repetida, a tela continua sendo a desta pessoa.
  const hold=[me,sel,target];if(cfg?.online&&S.phase!=='menu'&&me!==cfg.seat){me=cfg.seat;sel=null;target=0;}
  const past=before(),held=heldFocus();painting=true;try{paint();}finally{painting=false;}giveFocus(held);tellNews();animate(past);soundAfter(past);decorate();showAddress();recordMatch();callTurn();presentMatch();tutorSync();
  [me,sel,target]=hold;
}
// Histórico: fechado até a pessoa abrir; clicar fora fecha.
let logOpen=false;
document.addEventListener('click',event=>{
  const button=document.getElementById('log-button'),log=document.getElementById('match-log');
  if(!button||!log||log.contains(event.target)||!logOpen&&!button.contains(event.target))return;
  logOpen=!logOpen;log.hidden=!logOpen;button.setAttribute('aria-expanded',logOpen);
});
function paint(){
  if(S.phase==='menu'){
    root.innerHTML=menuHTML();
    return;
  }
  if(covered()){root.innerHTML=coverHTML();return;}
  if(['coin','chooseFirst'].includes(S.phase)&&(cfg.watch||S.seat!==me&&!locked)){root.innerHTML=`${titleHTML()}<div class="toss"><div class="coin"></div><strong>Esperando ${escapeCardText(names[S.seat])}</strong></div>`;return;}
  if(S.phase==='coin'){
    root.innerHTML=`${titleHTML()}<div class="toss"><div class="coin"></div><strong>${cfg.local?escapeCardText(names[me])+', cara':'Cara'} ou coroa?</strong><p class="muted">Quem vencer decide quem começa.</p><div class="actions">${btn('Cara','coin','data-j="0"',false,'gold')} ${btn('Coroa','coin','data-j="1"',false,'gold')}</div></div>`;
    return;
  }
  if(S.phase==='chooseFirst'){
    root.innerHTML=`${titleHTML()}<div class="toss"><div class="coin"></div><strong>${cfg.local?escapeCardText(names[me]):'Você'} ganhou a moeda!</strong><div class="actions">${btn('Começar','first','data-j="0"',false,'gold')} ${btn('Jogar em segundo','first','data-j="1"')}</div></div>`;
    return;
  }
let p=mine(),c=p.h.find(x=>x.id===sel),b=p.b[target],active=p.b[0],rules=!cfg.watch&&actor()===me,play=S.phase==='play'&&S.t===me&&!locked&&!pending&&!cfg.watch,setup=S.phase==='setup'&&S.seat===me&&!cfg.watch,actions='';
if(setup){actions=c?.k==='P'&&!c.stage?btn(!active?'Colocar como ativo':'Colocar no banco','basic','',!!active&&findSlot(p)<0,'gold'):'';actions+=btn('Concluir preparação','ready','',!active)}
if(play){
if(c?.k==='P'&&!c.stage)actions+=btn('Colocar no banco','basic','',findSlot(p)<0||!canBench(me,c),'gold');
if(c&&canOwnPower(me,c))actions+=btn(escapeCardText(show(c.ability)),'ownPower','data-id="'+c.id+'"',false,'gold');
if(c?.k==='P'&&c.stage)actions+=btn(`Evoluir ${b?.c.n||'Pokémon'}${b&&canEvo(p,c,target)&&endsTurn(c,b)?'<small>Sem Spirit Link: encerra a vez</small>':''}`,'evolve','',!canEvo(p,c,target),'gold');
if(c?.k==='E'){actions+=btn('Ligar energia','attach','',p.attached||!b||!canEnergy(me,c,b)||locked_(me,c),'gold');if(b&&c.special&&energyRule(c).only&&!energyRule(c).only(b.c,b))actions+='<span class="muted">Esta Energia não pode ser ligada a '+escapeCardText(show(b.c.n))+'.</span>';if(turboOK(p,target,c))actions+=btn('Turbo Animado','turbo')}
if(c?.k==='T')actions+=btn(`Usar ${show(c.n)}`,'trainer','',!available(p,c)||c.n==='Rare Candy'&&!p.h.some(x=>x.k==='P'&&x.stage===2&&p.b.some((b,j)=>b&&canEvo(p,x,j,true))),'gold');
if(active){for(let [i,at] of attacks(p,active).entries())actions+=btn(`${show(at.n)}${at.fx==='inferno'?' · 90×':at.dmg||at.d?' · '+(at.dmg||at.d):''}${payable(active,at)?'':`<small>Falta ${lackText(active,at)}</small>`}`,'attack',`data-j="${i}"`,!attackOK(me,at),'gold');if(target>0&&b)actions+=btn('Recuar para este Pokémon','retreat','',!canRetreat(p))}
p.b.forEach((x,k)=>{
  if(canPower(me,k))actions+=btn(escapeCardText(show(x.c.ability))+' · '+escapeCardText(show(x.c.n)),'power','data-j="'+k+'"');
  if(x?.c.fossil)actions+=btn('Descartar '+escapeCardText(show(x.c.n)),'dropFossil','data-j="'+k+'"');
});
for(const x of p.discard)if(canOwnPower(me,x))actions+=btn(escapeCardText(show(x.ability))+' · '+escapeCardText(show(x.n)),'ownPower','data-id="'+x.id+'"');
if(canStadium(me))actions+=btn('Usar '+escapeCardText(show(S.stadium)),'stadium');
actions+=btn('Encerrar turno','end')
}
let summary=S.phase==='setup'?'Preparação inicial':`${escapeCardText(names[S.t])} · Turno ${S.round}`;
root.innerHTML=`${titleHTML()}
<div class="field" style="--slots:${Math.max(...S.ps.map(slotsOf))}"><div class="table"><section class="half opp" aria-label="Banco de ${escapeCardText(names[1-me])}">${stats(1-me)}<div class="bench">${benchHTML(1-me)}</div></section>
<section class="duel" aria-label="Pokémon ativos"><div class="active" data-owner="${escapeCardText(names[1-me])}">${pokeHTML(opp().b[0],0,1-me)}</div>${stadiumHTML()}<div class="active own" data-owner="${cfg.local||cfg.watch?escapeCardText(names[me]):'Você'}">${pokeHTML(active,0,me)}</div></section>
<section class="half me" aria-label="Banco de ${escapeCardText(names[me])}">${stats(me)}<div class="bench">${benchHTML(me)}</div></section>${fx?'<div class="burn"></div>':''}</div></div>
<div class="banner"><span class="turn">${setup?'Preparação inicial':S.phase==='promote'&&!locked&&rules?'Escolha o novo ativo':S.phase==='end'?'Partida encerrada':summary}</span><span class="dot"> · </span>${setup?(p.b[0]?'Coloque mais Básicos no banco, se tiver, e conclua a preparação':'Escolha na mão um Pokémon Básico para ser o ativo'):!rules?escapeCardText(names[actor()])+(S.phase==='setup'?' está se preparando':' está jogando'):`Energia: ${p.attached?'usada':'livre'} · Apoiador: ${p.support?'usado':'livre'}`}</div>
${cfg.watch?`<div class="hand foe" aria-label="Mão de ${escapeCardText(names[1-me])}">${hand(1-me)}</div>`:''}<div class="hand">${hand()}</div><div class="controls"><div class="target">${c?`${show(c.n)} — ${desc[c.n]||(c.k==='T'&&trainerText[c.n]?escapeCardText(pt(trainerText[c.n])):'')|| (c.k==='P'?c.att.map(a=>show(a.n)+' ('+Object.entries(a.c).map(([t,n])=>n+' '+(t==='C'?'Incolor':t)).join(' + ')+')').join(' / '):'Selecione o Pokémon para ligar')}`:'Selecione uma carta da mão ou um Pokémon do campo.'}</div><div class="actions">${actions}</div>${cfg.watch?'':choiceHTML()||momentHTML()}</div>
${S.phase==='end'?`<div class="victory"><h2>${S.winner==='draw'?'Empate':escapeCardText(names[S.winner])+' venceu!'}</h2><p>${escapeCardText(S.reason)}</p><p>Prêmios: ${escapeCardText(names[me])} ${6-p.pr.length} × ${escapeCardText(names[1-me])} ${6-opp().pr.length}<br>Turnos: ${S.round} · Dano de ${escapeCardText(names[me])}: ${p.damage} · Turbo Animado: ${S.turbo}</p>${cfg.online?againHTML():btn('Jogar de novo','reset','','','gold')} ${btn('Copiar log','copyResult')} ${cfg.online?btn(cfg.watch?'Sair':'Voltar para a sala','menu'):''}<p class="deck-feedback" id="report-status" role="status"></p><textarea id="resulttext" rows="12" readonly placeholder=" " aria-label="Relatório da partida"></textarea><details><summary>Histórico completo da partida</summary><div class="log full-log">${S.logs.filter(readable).reverse().map(x=>'<div>'+escapeCardText(x)+'</div>').join('')}</div></details></div>`:''}<aside class="panel-log" id="match-log" aria-label="Histórico"${logOpen?'':' hidden'}><div class="log">${S.logs.filter(readable).slice(0,40).map(x=>`<div>${escapeCardText(x)}</div>`).join('')||'<div>Os baralhos foram embaralhados.</div>'}</div></aside>`;
}
function err(m){let el=document.getElementById('err');if(el)el.textContent=m}
root.addEventListener('change',e=>{
  const pick=['askpick','searchpick','recpick','costpick'].find(x=>e.target.classList.contains(x)),max=pending?.q?.max??pending?.max??pending?.n;
  if(pick&&e.target.checked&&root.querySelectorAll('.'+pick+':checked').length>max){e.target.checked=false;err('Só dá para escolher '+max+'.');}
  const pay=root.querySelector('[data-act=costConfirm]');if(pay){const n=root.querySelectorAll('.costpick:checked').length;pay.disabled=n!==pending.n;pay.textContent='Confirmar descarte ('+n+'/'+pending.n+')';}
if(e.target.classList.contains('inferno-count')){let total=[...root.querySelectorAll('.inferno-count')].reduce((s,x)=>s+Number(x.value),0);document.getElementById('forecast').textContent=`${total*90} de dano base`}});
root.addEventListener('click',e=>{
  if(e.target.closest('[data-inspect],[data-catalog]'))return;
  const el=e.target.closest('[data-act]');if(!el||el.disabled)return;
  const act=el.dataset.act,number=x=>x===undefined?null:Number(x);
  if(menuAct(act,el))return;
  input({act,j:number(el.dataset.j),id:number(el.dataset.id),i:number(el.dataset.i),sel,target,
    picks:[...root.querySelectorAll('.askpick:checked,.costpick:checked,.searchpick:checked,.recpick:checked')].map(x=>+x.value),
    counts:[...root.querySelectorAll('.inferno-count')].map(x=>[+x.dataset.j,+x.value]),n:Number(document.getElementById('mulligan-count')?.value)||0});
});
// Uma jogada inteira cabe em "a": nada aqui dentro lê a tela.
function doAct(a){const {act,j,id,picks}=a;let p=S.ps.length?mine():null,c=p?.h.find(x=>x.id===sel);
if(act==='takeSeat'){takeSeat();return}
if(act==='reset'){askLeave(()=>init(),'Começar de novo?','Começar de novo');return}
if(act==='menu'){if(S.phase==='menu'||cfg.online)showMenu();else askLeave(showMenu);return}
if(act==='deckEditor'&&S.phase==='menu'){openEditor();return}
if(act==='animations'){toggleAnimations();return}
if(act==='shareOpen'){pickFile();return}
if(act==='opponent'&&S.phase==='menu'){rival=[...campaign.characters.keys()].filter(x=>x!==campaign.player)[j];const mine=deckOf(0),foe=campaign.characters.get(rival),level=foe.level;if(listTrouble(mine.list)||deckTrouble(rival)){render();return}
  startMatch({names:[seatName(0),rival===seatName(0)?rival+' 2':rival],decks:[mine.name,foe.deck],lists:[mine.list,campaign.decks.get(foe.deck)],level,values:campaign.levels.get(level),bot:true});return}
if(act==='mulligan'&&S.phase==='mulligan'){draw(me,Math.min(pending.max,a.n));pending=null;openingDraws();return}
if(act==='coin'){if(locked)return;let flip=rnd()<.5?0:1;const caller=me,landed=()=>{locked=false;coinCall(flip,flip===j?caller:1-caller);if(flip===j||!cfg.bot){S.phase='chooseFirst';S.seat=flip===j?caller:1-caller;if(cfg.local)me=S.seat;render()}else{S.first=rnd()<.75?1:0;log(`${names[1]} ganhou a moeda e escolheu ${S.first?'começar':'jogar em segundo'}.`);S.phase='setup';render()}};if(!animated||calm()){landed();return}locked=true;later(landed,tossCoins([!flip]));return}
if(act==='first'){S.first=j?1-me:me;S.phase='setup';S.seat=0;S.cover=!!cfg.local;log(`${names[me]} ganhou a moeda e escolheu ${j?'jogar em segundo':'começar'}.`);render();return}
if(act==='copyResult'&&S.phase==='end'){
  const box=document.getElementById('resulttext'),status=document.getElementById('report-status');
  const text=matchReport(),copied=()=>{box.value='';status.textContent='Log copiado. É só colar.';};
  (navigator.clipboard?navigator.clipboard.writeText(text):Promise.reject()).then(copied,()=>{
    // Navegador sem permissão: copia pelo modo antigo e só mostra o texto se nem isso der.
    box.value=text;box.focus();box.select();
    if(document.execCommand('copy'))copied();else status.textContent='Log selecionado. Pressione Ctrl+C para copiar.';
  });
  return;
}
if(locked||S.phase==='end'||actor()!==me||covered())return;
if(pending?.kind==='ask'){
  const q=pending.q;
  if(act==='askUnit'&&q.units)answer(j<0?null:q.units[j]);
  if(act==='askOption'&&q.options)answer(j);
  if(act==='askConfirm'&&q.cards){const ids=picks;if(ids.length>q.max||ids.length<q.min){err(q.min===q.max?'Escolha '+q.max+'.':'Escolha de '+q.min+' a '+q.max+'.');return}answer(q.cards.filter(x=>ids.includes(x.id)));}
  if(act==='target'&&q.units){const u=q.units.find(u=>u.i===a.i&&u.j===j);if(u)answer(u);}
  if(act==='cancel'&&q.cancel){pending=null;render()}
  return;
}
if(S.t===me&&S.phase==='play'&&!pending){
  if(act==='power'){if(canPower(me,j))usePower(me,j);return}
  if(act==='ownPower'){const own=[...p.h,...p.discard].find(x=>x.id===id);if(own&&canOwnPower(me,own))useOwnPower(me,own);return}
  if(act==='stadium'){if(canStadium(me))useStadium(me);return}
  if(act==='dropFossil'){if(p.b[j]?.c.fossil)play(me,(function*(){const x=contextOf(me,p.b[j],{used:true});leave(x,unitOf(p.b[j]),'discard');yield* fillActive(x);})(),()=>settled(me));return}
}
if(act==='skipPower'){declined.set(p.b[j],p.turn);render();return}
if(act==='hand'){if(!pending){sel=sel===id?null:id;render()}return}
if(act==='target'){let i=a.i;if(pending?.kind==='promote'&&i===me&&j>0&&p.b[j]){p.b[0]=p.b[j];p.b[j]=null;if(S.t===me)p.b[0].arrived=p.turn;const end=pending.endAfter,next=S.ps.findIndex(x=>!x.b[0]);if(next>=0){pending={...pending,who:next};render();return}pending=null;S.phase='play';if(end)endTurn(S.t);else{render();if(isBot(S.t))later(ai,settle(300));}return}
if(pending?.kind==='reign'&&i===me&&p.b[j]){let cs=searchTake(p,x=>x.k==='E'&&x.t==='Fogo',1,p.b[j].en);if(cs.length){pending.left--;log(`Reino Infernal: energia ligada a ${show(p.b[j].c.n)}.`)}if(!pending.left||!cs.length)pending=null;render();return}
if(pending?.kind==='switch'&&i===me&&j>0&&swap(p,j)){const used=p.h.find(x=>x.id===pending.card);spend(p,used);log(names[me]+' usou '+show(used.n)+': '+show(p.b[0].c.n)+' virou o ativo.');pending=null;flush(me);return}
if(pending?.kind==='boss'&&i!==me&&j>0&&swap(opp(),j)){spend(p,p.h.find(x=>x.id===pending.card));log(names[me]+" usou Boss's Orders.");pending=null;sel=null;render();return}
if(i===me&&!pending){target=j;render()}return}
if(act==='basic'&&c?.k==='P'&&!c.stage){let k=S.phase==='setup'&&!p.b[0]?0:findSlot(p);if(k>=0&&canBench(me,c))place(me,c,k);sel=null;flush(me);return}
if(act==='ready'){finishSetup();return}
if(act==='evolve'&&c){evolve(me,c,target);flush(me);return}
if(act==='attach'||act==='turbo'){if(c)attach(me,c,target,act==='turbo');flush(me);return}
if(act==='trainer'&&c){playerTrainer(c);return}
if(act==='cancel'){pending=null;render();return}
if(act==='kieranSwitch'&&pending?.kind==='kieran'){pending={kind:'switch',card:pending.card};render();return}
if(act==='kieranBoost'&&pending?.kind==='kieran'){spend(p,p.h.find(x=>x.id===pending.card));p.kieran=30;log(names[me]+' usou Kieran: +30 de dano contra ex ou V neste turno.');pending=null;sel=null;render();return}
if(act==='crispinAttach'&&pending?.kind==='crispin'&&pending.ids.includes(id)&&p.b[j]){const e=take(p.h,id);p.b[j].en.push(e);log('Crispin ligou Energia de '+e.t+' a '+show(p.b[j].c.n)+'.');pending=null;render();return}
if(act==='candy'){let candy=p.h.find(x=>x.id===pending.card),evo=p.h.find(x=>x.id===id);if(canEvo(p,evo,j,true)){spend(p,candy);pending=null;evolve(me,evo,j,true);flush(me)}return}
if(act==='costConfirm'){let r=pending,card=p.h.find(x=>x.id===r.card),ids=picks;if(!validCost(p,card,ids,r.n)){err('Escolha a quantidade correta.');return}pending={kind:card.n==='Superior Energy Retrieval'?'recover':'search',card:card.id,paid:ids};render();return}
if(act==='searchConfirm'){let card=p.h.find(x=>x.id===pending.card),ids=picks;if(ids.length>pending.max){err('Limite de cartas excedido.');return}if(card.n==='Dawn'){let st=ids.map(id=>p.d.find(x=>x.id===id).stage);if(new Set(st).size!==st.length){err('Escolha apenas uma carta de cada estágio.');return}}commitSearch(card,ids);return}
if(act==='recoverConfirm'){let card=p.h.find(x=>x.id===pending.card),ids=picks;if(ids.length>pending.max){err('Limite excedido.');return}let n=card.n;payCost(p,pending.paid);spend(p,card);recover(p,x=>basicEnergy(x)||x.k==='P',pending.max,['Energy Recycler','Super Rod'].includes(n)?p.d:p.h,ids);log(`${names[me]} usou ${show(n)}.`);pending=null;sel=null;render();return}
if(act==='retreat'){let b=p.b[0];if(p.b[target]&&target>0&&canRetreat(p)){if(retreatPaid(me)){swap(p,target);log(names[me]+' recuou seu Pokémon ativo.');}flush(me)}return}
if(act==='attack'){let at=attacks(p)[j];if(!attackOK(me,at))return;if(at.fx==='inferno'||at.fx==='blazing'){pending={kind:at.fx,at:j};render()}else perform(me,at);return}
if(act==='blazingConfirm'&&pending?.kind==='blazing'){const at=attacks(p)[pending.at];if(!p.b[0]?.en.some(x=>x.id===id))return;pending=null;perform(me,at,[],id);return}
if(act==='infernoConfirm'&&pending?.kind==='inferno'){let map=Array(p.b.length).fill(0);a.counts.forEach(([k,n])=>{if(k in map)map[k]=n;});let at=attacks(p)[pending.at];pending=null;perform(me,at,map);return}
if(act==='end')endTurn(me)
}
function unitMoves(j){
  const shownMoves=[...root.querySelectorAll(j?'[data-act=retreat]':'[data-act=attack]')];
  return S.t===me&&S.phase==='play'?shownMoves.map(x=>({act:x.dataset.act,k:x.dataset.j,j,label:j?'Recuar e colocar como ativo':x.textContent,off:x.disabled})):[];
}
function zoomCard(c,moves,status){
  openCardDetails(c);
  cardPick.innerHTML=(status?'<p class="pick-count">'+escapeCardText(status)+'</p>':'')
    +(moves.length?'<div class="actions">'+moves.map((m,i)=>'<button type="button" class="'+(i||m.off?'':'gold')+'" data-move="'+i+'"'+(m.off?' disabled':'')+'>'+escapeCardText(m.label)+'</button>').join(' ')+'</div>':'');
  cardPick.onclick=event=>{
    const move=moves[event.target.closest('[data-move]')?.dataset.move];
    if(!move)return;
    cardDialog.close();
    if(move.j!==undefined)target=move.j;
    render();
    root.querySelector('[data-act="'+move.act+'"]'+(move.k===undefined?'':'[data-j="'+move.k+'"]'))?.click();
  };
}
cardDialog.addEventListener('click',event=>{if(event.target===cardDialog)cardDialog.close();});
// Antes de o jogo tratar o clique: ele escolhe um alvo, ou é só para ver a carta?
let choosing=false,aimed='';
root.addEventListener('click',event=>{
  const el=event.target.closest('[data-act=target]'),kind=pending?.kind;
  choosing=!!el&&(sel!==null&&+el.dataset.i===me||['promote','reign','switch'].includes(kind)&&+el.dataset.i===me||kind==='ask'&&!!pending.q.units?.some(u=>u.i===Number(el.dataset.i)&&u.j===Number(el.dataset.j))||kind==='boss'&&+el.dataset.i!==me);
  if(!el||kind||sel===null){aimed='';return;}
  const key=sel+':'+el.dataset.j;if(choosing&&aimed===key)choosing=false;else aimed=choosing?key:'';
},true);
root.addEventListener('click',event=>{
  const el=event.target.closest('[data-act=target]');
  if(!el||choosing||event.target.closest('[data-inspect]'))return;
  openUnit(el);
});
function openUnit(el){
  const i=Number(el.dataset.i),j=Number(el.dataset.j),unit=S.ps[i].b[j];
  if(!unit)return;
  const energy=Object.entries(unit.en.reduce((sum,e)=>({...sum,[e.t]:(sum[e.t]||0)+1}),{})).map(([type,n])=>n+' '+type).join(', ');
  zoomCard(unit.c,i!==me||cfg.watch?[]:unitMoves(j),names[i]+' · '+Math.max(0,hpOf(unit)-unit.dmg)+'/'+hpOf(unit)+' PV · vale '+unit.c.prize+(unit.c.prize>1?' prêmios':' prêmio')+' · '+(energy?'Energias: '+energy:'Sem energias')+(unit.tool?' · Ferramenta: '+show(unit.tool.n):''));
}
root.addEventListener('keydown',event=>{
  if((event.key==='Enter'||event.key===' ')&&event.target.matches('[data-act=hand],[data-act=target]')){event.preventDefault();event.target.click();}
});
loadCampaign();
loadOwn();
showMenu();
openLinked();
if(server.url&&session)pullDecks().then(()=>{if(idle()&&page!=='online')render();},()=>{});
})();
