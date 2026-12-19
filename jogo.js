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
  if(skins[key])return {...catalogCard(skins[key].base),art:key};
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
  ptTexts??=JSON.parse(document.getElementById('card-pt').textContent);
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
  cardDialogBody.innerHTML=`<div class="card-detail-grid">${cardArt(c,true)}<div>${cardDescription(c)}${art?`<p class="muted">Imagem de referência · ${escapeCardText(art.edition)}</p>${art.big?`<p><a href="${imageLink(art.big)}" target="_blank" rel="noopener noreferrer">Abrir imagem em tamanho maior</a></p>`:''}`:''}</div></div>`;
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
  openCardDetails(button.dataset.catalog?catalogCard(button.dataset.catalog):visibleCard(Number(button.dataset.inspect)));
});

function deckDetails(){
  return `<details class="decklists"><summary>Ver listas dos baralhos</summary><div class="deckgrid">${[...campaign.decks].map(([name,list])=>`<section><strong>${escapeCardText(name)}</strong><ul>${Object.entries(list).map(([n,q])=>`<li>${q} × ${escapeCardText(cardName(catalogCard(n)))} ${catalogButton(n)}</li>`).join('')}</ul></section>`).join('')}</div></details>`;
}
function titleHTML(){
  return `<div class="head"><div><h2>${escapeCardText(deckName(me).toUpperCase())} <span class="rival">× ${escapeCardText(deckName(1-me).toUpperCase())}</span></h2><div class="muted">${escapeCardText(names[me])} × ${escapeCardText(names[1-me])} · ${escapeCardText(cfg.level)}</div></div><div class="actions">${soundHTML()}${cfg.online?'':btn('Jogar de novo','reset')} ${(cfg.online&&S.phase!=='end'?btn(link.armed?'Confirmar desistência':'Desistir','quit'):btn(cfg.bot?'Trocar adversário':cfg.online?'Voltar para a sala':'Sair','menu'))} ${btn('Animações: '+(animated?'ligadas':'desligadas'),'animations')}${['coin','chooseFirst'].includes(S.phase)?'':`<button type="button" id="log-button" aria-controls="match-log" aria-expanded="${logOpen}">Histórico</button>`}</div></div>${cfg.online?`<p class="link-status" id="link-status" role="status">${escapeCardText(link.trouble)}</p>`:''}`;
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
  [/(?:if this Pokémon would be damaged by an attack, prevent that attack's damage done to this Pokémon|prevent that damage done to this Pokémon) if that damage is/g,'prevent all damage done to this Pokémon by attacks if that damage is'],[/[Ww]henever (?:an attack does )?(\d+) or (less|more) damage (?:is done )?to this Pokémon, prevent that damage/g,'prevent all damage done to this Pokémon by attacks if that damage is $1 or $2'],
  [/[Uu]nless all damage from this attack is prevented,/g,'If you did any damage with this attack,'],
  [/\b([Ii]f |, )?(?:if )?an attack (?:does damage to|damages) your opponent's Active Pokémon, that attack does (\d+) more damage(?: to your opponent's Active Pokémon)?/g,"$1your opponent's Active Pokémon takes $2 more damage from attacks"],[/next turn, if your opponent's Active Pokémon takes/g,"next turn, your opponent's Active Pokémon takes"],
  // dano
  [/ is not affected by/g," isn't affected by"],[/Don't apply (Weakness and Resistance|Resistance|Weakness)(?: for this attack)?\./g,"This attack's damage isn't affected by $1."],[/, and don't apply Weakness and Resistance to this damage/g,''],
  [/(?<=[Dd]iscard [^.]*) in order to use this attack/g,''],[/does (\d+) times the/g,'does $1 damage times the'],[/You may do \d+ damage plus (\d+) more damage/g,'You may do $1 more damage'],[/[Ee]ach of this Pokémon's attacks does/g,'attacks used by this Pokémon do'],[/\bits attacks do\b/g,'attacks used by this Pokémon do'],
  [/\b((?:your opponent's|your|this) (?:[^.,]*? )?Pokémon(?: ex| V| VMAX|-GX|-EX)?)'s attacks (cost|do)\b/g,'attacks used by $1 $2'],[/damage from (your .+?)'s attacks/g,'damage from attacks used by $1'],[/in this Pokémon's attack costs|in the attack cost of each of this Pokémon's attacks/g,'in the cost of attacks used by this Pokémon'],[/attacks that (.+?) uses? cost/g,'attacks used by $1 cost'],
  [/ to each Pokémon on each player's Bench/g,' to each Benched Pokémon «both»'],[/each Pokémon (that [^.]*? )?«both», except for this Pokémon/g,(_,w)=>'each other Pokémon '+(w||'')+'«both»'],[/ or Benched Pokémon(?=[ -](?:V|GX|EX))/g,' or Pokémon'],
  [/choose 1 of them and this attack does (\d+) damage to (?:it|that Pokémon)/g,"this attack does $1 damage to 1 of your opponent's Benched Pokémon"],[/have this Pokémon also do (\d+) damage to itself/g,'this Pokémon also does $1 damage to itself'],
  // ataque que falha e travas
  [/If your opponent's Active Pokémon tries to attack during your opponent's next turn, your opponent flips (a coin|2 coins)\./g,"During your opponent's next turn, if your opponent's Active Pokémon tries to attack, your opponent flips $1."],[/that attack does nothing\./g,"that attack doesn't happen."],[/That Pokémon can't use that attack during your opponent's next turn/g,"During your opponent's next turn, that Pokémon can't use that attack"],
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
  [/No more Evolution cards can be played/g,"Each player can't play any Evolution cards from their hand"],[/can't play any more Trainer cards this turn/g,"can't play any more Trainer cards this turn"],...[1,2,3].map(()=>[/\b(Grass|Fire|Water|Lightning|Psychic|Fighting|Darkness|Metal|Fairy|Dragon)(?=(?:,? or|,? and|,)(?: an?| \d)? \{\w\})/g,w=>'{'+TYPE_CODE[w]+'}']),
  [/Pokémon that have (\d+ or (?:less|fewer|more)) Energy attached can't attack/g,"your opponent's Pokémon that have $1 Energy attached can't attack"],[/[Ii]f (your opponent|they) attach(es)? an Energy card/g,'whenever $1 attach$2 an Energy card'],[/until the end of your opponent's next turn, (?=each|your|all)/gi,"Until the end of your opponent's next turn, "],
  [/(Choose (?:1 of|an attack)[^.]*?attacks?)\. [\w' -]+ copies that attack except for its Energy costs?[^.]*\./g,'$1 and use it as this attack.'],[/Your opponent chooses an attack from 1 of their Pokémon in play\. Use the chosen attack as this attack\./g,'Your opponent chooses an attack from 1 of their Pokémon and you use it as this attack.'],
  [/Discard the top card of your deck, and if that card is an? ([^.]+?), choose 1 of its attacks and use it as this attack\./g,'Discard the top card of your deck. Choose an attack from a $1 you find there and use it as this attack.'],
  [/Attach \w+ to 1 of your Pokémon\. Discard this card at the end of your turn\. If the Pokémon \w+ is attached to attacks, the attack does (\d+) more damage to the Active Pokémon/g,"During this turn, attacks used by your Active Pokémon do $1 more damage to your opponent's Active Pokémon"],[/each player flips a coin\. If heads, that player draws (\d+) cards\. If tails, they draw (\d+) cards/g,'each player flips a coin for $1 or $2 cards'],[/ that you find there/g,' you find there'],[/reveal their hand and put /g,'reveal their hand, and you put ']
];
// Deixa no mesmo formato as várias redações que as cartas usaram ao longo dos anos.
function norm(text,name=''){
  let s0='';
  let s=String(text||'').replace(/<span[^>]*title="(\w+)"[^>]*>[^<]*<\/span>/g,(all,t)=>TYPE_CODE[t]?'{'+TYPE_CODE[t]+'}':all).replace(/<[^>]+>/g,'')
    .replace(/[’‘]/g,"'").replace(/[“”]/g,'"').replace(/\[([GRWLPFDMYNC])\]/g,'{$1}').replace(/\s+/g,' ').replace(/oppponent/g,'opponent')
    .replace(new RegExp('\\b(?:'+typeNames+')+(?= less| more)','g'),w=>w.match(new RegExp(typeNames,'g')).map(t=>'{'+TYPE_CODE[t]+'}').join('')).replace(new RegExp('\\b(?:'+typeNames+'){2,}(?= Energy)','g'),w=>w.match(new RegExp(typeNames,'g')).map(t=>'{'+TYPE_CODE[t]+'}').join(''))
    .replace(new RegExp('(\\b[A-Z][a-z]+ )?\\b('+typeNames+')(?= (?:Energy|Pokémon|Mega|type|Weakness|Resistance)\\b)','g'),(all,w,t)=>w&&/Energy/.test(s0=all)||w&&!/^(?:Basic|Special|An?|Each|All|Any|The|If|Attach|Discard|Move|Search|Put|Your|Benched|Active|Evolution|As|When|That|Choose|Both)$/.test(w.trim())?all:(w||'')+'{'+TYPE_CODE[t]+'}')
    .replace(/\((?:both yours and your opponent's|yours and your opponent's)\)/gi,'«both»').replace(/\(yours or your opponent's\)/gi,'«either»').replace(/\(in addition to this attack's cost\)/gi,'«extra»')
    .replace(/for each ([^.]+?) cards? in your discard pile\. Then, shuffle those (?:[\w{}]+ )?cards into your deck/gi,(_,w)=>'for each '+w+' card in your discard pile. Then, shuffle all '+w+' cards from your discard pile into your deck')
    .replace(/«extra», and if (?:it|this Pokémon) would be Knocked Out by damage from (?:an attack from your opponent's Pokémon|an opponent's attack) during (?:their|his or her|your opponent's) next turn, (?:it|this Pokémon) (?:is not|isn't)/g,"«extra», during your opponent's next turn, if this Pokémon would be Knocked Out by damage from an attack, it is not").replace(/(discard 2 of your opponent's Pokémon) instead/g,'$1 and all cards attached to them instead')
    .replace(/\{GX\}|\{VSTAR\}/g,'');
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
    .replace(/Search your deck and choose /gi,'Search your deck for ').replace(/ you find there(?=,? and| onto| into| to)/g,' you find there').replace(/\s+/g,' ').replace(/ ,/g,',').trim();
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
  return false;
}
const power=b=>b&&!silenced(b)?b.c.ability:'';
const abil=b=>b&&!silenced(b)&&b.c.abil||{};
const toolRule=b=>{const r=toolFx[toolOf(b)];return r&&(!r.fits||r.fits(b.c,b))?r:{};};
// Uma regra pode depender dela mesma ("Pokémon {D}" numa Ferramenta que muda o tipo): na volta, vale o que está impresso.
const asking=new Set();
const guarded=(key,none,f)=>{if(asking.has(key))return none;asking.add(key);try{return f();}finally{asking.delete(key);}};
const auras=type=>guarded(type,[],()=>listAuras(type));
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
  for(const e of trainerSim[S.stadium]?.auras||[])if(e.type===type){const x=contextOf(S.t,S.ps[S.t].b[0],{from:'stadium'});if(!e.cond||e.cond(x))out.push({e,x});}
  for(const e of S.timed||[])if(e.type===type&&(e.round===S.round||e.round===Infinity)){const x=contextOf(e.i,e.self||e.b||S.ps[e.i].b[0],{from:'timed'});if(!e.b||sideOf(e.b)>=0)out.push({e,x});}
  return out;
}
const value=(e,x)=>typeof e.n==='function'?e.n(x):e.n;
const total=(type,b)=>guarded('total '+type,0,()=>{const u=unitOf(b),seen=new Set();return u.i<0?0:auras(type).reduce((s,{e,x})=>{if(!e.test(u,x)||e.once&&seen.has(e.once))return s;if(e.once)seen.add(e.once);return s+value(e,x);},0);});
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
const typesOf=b=>guarded('typesOf',[b.c.t],()=>{const t=auras('types').find(({e,x})=>e.test(unitOf(b),x));return t?t.e.n:[b.c.t];});
// ---- Energia: cada carta vira uma ou mais unidades, e cada unidade serve para alguns tipos ----
const ANY='*';
function energyUnits(e,b){
  if(!e.special){const twice=auras('double').some(({e:r,x})=>r.test(unitOf(b),x)&&r.t===e.t);return twice?[[e.t],[e.t]]:[[e.t]];}
  const r=energyRule(e);return r.gives?r.gives(b,e):[['Incolor']];
}
// "Toda Energia ligada conta como {R}": a unidade passa a servir também para esse tipo.
const painted=(list,b)=>{const t=auras('paint').find(({e,x})=>e.test(unitOf(b),x));return t?list.map(u=>u===ANY?u:[...u,t.e.t]):list;};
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
const ruleBox=c=>c.prize>1||/ (ex|EX|GX|V|VMAX|VSTAR|V-UNION)$|^Radiant |◇/.test(evoName(c));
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
  [/ that (?:evolves|evolve) from (.+)$/i,([w])=>/^this|^that|^1 of|^your|^it$/i.test(w)?null:c=>c.prev===w],
  [/,? except (?:any |for (?:any )?)?(.+)$/i,([w])=>{const f=filterOf(w);return f&&((c,b)=>!f(c,b));}],
  [/ (?:other than|excluding) (?:any )?(.+)$/i,([w])=>{const f=filterOf(w);return f&&((c,b)=>!f(c,b));}],
  [/ in play$/i,()=>()=>true]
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
  [/^radiant /i,()=>c=>/^Radiant /.test(c.n)]
];
const properName=/^(?:[♀♂A-Z0-9][\w'.:♀♂éÉ!?-]*|&|of|the|de|and|with)(?: (?:[♀♂A-Z0-9][\w'.:♀♂éÉ!?-]*|&|of|the|de|ex|with))*$/;
const filterMemo=new Map();
// "2 em qualquer combinação de Pokémon {G} e Energia {G} básica" -> função que diz se a carta (e o Pokémon em jogo) serve
function filterOf(phrase){
  if(!filterMemo.has(phrase))filterMemo.set(phrase,readFilter(phrase));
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
  if(/^(?:Fusion Strike|Rapid Strike|Single Strike|Team Plasma|Ultra Beast|TAG TEAM)/.test(s))return null;
  if(!properName.test(s)||/Pokémon|Energy$|^Basic|Prize|^This|^Your|^That|^The$/.test(s)&&!/^[A-Z]\w+(?: [A-Z]\w+)* Energy$/.test(s))return null;
  // Nome tem de existir no catálogo: frase mal lida não pode virar "carta que nunca aparece".
  if(new RegExp('^(?:'+typeNames+')$').test(s))return null;
  const plain=s.replace(/-(GX|EX)$/,' $1'),n=[s,plain,plain.replace(/s$/,'')].find(n=>cardNames().has(n));
  return n?c=>evoName(c)===n||evoName(c)===n+' δ':null;
}
let nameSet=null;
const cardNames=()=>nameSet||=new Set([...allCards().map(c=>c.name),...Object.values(db).map(evoName)]);
// ---- Pokémon citados no texto ----
// Devolve quem pode ser o alvo e quantos escolher (0 = todos).
const isActive=u=>u.j===0,enemy=(u,x)=>u.i!==x.i,ally=(u,x)=>u.i===x.i;
const targetMemo=new Map();
function targetOf(phrase){if(!targetMemo.has(phrase))targetMemo.set(phrase,readTarget(phrase));return targetMemo.get(phrase);}
function readTarget(phrase){
  const s=phrase.trim().replace(/ in play(?= |$)/i,'').replace(/ in any way you like$/i,'').replace(/,$/,'').replace(/^their new Active Pokémon$/i,"your opponent's Active Pokémon");let m;
  if(/^(?:this Pokémon|itself|this card)$/i.test(s))return {test:(u,x)=>u.b===x.b,k:0,self:true};
  if(/^(?:that Pokémon|it|them|those Pokémon|each of them|each of those Pokémon|the (?:new Active|chosen|new Benched) Pokémon|the Pokémon you (?:chose|evolved(?: in this way)?))$/i.test(s))return {test:(u,x)=>x.last?x.last.some(l=>l.b===u.b):u.b===x.b,k:0,that:true};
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
  if(m=s.match(/^(?:(?:up to )?(\d+)|an?) (?:of )?(?:the )?(.+?)(?: «either»)?$/i)){const f=filterOf(m[2]);return f&&{test:u=>f(u.b.c,u.b),k:Number(m[1])||1,upto:/up to/i.test(s)};}
  return null;
}
const targets=(t,x)=>inPlay().filter(u=>t.test(u,x)&&!(x.spare&&left(u.b)<=x.spare));
const handOf=x=>x.p.h.filter(c=>c!==x.c);
// ---- "para cada ..." ----
const uses=f=>Object.assign(f,{uses:true});
const amountMemo=new Map();
function amountOf(phrase){if(!amountMemo.has(phrase))amountMemo.set(phrase,readAmount(phrase));return amountMemo.get(phrase);}
function readAmount(phrase){
  const s=phrase.trim().replace(/^(?:the )?(?:number|amount) of /i,'').replace(/ in play(?= |$)/i,'');let m,t;
  const sumOf=(w,f)=>{const g=targetOf(w);return g&&{g,n:x=>targets(g,x).reduce((n,u)=>n+f(u.b),0)};};
  if(/^heads$/i.test(s))return x=>x.heads||0;if(/^tails$/i.test(s))return x=>(x.flips||0)-(x.heads||0);
  if(/(?:card|energy|pokémon|attachment|damage counter|counter|one)s?(?: that)?(?: card)? (?:you )?(?:discarded|revealed|moved|shuffled|put|placed|attached|returned)(?: (?:away|there|on it|into your deck|in the Lost Zone|to them))?(?: in this way|(?<=discarded|revealed))$/i.test(s)&&!/^(?:type|basic|pokémon|energy card|item|.+'s|\{)/i.test(s.replace(/^(?:energy|card|pokémon)s? (?:card )?you/i,''))){const w=s.match(/^(.+?)s? (?:that )?(?:you |was |were )?(?:discarded|revealed|moved|shuffled|put|placed|attached|returned)\b/i)?.[1],f=w&&!/counter|attachment|^cards?$|^one$/i.test(w)&&filterOf(w);return uses(x=>f&&x.got?.length===x.n?x.got.filter(c=>f(c)).length:x.n);}
  if(m=s.match(/^(.+?)(?: card)?s? (?:that )?(?:you |was |were )?(?:(?:discarded|revealed|found|put) in this way|discarded|revealed)$/i)){
    if(/^(?:different )?types? of (?:Basic Energy|Pokémon)$/i.test(m[1]))return uses(x=>new Set(x.got.map(c=>c.t)).size);
    const f=filterOf(m[1]);return f&&uses(x=>x.got.filter(c=>f(c)).length);
  }
  if(m=s.match(/^(.+?)(?: card)?s? (?:you find|that is) there$/i)){const f=filterOf(m[1]);return f&&uses(x=>(x.seen||[]).filter(c=>f(c)).length);}
  if(m=s.match(/^damage counters? on (.+)$/i))return (t=sumOf(m[1].replace(/^all of (?=your)/i,'all of '),b=>b.dmg/10))&&t.n;
  if(m=s.match(/^((?:(?:Basic|Special|\{\w\}) )*)Energy(?: cards?)? attached to (.+)$/i)){
    m[2]=m[2].replace(/^this Pokémon and your opponent's Active Pokémon$/i,'both Active Pokémon');const w=m[1],type=w.match(/\{(\w)\}/)?.[1];
    t=sumOf(/^(?:both Active|all) Pokémon$/i.test(m[2])?m[2].replace(/^all /i,'all ')+(/^all/i.test(m[2])?' «both»':''):m[2],b=>/Basic|Special/i.test(w)?b.en.filter(e=>/Special/i.test(w)===!!e.special&&(!type||e.t===LETTER[type])).length:energyCount(b,type&&LETTER[type]));return t&&t.n;
  }
  if(m=s.match(/^(\{\w\}) Energy and each (\{\w\}) Energy attached to (.+)$/i)){const a=amountOf(m[1]+' Energy attached to '+m[3]),b=amountOf(m[2]+' Energy attached to '+m[3]);return a&&b&&(x=>a(x)+b(x));}
  if(m=s.match(/^(?:(\{\w\}) Energy attached to this Pokémon but not used to pay for this attack's Energy cost|extra (\{\w\} )?Energy attached to this Pokémon(?: «extra»)?)$/i)){const t=LETTER[(m[1]||m[2]||'')[1]];return x=>{const c=costOf(x.b,x.at),need=t?c[t]||0:Object.values(c).reduce((a,b)=>a+b,0),spare=energyCount(x.b)-Object.values(c).reduce((a,b)=>a+b,0);return Math.max(0,Math.min(spare,energyCount(x.b,t)-need));};}
  if(m=s.match(/^(?:different )?type of Basic Energy(?: card)? in your discard pile$/i))return x=>new Set(x.p.discard.filter(basicEnergy).map(e=>e.t)).size;
  if(m=s.match(/^(?:different )?type of Basic Energy attached to (.+)$/i)){const g=targetOf(m[1]);return g&&(x=>new Set(targets(g,x).flatMap(u=>u.b.en.filter(basicEnergy).map(e=>e.t))).size);}
  if(m=s.match(/^Pokémon Tools?(?: cards?)? attached to (.+)$/i)){const g=targetOf(/^all Pokémon$/i.test(m[1])?m[1]+' «both»':m[1]);return g&&(x=>targets(g,x).filter(u=>u.b.tool).length);}
  if(/^Special Condition affecting your opponent's Active Pokémon$/i.test(s))return x=>conditionsOf(x.v).length;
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
  if(m=s.match(/^(Pokémon .+)$/i)){const f=filterOf(m[1].replace(/ «both»$/,''));return f&&(x=>inPlay().filter(u=>f(u.b.c,u.b)).length);}
  return null;
}
// ---- "se ..." ----
const conditionMemo=new Map();
function conditionOf(phrase){if(!conditionMemo.has(phrase))conditionMemo.set(phrase,readCondition(phrase));return conditionMemo.get(phrase);}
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
  return null;
}
// ---- Escolhas do adversário ----
const prey=n=>list=>[...list].sort((x,y)=>(left(y.b)<=n)*y.b.c.prize-(left(x.b)<=n)*x.b.c.prize||y.b.c.prize-x.b.c.prize||left(x.b)-left(y.b))[0];
const fuel=p=>list=>{const worth=u=>(attacks(p,u.b).some(a=>!payable(u.b,a))?50:0)+(u.j?0:20)+left(u.b)/20;return [...list].sort((x,y)=>worth(y)-worth(x))[0];};
const wounded=list=>[...list].sort((x,y)=>y.b.dmg-x.b.dmg)[0];
const worth=(p,c)=>c.k==='P'?c.stage?p.b.some(b=>b&&evoName(b.c)===c.prev)?50:12:p.b.filter(Boolean).length<4?30:8:c.k==='E'?p.h.some(x=>x.k==='E')?14:34:c.sup?20:10;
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
const crowded=()=>S.phase!=='setup'&&S.ps.some(p=>benched(p).length>benchSize(p));
function* trimBench(){for(const p of S.ps)while(benched(p).length>benchSize(p)){
  const i=S.ps.indexOf(p),u=yield {...askUnit('Banco acima do limite: descarte um Pokémon.',benched(p),{who:i,pick:l=>[...l].sort((a,b)=>a.b.en.length-b.b.en.length||a.b.c.h-b.b.c.h)[0]}),cancel:false};
  leave(contextOf(i,u.b),u,'discard');
}}
function play(i,gen,done){
  const step=answer=>{
    const {value:q,done:end}=gen.next(answer);
    if(end){const next=S.after?.shift()||(crowded()?trimBench():null);if(next){gen=next;step();return;}done?.();return;}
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
const finish=(x,n)=>{x.n=n;x.did=n>0;};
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
const stuck=p=>!p.b[0]||['Adormecido','Paralisado'].includes(p.b[0].cond)||any('noRetreat',p.b[0])||p.b[0].c.fossil;
const locked_=(i,c)=>auras('noPlay').some(({e,x})=>(e.side==='both'||(e.side==='foe')===(x.i!==i))&&e.f(c));
const noRecover=p=>auras('noRecover').some(({x})=>S.ps[x.i]!==p);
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
function heal(b,n){if(any('noHeal',b))return 0;const k=Math.min(n,b.dmg);b.dmg-=k;if(k){b.healed=S.round;log(show(b.c.n)+' curou '+k+' de dano.');}return k;}
const cure=b=>{b.cond='';b.poison=0;b.burn=false;};
function afflict(x,b,kind,n=1){
  if(!b)return;
  const u=unitOf(b);
  if(blocked(b,x)||auras('noStatus').some(({e,x:o})=>e.test(u,o)&&(!e.kinds||e.kinds.includes(kind)))){log(show(b.c.n)+' não ficou '+kind+': está protegido.');return;}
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
    const pool=pile.filter(c=>!got.includes(c)&&c!==x.c&&g.f(c)),alike=new Set(pool.map(c=>c.n)).size<2;
    const max=Math.min(o.room??99,g.count?g.count(x):g.max),need=o.hidden||x.opt?0:Math.min(max,pool.length,g.count?0:g.min);
    if(o.who!=null&&o.who!==x.i&&need===pool.length||!o.hidden&&need===pool.length&&need>0){got.push(...pool);continue;}
    if(max<=0)continue;
    if(alike&&!g.count&&!x.opt&&g.min===g.max&&!o.who){got.push(...pool.slice(0,max));continue;}
    let list=yield* ask(x,askCards((o.title||'Escolha')+(need===max?' '+max:' até '+Math.min(max,pool.length))+' carta(s)'+(o.of?' '+o.of:'')+'.',pool,max,{need,who:o.who,seen:o.seen,pick:o.pick||(l=>best(o.owner||x.p,max)(l))}));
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
const freeSlots=p=>{let n=0;for(let j=1;j<=benchSize(p);j++)if(!p.b[j])n++;return n;};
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
  x.got=got;x.from=[...new Set(from)];finish(x,got.length);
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
function evolveOnto(x,b,c){
  const i=sideOf(b);b.c=c;b.stack.push(c);b.evo=S.ps[i].turn;b.evoHand=true;clean(b,true);b.powerTurn=0;react(fire('onEvolve',{last:[unitOf(b)]},(e,o)=>e.self?o.b===b:!e.foe||o.i!==i));log(names[i]+' evoluiu para '+show(c.n)+'.');
}
function* evolveFromDeck(x,t,f,o={}){
  begin(x);let n=0;
  const list=t.k?yield* units(x,{...t,upto:true},{title:'Qual Pokémon evolui?',f:u=>x.p.d.some(c=>c.k==='P'&&c.prev===evoName(u.b.c)&&f(c))}):targets(t,x);
  for(const u of list){
    const [c]=yield* ask(x,askCards('Evolução de '+show(u.b.c.n)+':',x.p.d.filter(c=>c.k==='P'&&c.stage&&c.prev===evoName(u.b.c)&&f(c)),1,{need:0}));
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
const timedAura=(x,e,round,b)=>(S.timed||=[]).push({...e,i:x.i,b,round});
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
  [/^this Pokémon (?:also )?does (\d+) damage to itself(?: for each (.+))?$/i,([n,e])=>{const f=e&&amountOf(e);return (!e||f)&&act(x=>{const d=n*(f?f(x):1);x.b.dmg+=d;say(x,d+' de dano em si mesmo.');},{self:+n,...val(-n/4)});}],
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
  [/^search your deck for (an?|\d+) cards?$/i,([n])=>op(function*(x){begin(x);const l=yield* choose(x,x.p.d,[{f:()=>true,min:count(n),max:count(n)}],{title:'Busque',of:'no baralho'});x.got=l;finish(x,l.length);},val(14))],
  [/^shuffle your deck, then put (?:that card|those cards) on top of it(?: in any order)?$/i,()=>op(function*(x){const l=yield* arrange(x,x.got,best(x.p,1));for(const c of l)take(x.p.d,c.id);shuffle(x.p.d);x.p.d.unshift(...l);})],
  [new RegExp('^(put|shuffle|return|discard) (.+?) (?:from (your|your opponent\'s) (discard pile|hand)(?: or your hand)?) ?('+DEST+')?(?: in any order)?$','i'),([v,w,who,from,to])=>{
    const g=groupsOf(w),foe=/opp/i.test(who);if(!g||!to&&!/^discard/i.test(v))return null;const src=foe?'opponent '+from:from,dest=to||'discard';
    return op(function*(x){
      const p=foe?x.q:x.p,pile=pileOf(x,src),room=/bench/i.test(dest)?freeSlots(p):99;
      if(/discard/i.test(from)&&/hand/i.test(dest)&&!foe&&x.src!=='attack'&&noRecover(p)){log('O adversário impede cartas do descarte de irem para a mão.');finish(x,0);return;}
      const all=g.length===1&&g[0].min>=99,l=all?pile.filter(c=>c!==x.c&&g[0].f(c)):yield* choose(x,pile,/bench/i.test(dest)?g.map(y=>({...y,f:c=>c.k==='P'&&y.f(c)})):g,{title:/hand/i.test(from)?'Da mão, escolha':'Do descarte, escolha',room,owner:p,pick:/hand/i.test(from)?l=>g[0].min<g[0].max&&!x.greedy?[]:junk(p,g[0].max)(l):undefined});
      for(const c of l)take(pile,c.id);send(x,p,l,dest);x.got=l;finish(x,l.length);log(names[foe?1-x.i:x.i]+': '+listed(l)+' '+zone(dest)+'.');
      if(/bench/i.test(dest))x.last=unitsOf(p,b=>l.includes(b.c));
    },{soft:true,cost:/hand/i.test(from)&&!foe,guess:x=>Math.min(g[0].max,pileOf(x,src).filter(c=>c!==x.c&&g[0].f(c)).length),can:x=>pileOf(x,src).some(c=>c!==x.c&&g.some(y=>y.f(c)))&&!(/discard/i.test(from)&&/hand/i.test(dest)&&!foe&&x.src!=='attack'&&noRecover(x.p))&&(!/bench/i.test(dest)||freeSlots(foe?x.q:x.p)>0),need:g[0].count?0:sum(g,y=>y.min),
      val:x=>/hand/i.test(from)?foe?10:-7*sum(g,y=>y.min>=99?handOf(x).length:y.min):pileOf(x,src).some(c=>g.some(y=>y.f(c)))?(foe?3:/hand|bench/i.test(dest)?13:x.p.d.length<10?15:3)*Math.min(3,g[0].max):0});}],
  [/^attach (.+?) from your ((?:opponent's )?(?:hand|discard pile)) to (.+?)( in any way you like)?$/i,([w,from,to])=>{if(/^opp/i.test(from))to=to.replace(/^their /i,"your opponent's ");const g=groupsOf(w),each=/^each of /i.test(to),t=targetOf(to.replace(/^each of (?=them|those)/i,''));return g&&t&&op(x=>attachTo(x,pileOf(x,from),g,t,{each:each||/^each of/i.test(to)}),
    {soft:true,can:x=>pileOf(x,from).some(c=>g.some(y=>y.f(c)))&&targets(t,x).length>0,...val(x=>pileOf(x,from).some(c=>g.some(y=>y.f(c)))&&targets(t,x).length?18*Math.min(3,g[0].max):0)});}],
  [/^choose (.+?) from your discard pile(?: up to (?:the (?:number|amount) of )?(.+?))? and attach them to (.+?)(?: in any way you like)?$/i,([w,n,to])=>{const f=filterOf(w),a=n&&amountOf(n),t=targetOf(to);return f&&t&&(!n||a)&&op(x=>attachTo(x,x.p.discard,[{f,min:0,max:99,count:a}],t),{can:x=>x.p.discard.some(c=>f(c)),...val(30)});}],
  [/^choose (up to )?(\d+) of your (.+?) and attach (.+?) from your (hand|discard pile) to each of them$/i,([up,n,w,c,from])=>{const t=targetOf('1 of your '+w),g=groupsOf(c);return t&&g&&op(x=>attachTo(x,pileOf(x,from),g,t,{each:true,max:+n}),val(30));}],
  [/^(?:discard|put) the (top|bottom) (?:(\d+) )?cards? of (your|your opponent's|each player's) deck(?: (in(?:to)? the Lost Zone|into your hand))?$/i,([b,n,who,to])=>act(x=>{const k=+n||1;
    if(to){const p=/opp/i.test(who)?x.q:x.p,l=p.d.splice(0,k);send(x,p,l,to);x.got=l;finish(x,l.length);return;}
    if(/each/i.test(who)){mill(x,x.i,k);mill(x,1-x.i,k);}else mill(x,/opp/i.test(who)?1-x.i:x.i,k,/bottom/i.test(b));},{guess:()=>+n||1,...val(/opp/i.test(who)?8*Math.min(3,+n||1):-6)})],
  // Energias e Ferramentas em jogo
  [new RegExp('^(discard|put|shuffle) (.+?)(?: attached to| from)(?: among)? (.+?)(?: ('+DEST+')(?: in any way you like)?)?$','i'),([v,w,who,to])=>{
    const m=w.match(/^(up to \d+|an?|\d+|all|any (?:amount|number) of|as many)(?: of)? (.+?)(?: cards?)?(?: as you like)?$/i),q=m&&span(m[1]),t=targetOf(who);if(!q||!t||!to&&!/^discard/i.test(v)||!/Energy|Tools?|Capsules?|attached/i.test(w))return null;
    const f=/^cards?$/i.test(m[2])?()=>true:filterOf(m[2].replace(/ and /,' and '));if(!f)return null;
    const mine=!t.foe&&!/«|opponent/.test(who);
    return op(x=>strip(x,t,(c)=>c.k==='E'&&/^Energy$/i.test(m[2])||f(c),q,to||'discard',{share:mine&&!t.self||!!q[0]!==!!q[1],want:()=>true}),{soft:true,need:q[0],cost:mine,drop:mine&&!q[0]?0:mine?Math.min(q[1],99):0,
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
  [/^(?:look at your face-down Prize cards|look at 1 of your (?:opponent's )?face-down Prize cards|turn (?:1|all|up to \d+) of your (?:face-down )?Prize cards face up)$/i,()=>act(x=>{tell(x.i,'Seus prêmios: '+listed(x.p.pr)+'.');},val(1))],
  // formas com redação própria
  [/^this attack does (\d+) damage to your opponent's Pokémon (\d+) times$/i,([n,k])=>op(function*(x){const m=new Map();for(let z=0;z<k;z++){const u=yield* ask(x,askUnit('Dano '+(z+1)+' de '+k+': em qual Pokémon?',unitsOf(x.q),{pick:l=>l.find(u=>left(u.b)-(m.get(u.b)||0)<=(k-z)*n&&left(u.b)>(m.get(u.b)||0))||l[0]}));m.set(u.b,(m.get(u.b)||0)+ +n);}for(const [b,d] of m)hit(x,unitOf(b),d);},val(n*k*.8))],
  [/^(?:put|during Pokémon Checkup, put) (\d+) more damage counters on (.+)$/i,([n,w])=>clause('Put '+n+' damage counters on '+w)],
  [/^reveal (.+?) from your hand$/i,([w])=>{const g=groupsOf(w);return g&&op(function*(x){const l=yield* choose(x,x.p.h,g,{title:'Mostre da mão: escolha',pick:l=>l});x.got=l;finish(x,l.length);log(names[x.i]+' mostrou: '+listed(l)+'.');},{guess:x=>handOf(x).filter(c=>g[0].f(c)).length});}],
  [/^switch a card from your hand with the top card of your deck$/i,()=>op(function*(x){const [c]=yield* ask(x,askCards('Qual carta vai para o topo do baralho?',handOf(x),1,{need:1,pick:junk(x.p,1)}));if(!c)return;const t=x.p.d.shift();x.p.d.unshift(take(x.p.h,c.id));if(t)x.p.h.push(t);},{can:x=>handOf(x).length>0&&x.p.d.length>0,...val(5)})],
  [/^(?:choose|put) an? card in your hand that evolves from this Pokémon and put it onto this Pokémon to evolve it$/i,()=>op(function*(x){const [c]=yield* ask(x,askCards('Qual evolução?',handOf(x).filter(c=>c.k==='P'&&c.prev===evoName(x.b.c)),1,{need:1}));if(!c){finish(x,0);return;}take(x.p.h,c.id);evolveOnto(x,x.b,c);x.last=[unitOf(x.b)];finish(x,1);},{can:x=>handOf(x).some(c=>c.k==='P'&&c.prev===evoName(x.b.c)),...val(25)})],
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
  [/^count your Prize cards, shuffle them, and put them on the bottom of your deck$/i,()=>act(x=>{const l=shuffle(x.p.pr.splice(0));x.n=l.length;x.prizes=l.length;x.p.d.push(...l);},val(5))],
  [/^take that many cards from the top of your deck and put them face down as your Prize cards$/i,()=>act(x=>{x.p.pr.push(...x.p.d.splice(0,x.prizes));})],
  [/^discard (\d+) more cards in this way$/i,([n])=>act(x=>mill(x,x.zone==='p.discard'?x.i:1-x.i,+n))],
  [/^discard this card$/i,()=>act(x=>{const p=x.p,b=x.b;if(x.card&&b&&(b.tool===x.card||b.en.includes(x.card))){detach(b,x.card);p.discard.push(x.card);log(show(x.card.n)+' foi descartada.');}})],
  [/^shuffle this [\w' ]+ into your deck instead of discarding it$/i,()=>act(x=>{const c=x.c&&take(x.p.discard,x.c.id);if(c){x.p.d.push(c);shuffle(x.p.d);}})],
  [/^at the end of this turn, (.+)$/i,([w])=>{const o=clause(cap(w));return o&&act(x=>timedAura(x,{type:'onCheckup',ops:[o],mine:true},S.round));}],
  [/^devolve 1 of your evolved (.+?) by putting any number of Evolution cards on it into your hand$/i,([w])=>{const t=targetOf('1 of your '+w);return t&&op(function*(x){const [u]=yield* units(x,t,{f:u=>u.b.stack.length>1});if(!u)return;const k=u.b.stack.length>2?yield* ask(x,askOption('Quantas evoluções voltam para a mão?',['1','2'])):0;devolve(x,u,'hand',k===1);},{can:x=>targets(t,x).some(u=>u.b.stack.length>1),...val(2)});}],
  [/^choose an attack from an? (.+?) you find there and use it as this attack$/i,([w])=>{const f=filterOf(w);return f&&{copy:x=>(x.seen||[]).filter(c=>c.k==='P'&&f(c)).flatMap(c=>c.att.filter(a=>!a.fx).map(a=>({u:{b:{c}},a}))),uses:true,dmg0:true};}],
  [/^(?:discard|choose) (any amount of|up to \d+|all) (Basic \{\w\}) Energy or (?:any amount of|up to \d+|all) (Basic \{\w\}) Energy (?:from|attached to) this Pokémon$/i,([n,a,b])=>{const q=span(n),fs=[a,b].map(w=>filterOf(w+' Energy')),t=targetOf('this Pokémon');const most=x=>Math.max(...fs.map(f=>x.b.en.filter(c=>f(c)).length));return q&&fs.every(Boolean)&&op(function*(x){const open=fs.filter(f=>x.b.en.some(c=>f(c)));if(!open.length){x.got=[];finish(x,0);return;}const k=open.length>1?yield* ask(x,askOption('Descartar qual tipo?',open.map(f=>x.b.en.find(c=>f(c)).n))):0;yield* strip(x,t,open[k||0],q,'discard');},{soft:true,cost:true,guess:x=>Math.min(q[1],most(x))});}],
  [/^search your deck for (up to \d+ .+?), put 1 cards you find there into your hand$/i,([w])=>{const g=groupsOf(w);return g&&op(function*(x){begin(x);const l=yield* choose(x,x.p.d,g,{title:'Busque',of:'no baralho',hidden:true});for(const c of l)take(x.p.d,c.id);shuffle(x.p.d);const [k]=l.length>1?yield* ask(x,askCards('Qual vai para a mão?',l,1,{need:1})):l;if(k)x.p.h.push(k);x.other=l.filter(c=>c!==k);finish(x,l.length);log(names[x.i]+' buscou: '+listed(l)+'.');},{can:x=>x.p.d.length>0,...val(25)});}],
  [/^attach the other to (.+)$/i,([w])=>{const t=targetOf(w);return t&&op(function*(x){const l=x.other||[];if(!l.length)return;const [u]=yield* units(x,t,{title:'Quem recebe a Energia?',pick:fuel(x.p)});if(!u){x.p.h.push(...l);return;}u.b.en.push(...l);log(listed(l)+' foi para '+show(u.b.c.n)+'.');});}],
  [/^attach the (.+?) cards you discarded in this way to (.+?)( in any way you like)?$/i,([w,to])=>{const f=filterOf(w),t=targetOf(to);return f&&t&&op(function*(x){const l=(x.got||[]).filter(c=>f(c)&&x.p.discard.includes(c));for(const c of l){const u=(yield* units(x,t.k||targets(t,x).length<2?t:{...t,k:1},{title:'Quem recebe '+show(c.n)+'?',pick:fuel(x.p)}))[0];if(!u)return;u.b.en.push(take(x.p.discard,c.id));log(show(c.n)+' foi ligada a '+show(u.b.c.n)+'.');}},val(12));}],
  [/^choose a Pokémon(?: in play)? «either» that has the least HP remaining, except for this Pokémon, and it is Knocked Out$/i,()=>op(function*(x){const l=inPlay().filter(u=>u.b!==x.b&&left(u.b)>0),m=Math.min(...l.map(u=>left(u.b)));const u=yield* ask(x,askUnit('Nocautear qual Pokémon?',l.filter(u=>left(u.b)===m),{pick:l=>l.find(u=>u.i!==x.i)||l[0]}));if(u)kill(x,u);},val(60))],
  [/^shuffle all of your opponent's Benched Pokémon that you didn't choose, and all cards attached to those Pokémon, into their deck$/i,()=>act(x=>{const keep=(x.last||[]).map(u=>u.b);for(const u of benched(x.q).filter(u=>!keep.includes(u.b)))leave(x,u,'deck');},val(x=>Math.max(0,benched(x.q).length-3)*30))],
  [/^your opponent chooses an attack from 1 of their Pokémon and you use it as this attack$/i,()=>({copy:x=>unitsOf(x.q).flatMap(u=>u.b.c.att.filter(a=>!a.fx&&!(a.sim?.ops||[]).some(o=>o.copy)).map(a=>({u,a}))),foe:true,pre:true})],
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
  [/^(?:then, take that many cards from the top of your deck and put them face down as your Prize cards|if you don't have that many cards in your deck, this attack does nothing)$/i,()=>act(()=>{},val(0))],
  [/^choose 1 of your opponent's Pokémon-GX or Pokémon-EX (\d+) times$/i,([n])=>op(function*(x){
    for(let k=1;k<=n;k++){const l=open(x,unitsOf(x.q,b=>/ (?:GX|EX)$/.test(evoName(b.c))&&left(b)>0));if(!l.length)return;
      const u=yield* ask(x,askUnit('30 de dano ('+k+' de '+n+'): em quem?',l,{pick:z=>[...z].sort((a,b)=>left(a.b)-left(b.b))[0]}));if(u)strike(x,u.b,30);}
  },val(x=>unitsOf(x.q,b=>/ (?:GX|EX)$/.test(evoName(b.c))).length?120:0))],
  [/^for each time you chose a Pokémon, do 30 damage to it$/i,()=>act(()=>{},val(0))],
  [/^return only this Pokémon to the top of your deck$/i,()=>op(function*(x){const u=unitOf(x.b);if(u.i<0)return;leave(x,u,'top','one');yield* fillActive(x);},val(2))],
  [/^replace this Pokémon with a (.+?) from your deck, except any (.+)$/i,([w,no])=>{const f=filterOf(w);return f&&op(function*(x){begin(x);const [c]=yield* choose(x,x.p.d,[{f:c=>f(c)&&evoName(c)!==no,min:0,max:1}],{title:'Busque',of:'no baralho',hidden:true});if(c){const u=unitOf(x.b);take(x.p.d,c.id);leave(x,u,'discard');x.p.h.push(c);place(u.i,c,u.j);}shuffle(x.p.d);},val(8));}],
  [/^evolve 1 of your Basic Pokémon into a Stage 2 card from your hand$/i,()=>{const fit=(x,u)=>handOf(x).filter(c=>c.k==='P'&&c.stage===2&&c.basic===evoName(u.b.c)),list=x=>unitsOf(x.p,b=>!b.c.stage&&b.stack.length===1&&b.born!==x.p.turn&&!any('noEvolve',b)).filter(u=>fit(x,u).length);return op(function*(x){const u=yield* ask(x,askUnit('Qual Pokémon Básico evolui?',list(x),{pick:l=>l[0]}));if(!u)return;const [c]=fit(x,u).length>1?yield* ask(x,askCards('Para qual carta?',fit(x,u),1,{need:1})):fit(x,u);take(x.p.h,c.id);evolveOnto(x,u.b,c);x.last=[unitOf(u.b)];},{can:x=>x.p.turn>1&&list(x).length>0,...val(45)});}],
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
  [/^choose (?!a Special|a random)((?:up to )?\d+ of (?:your|your opponent's) .+?|a Pokémon .+)$/i,([w])=>{const t=targetOf(w);return t&&op(function*(x){const l=yield* units(x,t,{title:'Escolha o Pokémon.'});finish(x,l.length);},{can:x=>targets(t,x).length>0,guess:()=>t.k});}],
  [/^(your|their) turn ends$/i,([w])=>act(x=>{S.ps[/^your/i.test(w)?x.i:S.t].over=S.round;},val(-25))],
  [/^you win this game$/i,()=>act(x=>win(x.i,'Efeito de ataque'),val(999))],
  // travas do próprio Pokémon
  [/^during your next turn, this Pokémon can't (?:attack|use attacks)$|^this Pokémon can't attack during your next turn$/i,()=>act(x=>{x.b.block=x.p.turn+1;},{lock:true})],
  [/^during your next turn, this Pokémon can't use (.+)$/i,([n])=>act(x=>{mark(x.b).ban=[n,S.round+2];},{mild:true})],
  [/^this Pokémon can't use (.+?) again until it leaves the Active Spot$/i,([n])=>act(x=>{mark(x.b).ban=[n,Infinity];},{mild:true})],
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
    if(/hand/.test(to)){for(const c of rest)owner.h.push(take(pile,c.id));return;}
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
  return t&&{copy:(x)=>targets(t,x).filter(u=>u.b!==x.b&&!blocked(u.b,x)).flatMap(u=>u.b.c.att.filter(a=>!a.fx&&!(a.sim?.ops||[]).some(o=>o.copy)).map(a=>({u,a}))),pre:true};
}
function dropStadium(){if(!S.stadium)return;log('Estádio descartado: '+show(S.stadium)+'.');S.stadium='';}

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
  if(m=s.match(/^flip a number of coins equal to the (?:number|amount) of (.+)$/i)){const f=amountOf(m[1]);return f&&{flip:f};}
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
const hasFlip=o=>!!(o.flip||[...(o.then||[]),...(o.seq||[])].some(hasFlip)),early_=o=>hasDmg(o)||hasFlip(o);
const hasDmg=o=>!!(o.dmg||o.copy||[...(o.then||[]),...(o.else||[]),...(o.seq||[])].some(hasDmg));
const needsPrev=o=>(o.uses||o.keep)&&!!(o.dmg||o.copy||o.flip)||o.when?.did&&hasDmg(o)||[...(o.then||[]),...(o.seq||[])].some(needsPrev)||o.times&&o.uses&&hasDmg(o);
// Quem depende do passo anterior ("para cada carta descartada") obriga o anterior a acontecer antes do dano.
function inOrder(list){
  const ops=list.map(o=>o.seq?{...o,seq:inOrder(o.seq)}:o.then&&!o.times?{...o,then:inOrder(o.then)}:o);
  for(let k=1;k<ops.length;k++)if(needsPrev(ops[k]))for(let j=k-1;j>=0;j--){if(ops[j].nop||ops[j].flags||ops[j].flip)continue;if(!ops[j].dmg)ops[j]={...ops[j],pre:true};break;}
  return ops;
}
const sentences=t=>t.split(/(?<=[.)"•]) (?=[A-Z•])/).filter(Boolean);
function readOps(list){
  const ops=[];
  for(let k=0;k<list.length;k++){
    let s=list[k].trim(),o=null,m;
    // "Compre 8 em vez disso": troca a operação anterior.
    if(m=s.match(/^If (.+?), (.+) instead\.$/i)){const f=conditionOf(m[1]),y=f&&clause(cap(m[2])),at=ops.findLastIndex(z=>!z.nop);if(!y||at<0)return null;ops[at]={when:f,then:[y],else:[ops[at]]};continue;}
    if(m=s.match(/^If (.+?), flip (\d+) coins instead, and (.+)\.$/i)){const f=conditionOf(m[1]),y=[clause('Flip '+m[2]+' coins'),clause(cap(m[3]))];if(!f||!y.every(Boolean))return null;ops.push({when:f,then:y,else:ops.splice(0)});continue;}
    if(m=s.match(/^You can't add more than (\d+) damage in this way\.$/i)){const at=ops.findLastIndex(z=>z.dmg),z=ops[at];if(!z)return null;ops[at]={...z,dmg:(d,x)=>Math.min(d+ +m[1],z.dmg(d,x))};continue;}
    if(/^Or, if /.test(s)&&ops.at(-1)?.when){const y=clause(s.slice(4).replace(/^if/,'If'));if(!y)return null;ops.push({...ops.pop(),else:[y]});continue;}
    if(/^If yes, |^If no, /.test(s)){const y=clause(cap(s.replace(/^If (?:yes|no), /,''))),yes=/^If yes/.test(s);if(!y)return null;ops.push({when:x=>!!x.yes===yes,then:[y]});continue;}
    o=clause(s);if(!o)return null;
    ops.push(o);
  }
  return ops.some(o=>!o.nop)?inOrder(ops):null;
}
const walk=function*(ops){for(const o of ops){yield o;yield* walk([...(o.then||[]),...(o.else||[]),...(o.seq||[])]);}};
function parseAttack(text,name=''){
  if(!String(text||'').trim())return null;
  const clean=norm(text,name).trim(),ops=clean?readOps(sentences(clean)):[];if(!ops)return null;
  // Quem volta para o baralho sai por último: o resto do texto ainda precisa dele em jogo.
  if(/Choose 1 of your opponent's Pokémon\. This attack does \d+ damage to that Pokémon/.test(clean))ops.unshift({dmg:()=>0});
  if(/^Shuffle this Pokémon and all cards attached to it into your deck\. If /.test(clean))ops.push(ops.shift());
  const all=[...walk(ops)],flags={};for(const o of ops.flatMap(o=>o.seq||[o]))if(o.flags)Object.assign(flags,Object.fromEntries(Object.entries(o.flags).filter(([,v])=>v)));
  return {ops,flags,coins:all.some(o=>o.flip)?1:0,self:sum(all,o=>o.self||0),lock:all.some(o=>o.lock),drop:sum(all,o=>o.drop||0),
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
    if(o.when){if(o.when.late)return go(rest,d,y);const z={...y},ok=o.when.did?(z.did??true):o.when(z);return go([...(ok?o.then:o.else||[]),...rest],d,z);}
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
      yield* exec(o.when(x)?o.then:o.else||[],x,queue);continue;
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
    x.n=1;x.did=true;
    yield* o.run(x);
    if(!o.quiet)begin(x);
  }
}
const usable=(ops,x)=>{const l=[...ops].filter(o=>!o.nop);const must=l.find(o=>o.cost);if(must&&must.can&&!must.can(x))return false;return !l.length||l.some(o=>o.when?.did&&!o.when.not?!!o.else&&usable(o.else,x):o.when?usable(o.then,x)||!!o.else&&usable(o.else,x):o.seq?usable(o.seq,x):o.may?usable(o.then,x):o.options?o.options.some(z=>usable(z,x)):!o.can||o.can(x));};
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
function parseAbility(text,name=''){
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
      if(w){const k=/to evolve/i.test(cond)?'evolve':/onto your Bench/i.test(cond)?'bench':/moves? from (?:your|the) Bench to (?:the Active Spot|become your Active Pokémon)/i.test(cond)?'arrive':/moves? from the Active Spot to (?:your|the) Bench/i.test(cond)?'retreat':'';if(!k)return null;moment=k;can.push(CAN[k]);const extra=cond.match(/to evolve (?:1 of )?your (.+)$/i);if(extra&&!/^Pokémon(?: during your turn)?$/i.test(extra[1]))return null;}
      else{const f=conditionOf(cond);if(!f)return null;can.push(f);}
    }
    if(/^During your turn/i.test(head))limit='VSTAR';
    const use=/^use this (?:Ability|Poké-Power)\.$/i.test(rest);
    const tail=list.slice(1).filter(s=>{const z=s.match(/^(?:If (.+?), you can't use this Ability|This power can't be used (?:if|while) (.+?)|You can't use this Ability (?:if|during) (.+?))\.$/i);if(!z)return true;const w=z[1]||z[2]||z[3],f=/^your first turn$/i.test(w)?x=>x.p.turn===1:conditionOf(w);if(f)can.push(x=>!f(x));return !f;});
    const ops=readOps([...(use?[]:[cap(rest)]),...tail]);if(!ops)return null;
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
  if(/^(?:Then, )?discard this card\.$/i.test(list.at(-1))){const l=list.length>2?longStatic(list.slice(0,-1)):staticOf(list[0]);if(l)return l.map(e=>({...e,spend:true}));}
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
  'Safeguard':[{type:'prevent',test:(u,x)=>u.b===x.b,by:(a,x)=>a.b.c.prize>1&&a.i!==x.i}],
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
  for(let j=0;j<6;j++)for(let k=0;k<5&&free()&&p.b[j]&&abil(p.b[j]).run&&canPower(1,j)&&(abil(p.b[j]).want?.(powerContext(1,j))??true);k++)usePower(1,j);
  const st=trainerSim[S.stadium];if(st?.run&&free()&&canStadium(1)&&st.want(stadiumContext(1)))useStadium(1);
}
// Habilidades usadas da mão ou da pilha de descarte: o Pokémon entra no banco.
function canOwnPower(i,c){
  const p=S.ps[i],a=c.k==='P'&&c.abil;if(!a||!a.fromHand&&!a.fromDiscard||c.ownTurn===p.turn||findSlot(p)<0)return false;
  return a.fromHand?p.h.includes(c)&&!!a.fromHand(contextOf(i,p.b[0],{c})):p.discard.includes(c);
}
function useOwnPower(i,c){
  const p=S.ps[i],a=c.abil;c.ownTurn=p.turn;log(names[i]+' usou '+show(c.ability)+' de '+show(c.n)+'.');
  if(a.fromDiscard)p.h.push(take(p.discard,c.id));
  const slot=findSlot(p);place(i,c,slot);p.b[slot].played=false;
  play(i,exec(a.fromDiscard||[],contextOf(i,p.b[slot],{src:'ability',used:true})),()=>settled(i));
}
// ---- Ferramentas, Energias especiais e Estádios ----
// "The Basic {W} Pokémon this card is attached to" vira "this Pokémon" mais a condição de quem pode usar.
function hostOf(text){
  let fits=null,bad=false;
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
  if(m=s.match(/^(.+?),? (?:and|then) discard this card\.$/i)){const l=staticOf(m[1]);return l&&l.map(e=>({...e,spend:true}));}
  if(m=s.match(/^When this Pokémon uses an attack, that attack costs 1 Energy less\.$/i))return [{type:'cost',test:(u,x)=>u.b===x.b,n:-1}];
  return staticOf(s);
}
function parseTool(text){
  const list=sentences(norm(text)).filter(s=>!/^(?:You may attach any number of .+|If .+ already (?:has|have) .+|Attach .+ to 1 of your .+|Pokémon Tool cards? .+)$/i.test(s));
  return list.length?parseHeld(list):null;
}
function parseEnergy(text,name){
  const own=name.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),list=sentences(norm(String(text).replace(new RegExp('(?<![\\w] )\\b'+own+'\\b(?! cards?)','g'),'this card')).replace(/\bthat this card is\b/g,'this card is').replace(/(?:^|(?<=\. ))(?:Attach this card to 1 of your Pokémon\. ?|While in play, )/gi,'')
    .replace(/(?<=\. |^)if/g,'If').replace(/it does 10 damage to that Pokémon/g,'put 1 damage counter on that Pokémon').replace(/If the Pokémon this card is attached to attacks, the attack does (\d+) more damage to the Active Pokémon/g,"Attacks used by the Pokémon this card is attached to do $1 more damage to your opponent's Active Pokémon").replace(/This card can be attached only to/gi,'This card can only be attached to')
    .replace(/([.] )([a-z])/g,(_,a,b)=>a+b.toUpperCase()).replace(/^[a-z]/,w=>w.toUpperCase())).filter(s=>!/^(?:If|When) the Pokémon this card is attached to (?:isn't|is no longer) an? .+, discard this card\.$/i.test(s)),out={auras:[],gives:null,fits:null,attach:null},held=[];
  const units=w=>{const e=w.match(/^(?:\{\w\})+$/)?[...w.matchAll(/\{(\w)\}/g)].map(m=>[LETTER[m[1]]]):null;return e;};
  let host=null;
  for(let k=0;k<list.length;k++){
    const s=list[k];let m;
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
    if(m=s.match(/^Ignore this effect (if|unless) (?:the Pokémon this card is attached to|the Attacking Pokémon) (isn't|is) (\w+)(?: or has (\w+) in its name)?\.$/i)){const t=LETTER[TYPE_CODE[m[3]]];if(!t)return null;const word=m[4];host=(c,b)=>c.t===t||!!word&&evoName(c).includes(word);continue;}
    if(/^Discard this card at the end of the turn it was attached\.$/i.test(s)){held.push('If this card is attached to 1 of your Pokémon, discard it at the end of your turn.');continue;}
    if(m=s.match(/^When you attach this card from your hand to (.+?), (.+)$/i)){
      const f=/^(?:a |1 of your )?Pokémon$|^this Pokémon$/i.test(m[1])?null:/^1 of your Benched Pokémon$/i.test(m[1])?(c,b)=>unitOf(b).j>0:/^your Active Pokémon$/i.test(m[1])?(c,b)=>unitOf(b).j===0:filterOf(m[1].replace(/^1 of your /i,''));if(f===undefined||!f&&!/Pokémon$/i.test(m[1]))return null;
      const ops=readOps([cap(m[2].replace(/^you may /i,'')).replace(/\bthat Pokémon\b/gi,'that Pokémon'),...list.slice(k+1)]);if(!ops)return null;out.attach=f?[{when:x=>f(x.b.c,x.b),then:ops}]:ops;break;
    }
    if(m=s.match(/^This card can only be attached to (?:a |an )?(.+)\.$/i)){const f=filterOf(m[1]);if(!f)return null;out.only=f;continue;}
    if(/^If this card is discarded by an effect of an attack used by .+? this card is attached to, (?:put this card into your hand|attach this card from your discard pile to that Pokémon) after .+$/i.test(s)){out.back=/hand/i.test(s)?'hand':'stay';continue;}
    if(/^This effect of your .+ can't be applied more than once per game\.$/i.test(s)){held.push('@once');continue;}
    if(/^If this card is attached to anything other than .+, discard this card\.$/i.test(s))continue;
    if(/^This card provides? .* while in play.*$/i.test(s))return null;
    held.push(s.replace(/\b(?:the Pokémon|a Pokémon) this card is attached to\b/gi,m=>m));
  }
  const single=held.includes('@once');if(single)held.splice(held.indexOf('@once'),1);
  if(held.length){const h=parseHeld(held);if(!h)return null;out.auras=single?h.auras.map(e=>({...e,game:name})):h.auras;out.fits=h.fits||host;}
  return out.gives||out.auras.length||out.attach?out:null;
}
const energyMemo=new Map();
function energyRule(c){if(!energyMemo.has(c.n))energyMemo.set(c.n,parseEnergy(c.text||'',evoName(c)));return energyMemo.get(c.n)||{};}
const yours=s=>s.replace(/\b(that player|they|a player)\b/gi,'you').replace(/\btheir\b/gi,'your').replace(/\b(shuffle|draw|put|reveal|discard)s\b/g,'$1').replace(/\bsearches\b/g,'search');
function parseStadium(text){
  if(/^Once during each player's turn/i.test(text))text=text.replace(/(?<=turn, )(?:that player|they)|(?<=, )(?:that player|they)(?= may)/i,'that player').replace(/^(Once during each player's turn, )(.*)$/is,(_,a,b)=>a+yours(b).replace(/\byou may/,'that player may'));
  const list=sentences(norm(text).replace(/^This Stadium stays in play .+?\. ?/i,''));if(!list.length)return null;
  const m=list[0].match(/^Once during each player's turn, (?:(?:if|when) (.+?), )?(?:that player|they) may (.+)$/i);
  if(m){
    const rest=[m[2],...list.slice(1)].map(yours),cond=m[1]&&conditionOf(yours(m[1]));if(m[1]&&!cond)return null;
    const must=rest.length&&rest[0].match(/^(.+?) in order to (.+)$/i),ops=readOps(rest.map(cap));if(!ops)return null;
    return {stadium:true,auras:[],run:x=>exec(ops,x),can:x=>(!cond||cond(x))&&usable(ops,x),want:x=>valueOf(ops,x)>4};
  }
  const auras=[];
  for(const s of list){const t=s.replace(/^(.*?) «both» (recovers? from all Special Conditions and )/i,'$1 «both» $2');
    const l=staticOf(t);if(!l)return null;auras.push(...l);}
  return {stadium:true,auras};
}
const stadiumContext=i=>contextOf(i,S.ps[i].b[0],{src:'trainer',loose:true,used:false,c:{n:S.stadium},use(){this.used=true;S.ps[i].stadiumUse=S.ps[i].turn;log(names[i]+' usou o Estádio '+show(S.stadium)+'.');}});
const canStadium=i=>{const s=trainerSim[S.stadium];return !!s?.run&&!!s.stadium&&S.ps[i].stadiumUse!==S.ps[i].turn&&s.can(stadiumContext(i));};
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
function parseTrainer(text,kind,hp){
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
function playTrainer(i,c){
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
    if(b.burn){b.dmg+=20;const up=flip({i:S.ps.indexOf(p)});log(show(b.c.n)+' está Queimado: 20 de dano. Moeda: '+(up?'cara, curou':'coroa')+'.');if(up)b.burn=false;}
    if(b.cond==='Adormecido'){const i2=S.ps.indexOf(p),up=flip({i:i2})&&(!any('deep',b)||flip({i:i2}));log(show(b.c.n)+' está Adormecido. Moeda: '+(up?'cara, acordou':'coroa')+'.');if(up)b.cond='';}
    if(b.cond==='Paralisado'&&p===S.ps[i]){b.cond='';log(show(b.c.n)+' não está mais Paralisado.');}
    const doom=b.mark?.doom;if(doom?.[1]===S.round){b.dmg+=Math.min(doom[0],hpOf(b));log(show(b.c.n)+' sofreu o efeito marcado no turno anterior.');}
  }
  for(const {e,x} of auras('onCheckup'))if(!e.mine||x.i===i)yield* exec(e.ops,contextOf(x.i,x.b,{src:'ability',card:x.card,last:x.b?[unitOf(x.b)]:null}));
  const gone=S.ps.flatMap(p=>unitsOf(p,b=>b.mark?.vanish===S.round));
  for(const u of gone)leave(contextOf(1-u.i,S.ps[1-u.i].b[0]),u,'discard');
  if(gone.length)yield* fillActive(contextOf(i,S.ps[i].b[0]));
}
const benchSize=p=>Math.min(5,...auras('bench').filter(({e,x})=>e.side==='both'||S.ps[x.i]!==p).map(({e})=>e.n));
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
function payRetreat(p,b,n){while(n>0&&b.en.length){const e=b.en.find(e=>energyUnits(e,b).length===1)||b.en[0];n-=energyUnits(e,b).length;p.discard.push(take(b.en,e.id));}}
const trainerSim={};
// Ferramentas das cartas originais, pelo texto impresso.
Object.assign(toolFx,{
  'Rescue Board':parseTool("The Retreat Cost of the Pokémon this card is attached to is {C} less. If that Pokémon's remaining HP is 30 or less, it has no Retreat Cost."),
  'Punk Helmet':parseTool("If the {D} Pokémon this card is attached to is in the Active Spot and is damaged by an attack from your opponent's Pokémon (even if this Pokémon is Knocked Out), place 4 damage counters on the Attacking Pokémon.")
});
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
    const sim=trainerSim[c.n]=parseTrainer(c.text||'',c.kind,c.h);
    if(sim?.fossil)sim.unit={k:'P',h:sim.fossil,t:'Incolor',stage:0,prev:'',prize:sim.prize,att:c.att,ability:cleanCardText(c.ability),abilityText:String(c.abilityText||''),abil:parseAbility(c.abilityText,own),weak:'',ret:0,fossil:true};
    if(c.kind==='Ferramenta')toolFx[c.n]=sim;
    for(const [list,on] of [[supporters,c.kind==='Apoiador'],[toolsInGame,c.kind==='Ferramenta'],[stadiums,c.kind==='Estádio']])
      if(on&&!list.includes(c.n))list.push(c.n);
  }else if(c.k==='E'){
    db[c.n]={n:c.n,k:'E',t:type(c.t)||'Incolor',special:true,text:String(c.text||''),base:own};
  }else{
    p(c.n,Math.max(10,Number(c.h)||10),type(c.t)||'Incolor',[0,1,2].includes(c.stage)?c.stage:0,cleanCardText(c.prev),[1,2,3].includes(c.prize)?c.prize:1,
      (c.att||[]).map(attackOf),
      cleanCardText(c.ability),type(c.weak),Math.max(0,Number(c.ret)||0));
    Object.assign(db[c.n],{base:cleanCardText(c.base)||c.n,basic:cleanCardText(c.basic),abilityText:String(c.abilityText||''),abil:parseAbility(c.abilityText,cleanCardText(c.base)||c.n),...(type(c.resist)&&{resist:c.resist}),...(c.tera&&{tera:true})});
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
  if(c.k==='E'){energyRule(c);return c.text&&!energyMemo.get(c.n)?[pt(c.text)]:[];}
  return [...still(c.abil),...idle(c.att)];
}
const searchKey=name=>normalizeCardName(name).replace(/-/g,' ');
let library;
function allCards(){
  if(!library){
    const block=document.getElementById('card-data');
    library=JSON.parse(block.textContent).map(c=>({...c,key:searchKey(c.name),ptKey:searchKey(c.pt||oldName(c.name)),seen:searchKey(oldName(c.name))}));
    block.remove();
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
  if(known&&catalogCard(known).k!=='P'&&!mixed){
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
    if(record.stage===2||record.stage&&!card.stage){
      const prevKey=searchKey(record.prev);
      record.basic=cards.filter(c=>c.key===prevKey&&c.evolveFrom).sort(byRank)[0]?.evolveFrom||'';
      if(record.basic)record.stage=2;
    }
  }
  if(cardAliases.has(normalizeCardName(record.n)))record.n+=' ('+card.id+')';
  return registerCard(record);
}
function pokemonRecord(card){
  const n=card.name;
  const stage={Basic:0,Stage1:1,Stage2:2,VMAX:1,VSTAR:1,BREAK:1,MEGA:1,'LEVEL-UP':1}[card.stage]??(card.stage?0:card.evolveFrom||/^M .+EX$/.test(n)?1:0);
  const stripped=n.replace(/ (VMAX|VSTAR)$/,' V').replace(/ (BREAK|LV\.X)$/,'').replace(/^M (.+EX)$/,'$1');
  const prev=stage?card.evolveFrom||(stripped!==n?stripped:''):'';
  const prize=/( VMAX| V-UNION)$|^Mega .* ex$| & .*GX$/.test(n)?3:/[ -](ex|EX|GX|V|VSTAR)$/.test(n)?2:1;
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
  if(twin)Object.assign(result,{att:twin[1].att.map(a=>({...a})),ability:twin[1].ability,abilityText:'',tera:twin[1].tera});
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
    ...(total<60?['Faltam '+(60-total)+' cartas.']:total>60?['Há '+(total-60)+' cartas a mais.']:[])];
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
  // shortcut: a carta vai ao descarte e só o nome do Estádio fica em jogo; mudar se um efeito precisar da carta na mesa.
  if(place_){p.stadiumTurn=p.turn;S.stadium=n;}
  spend(p,c);log(names[i]+' usou '+show(n)+'.');
  if(!trainerSim[n])log('Efeito não simulado de '+show(n)+': '+pt(trainerText[n]));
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
    const field=line.match(/^([^:\d][^:]*?)\s*:\s*(.*)$/);
    if(!field){
      if(block)block.cards.push([i+1,line]);
      else errors.push('Linha '+(i+1)+': comece com “Tipo: Baralho”, “Tipo: Personagem” ou “Tipo: Dificuldade”.');
      return;
    }
    const key=normalizeCardName(field[1]).replace(/^deck$/,'baralho'),value=field[2].trim();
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
      if(/^s/i.test(b.fields.get('jogador')||''))draft.player=name;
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
  if(!campaign.characters.has(campaign.player))campaign.player=[...campaign.characters.keys()][0]||'';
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
  root.querySelectorAll('[data-tab]').forEach(x=>x.addEventListener('click',()=>openEditor(x.dataset.tab)));
  $('entry')?.addEventListener('change',event=>openEditor(tab,event.target.value));
  say(message);
  const run=(name,action)=>root.querySelector('[data-act="'+name+'"]')?.addEventListener('click',action);
  run('entryDelete',()=>{const problem=removeEntry(tab,chosen);if(problem)say(problem);else openEditor(tab,undefined,'Excluído.');});
  run('entrySave',()=>{
    const name=$('entry-name').value.trim();
    const text=tab==='decks'?'Tipo: Baralho\nNome: '+name+'\n'+$('deck-block').value
      :tab==='levels'?levelBlock(name,traits.map((_,i)=>$('trait-'+i).value))
      :characterBlock(name,{deck:$('character-deck').value,level:$('character-level').value},$('character-player').checked);
    const errors=saveEntry(tab,chosen,name,text);
    if(kept&&!errors.length&&!campaign.characters.get(campaign.player).deck){campaign.characters.set(campaign.player,{...campaign.characters.get(campaign.player),deck:name});storeCampaign();}
    if(errors.length)say(errors.join('\n'));else openEditor(tab,name,storageMessage);
  });
  const copy=async box=>{
    try{await navigator.clipboard.writeText(box.value);say('Texto copiado.');}
    catch{box.focus();box.select();say('Texto selecionado. Pressione Ctrl+C para copiar.');}
  };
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
    +'<label class="check"><input type="checkbox" id="character-player"'+(chosen&&chosen===campaign.player?' checked disabled':'')+'> Eu jogo com este personagem</label>'+formActions(chosen)+'</div>';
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
  if(!campaign.player)return '<div class="welcome">'+cardBacks+'<h2>Campanha</h2><p class="muted">Importe o arquivo da sua campanha ou crie os personagens e baralhos aqui.</p><div class="actions">'+btn('Importar campanha','shareOpen','',false,'gold')+btn('Criar campanha','deckEditor')+go('Voltar','solo')+'</div>'+foot+'</div>';
  const others=[...campaign.characters.keys()].filter(x=>x!==campaign.player);
  const pick=(name,i,set,label,options)=>'<div><label for="menu-'+set+'-'+i+'">'+label+'</label><select id="menu-'+set+'-'+i+'" data-set="'+set+'" data-name="'+escapeCardText(name)+'">'+options+'</select></div>';
  const duelist=(name,i)=>{
    const x=campaign.characters.get(name),trouble=deckTrouble(name);
    return '<li class="duelist'+(i?'':' you')+'">'+fanHTML(name)+'<strong>'+escapeCardText(name)+'</strong>'+pick(name,i,'deck','Baralho','<option value="">Sem baralho</option>'+optionList(campaign.decks.keys(),x.deck))
      +(i?pick(name,i,'level','Dificuldade',optionList(campaign.levels.keys(),x.level)):'')+(trouble?'<p class="deck-trouble">'+escapeCardText(trouble)+'</p>':'')
      +(i?btn('Jogar','opponent','data-j="'+(i-1)+'" aria-label="Jogar contra '+escapeCardText(name)+'"',!!trouble||!!deckTrouble(campaign.player),'gold'):'')+'</li>';
  };
  return pageHead('Campanha','solo',btn('Importar campanha','shareOpen')+btn('Editar campanha','deckEditor'))
    +'<div class="lobby"><section><h3>Você</h3><ul class="roster">'+duelist(campaign.player,0)+'</ul></section><section><h3>Escolha o adversário</h3><ul class="roster">'+others.map((name,i)=>duelist(name,i+1)).join('')+'</ul></section></div>'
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
let page='home',foeLevel='',after='',guest=false,deckBack='home',peek='';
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
  if(session)session.dirty=false;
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
const pageHead=(title,back,extra='')=>'<div class="head"><h2>'+title+'</h2><div class="actions">'+extra+soundHTML()+go('Voltar',back)+'</div></div>';
const door=(to,title,text,deck)=>'<button type="button" class="door" data-act="go" data-to="'+to+'">'+fanOf(ready().get(deck))+'<strong>'+title+'</strong><span class="muted">'+text+'</span></button>';
// Baralho aberto: todas as cartas com a quantidade; tocar numa carta abre a ficha dela.
const peekButton=key=>btn(peek===key?'Fechar':'Ver baralho','peekDeck','data-name="'+escapeCardText(key)+'" aria-expanded="'+(peek===key)+'"');
const peekHTML=(key,list)=>peek!==key?'':'<ul class="deck-cards">'+Object.entries(list).map(([n,q])=>{const c=catalogCard(n),name=escapeCardText(cardName(c));return '<li><button type="button" data-catalog="'+escapeCardText(n)+'" aria-label="Ver '+name+', '+q+' no baralho" title="'+name+'">'+cardArt(c)+'<b>'+q+'</b></button></li>';}).join('')+'</ul>';
const pages={
  home:()=>'<div class="top-bar">'+soundHTML()+'<button type="button" class="me-chip" data-act="go" data-to="account">'+avatarHTML()+'<span>'+(session?escapeCardText(own.player):'Entrar ou criar conta')+'</span></button></div><div class="home"><h2>Pokémon TCG</h2><div class="doors">'+door('solo','Singleplayer','Contra NPCs ou na sua campanha',npcs[0][1])+door('multi','Multiplayer','Contra um amigo',npcs[3][1])+'</div></div>',
  solo:()=>{
    const off=!!listTrouble(deckOf(0).list);
    return pageHead('Singleplayer','home',go('Campanha','campaign','gold')+go('Meus baralhos','decks'))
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
  if((to==='solo'||to==='multi')&&server.url&&!session&&!guest){after=to;to='account';}
  else after='';
  if(to==='account'&&!session)authMode='signIn';
  if(to==='decks')deckBack=page;
  page=to;notice='';peek='';render();scrollTo(0,0);
}
// Cliques das telas do início. Devolve verdadeiro quando o clique era daqui.
function menuAct(act,el){
  if(S.phase!=='menu')return false;
  const {to,name,j}=el.dataset;
  if(act==='go')openPage(to);
  else if(act==='guest'){guest=true;openPage(after);}
  else if(act==='peekDeck'){peek=peek===name?'':name;render();}
  else if(act==='npc'){
    const [foe,deck]=npcs[j<0?Math.floor(Math.random()*npcs.length):j],mine=deckOf(0),level=foeLevel||Object.keys(npcLevels)[Math.floor(Math.random()*4)];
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
function startMatch(next){cfg=next;init();}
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
const readable=x=>x.who===undefined||x.who===me||S.phase==='end';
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
function callTurn(){
  if(S.phase!=='play')table.querySelector('.fx-turn')?.remove();
  // Com a aba escondida ninguém veria: espera a pessoa voltar.
  if(document.hidden||S.phase!=='play'||S.t!==me||covered()||calm()||called===S&&calledRound===S.round)return;
  called=S;calledRound=S.round;
  table.querySelector('.fx-turn')?.remove();
  const el=document.createElement('div'),wait=settle(0);
  el.className='fx-turn'+(animated?'':' still');el.innerHTML='<b>Sua vez</b>';el.setAttribute('aria-hidden','true');
  el.style.setProperty('--wait',wait+'ms');
  table.append(el);setTimeout(()=>el.remove(),wait+2300);sfx('turn',wait);
}
document.addEventListener('visibilitychange',callTurn);
// Habilidade de momento pronta para usar: pergunta na hora, em vez de só mostrar o botão.
const declined=new WeakMap();
function momentHTML(){
  if(pending||locked||S.phase!=='play'||S.t!==me||covered())return '';
  const p=mine(),j=p.b.findIndex((b,k)=>b&&spellOf(b)?.moment&&declined.get(b)!==p.turn&&canPower(me,k));
  if(j<0)return '';
  const c=p.b[j].c,tag='data-j="'+j+'"';
  return '<div class="choice"><strong>'+escapeCardText(show(c.ability))+' · '+escapeCardText(show(c.n))+'</strong><p>'+escapeCardText(pt(c.abilityText)||abilityText[c.ability]||'')+'</p><div class="actions">'+btn('Usar agora','power',tag,false,'gold')+btn('Agora não','skipPower',tag)+'</div></div>';
}
// Botão direito (ou toque longo) numa carta da mão: só abre para ler, sem selecionar.
root.addEventListener('contextmenu',event=>{
  const el=event.target.closest('[data-act=hand]');
  if(!el)return;
  event.preventDefault();
  zoomCard(mine().h.find(c=>c.id===Number(el.dataset.id)),[]);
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
const gameVersion='e47c811c';
const sessionKey='pokemon-tcg-conta-v1',roomKey='pokemon-tcg-sala-v1';
const stored=key=>{try{return JSON.parse(localStorage.getItem(key));}catch{return null;}};
const keep=(key,value)=>{try{value?localStorage.setItem(key,JSON.stringify(value)):localStorage.removeItem(key);}catch{}};
// session: {token,refresh,until,id,dirty}; spot: {codigo,played}, a sala em que a pessoa está.
let session=stored(sessionKey),spot=stored(roomKey),room=null,notice='',busy=false;
// authMode: signIn, signUp, forgot ou code. proof: código de recuperação já aceito, esperando a senha nova.
let authMode='signIn',mail='',codeFor='',proof=null;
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
function openSession(data){
  session={token:data.access_token,refresh:data.refresh_token,until:Date.now()+data.expires_in*1000,id:data.user.id,dirty:session?.dirty,foto:session?.foto};
  keep(sessionKey,session);
}
let renewing=null;
async function request(path,method='GET',body,extra){
  if(session.until<Date.now()+60000){
    renewing||=raw('/auth/v1/token?grant_type=refresh_token','POST',{refresh_token:session.refresh}).then(openSession).finally(()=>{renewing=null;});
    try{await renewing;}catch(error){if(error.status>=400&&error.status<500&&error.status!==429){session=null;keep(sessionKey,null);}throw error;}
  }
  return raw(path,method,body,session.token,extra);
}
const call=(name,args)=>request('/rest/v1/rpc/'+name,'POST',args);
const idle=()=>S.phase==='menu'&&!root.querySelector('.deck-editor');
// ---- Baralhos na conta ----
function nameHero(name){const hero=ownHero();own.characters=new Map([[name,hero]]);own.player=name;}
let saving=0;
function cloudSave(text){
  if(!session)return;
  session.dirty=true;keep(sessionKey,session);
  clearTimeout(saving);saving=setTimeout(()=>pushDecks(text).catch(()=>{}),800);
}
async function pushDecks(text){
  await request('/rest/v1/perfis?id=eq.'+session.id,'PATCH',{baralhos:text},{Prefer:'return=minimal'});
  session.dirty=false;keep(sessionKey,session);
}
async function pullDecks(){
  const [profile]=await request('/rest/v1/perfis?select=apelido,baralhos,foto');
  if(!profile)return;
  session.foto=profile.foto;keep(sessionKey,session);
  closeShelf();
  // dirty: este aparelho tem mudança que ainda não chegou na conta, então vale a daqui.
  if(!session.dirty){
    const cloud=profile.baralhos?parseCampaign(profile.baralhos,cleanCampaign(),false):null,fine=cloud&&!cloud.errors.length&&cloud.draft.player;
    if(cloud&&!fine)try{localStorage.setItem(ownKey()+'-copia',profile.baralhos);}catch{}
    own=fine?cloud.draft:emptyShelf();
  }
  nameHero(profile.apelido);
  openShelf();try{localStorage.setItem(ownKey(),exportCampaign());}catch{}const text=exportCampaign();closeShelf();
  if(session.dirty)await pushDecks(text);
}
async function signOut(){
  clearTimeout(saving);
  // Sem salvar na conta, sair apagaria os baralhos deste aparelho.
  if(session.dirty){openShelf();const text=exportCampaign();closeShelf();await pushDecks(text);}
  raw('/auth/v1/logout?scope=local','POST',null,session.token).catch(()=>{});
  const shelf=ownKey();session=room=spot=null;[sessionKey,roomKey,shelf].forEach(key=>keep(key,null));
  seats[0]={name:'',deck:''};loadOwn();
}
// ---- Telas ----
const noticeHTML=()=>'<p class="deck-feedback" role="status">'+escapeCardText(notice)+'</p>';
const field=(id,label,attrs)=>'<div><label for="'+id+'">'+label+'</label><input id="'+id+'" name="'+id+'" required '+attrs+'></div>';
const avatarHTML=()=>session?.foto?'<img class="avatar" src="'+escapeCardText(session.foto)+'" alt="">':'<span class="avatar" aria-hidden="true"></span>';
const modeButton=(label,to)=>'<button type="button" class="link" data-act="accountMode" data-to="'+to+'">'+label+'</button>';
function accountHTML(){
  if(!server.url)return '<p class="muted center-text">O servidor online ainda não está ligado.</p>';
  if(session)return '<div class="account duelist"><label class="photo">'+avatarHTML()+'<span>Trocar foto</span><input type="file" id="foto" accept="image/*"'+(busy?' disabled':'')+'></label><strong>'+escapeCardText(own.player)+'</strong>'
    +noticeHTML()+go('Meus baralhos','decks','gold')+btn('Sair da conta','signOut','',busy)+'</div>';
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
  return '<div class="room-code"><span class="muted">Código da sala</span><strong>'+escapeCardText(room.codigo)+'</strong>'+btn('Copiar código','roomCopy')+'</div>'
    +'<ul class="roster pair-seats"><li class="duelist you">'+fanOf(list)+'<strong>'+escapeCardText(own.player)+'</strong><div><label for="seat-deck-0">Baralho</label><select id="seat-deck-0" data-seat="0" data-field="deck"'+(mineReady?' disabled':'')+'>'+deckChoices(key)+'</select></div>'
    +(trouble?'<p class="deck-trouble">'+escapeCardText(trouble)+'</p>':'')+btn(mineReady?'Pronto! Clique para mudar':'Pronto','roomReady','',busy||!!trouble||!foe,mineReady?'':'gold')+'</li>'
    +'<li class="duelist'+(foeReady?' on':'')+'">'+cardBacks+'<strong>'+escapeCardText(foe||'Esperando…')+'</strong><p class="muted">'+(!foe?'Mande o código para o seu amigo.':foeReady?'Pronto!':'Escolhendo o baralho')+'</p></li></ul>'
    +noticeHTML()+'<div class="actions center">'+btn(host?'Fechar a sala':'Sair da sala','roomLeave')+'</div>';
}
pages.account=()=>pageHead(session?'Conta':'','home')+accountHTML();
pages.online=()=>pageHead('Online','multi',session?go('Meus baralhos','decks'):'')+(!session?accountHTML():spot?roomHTML()
  :'<div class="online-doors"><div class="duelist"><strong>Criar sala</strong><p class="muted">Você recebe um código para mandar para o amigo.</p>'+btn('Criar sala','roomNew','',busy,'gold')+'</div>'
  +'<form class="duelist" data-form="roomJoin"><strong>Entrar em uma sala</strong>'+field('codigo','Código','maxlength="5" minlength="5" autocomplete="off" autocapitalize="characters" spellcheck="false"')+'<button class="gold"'+(busy?' disabled':'')+'>Entrar</button></form></div>'+noticeHTML());
// Um pedido por vez, com o erro escrito na própria tela.
async function attempt(action){
  if(busy)return;
  busy=true;notice='';root.querySelectorAll('form .gold,[data-act=roomNew],[data-act=roomReady]').forEach(x=>{x.disabled=true;});
  try{await action();}catch(error){notice=error.message;}
  busy=false;if(idle())render();
}
async function enterAccount(data){
  openSession(data);proof=null;authMode='signIn';seats[0]={name:'',deck:''};await pullDecks();
  if(page==='account'){page=after||'home';after='';scrollTo(0,0);}
}
const sendCode=type=>type==='signup'?raw('/auth/v1/resend','POST',{type,email:mail}):raw('/auth/v1/recover','POST',{email:mail});
function askCode(type){authMode='code';codeFor=type;proof=null;}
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
    catch(error){if(error.code!=='email_not_confirmed')throw error;await sendCode('signup');askCode('signup');return;}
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
  roomJoin:async({codigo})=>enterRoom(await call('entrar_sala',{p_codigo:codigo,p_versao:gameVersion}))
};
root.addEventListener('submit',event=>{
  const name=event.target.dataset.form;if(!name)return;
  event.preventDefault();const values=Object.fromEntries(new FormData(event.target));
  // O texto digitado continua na tela se der erro.
  attempt(()=>forms[name](values)).then(()=>{const form=root.querySelector('[data-form="'+name+'"]');if(form)for(const [key,value] of Object.entries(values))if(form.elements[key])form.elements[key].value=value;});
});
const roomActs={
  signOut:()=>attempt(signOut),
  accountMode:el=>{mail=root.querySelector('#email')?.value||mail;authMode=el.dataset.to;proof=null;notice='';render();},
  codeAgain:()=>attempt(async()=>{await sendCode(codeFor);notice='Mandamos outro código.';}),
  roomNew:()=>attempt(async()=>enterRoom(await call('criar_sala',{p_versao:gameVersion}))),
  roomCopy:el=>{(navigator.clipboard?navigator.clipboard.writeText(room.codigo):Promise.reject()).then(()=>{el.textContent='Copiado!';},()=>{el.textContent=room.codigo;});},
  roomReady:()=>attempt(async()=>{
    const ready=!!(room.dono===session.id?room.dono_baralho:room.convidado_baralho),{name,list}=deckOf(0);
    await call('marcar_pronto',{p_codigo:room.codigo,p_baralho:ready?null:{nome:name,texto:deckCards(list)}});await pollRoom();
  }),
  roomLeave:()=>attempt(async()=>{const code=spot.codigo;spot=room=null;keep(roomKey,null);await call('sair_sala',{p_codigo:code});})
};
// ---- Sala ----
async function enterRoom(codigo){spot={codigo,played:0};keep(roomKey,spot);room=null;await pollRoom();}
async function pollRoom(){
  const code=spot.codigo,[next]=await request('/rest/v1/salas?select=*&codigo=eq.'+encodeURIComponent(code));
  if(spot?.codigo!==code)return;
  if(!next){spot=room=null;keep(roomKey,null);notice='A sala foi fechada.';return;}
  room=next;
  // Partida já encerrada quando a pessoa chegou na sala não volta a abrir.
  if(room.jogo&&room.partida>spot.played&&(S.phase==='menu'||lounge()))startOnline();
}
let polling=false;
setInterval(async()=>{
  if(polling||busy||!session||!spot||page!=='online'||!(idle()||lounge()))return;
  polling=true;const before=JSON.stringify(room);
  try{await pollRoom();}catch(error){if(!room||!session)notice=error.message;}
  polling=false;if((idle()||lounge())&&page==='online'&&!busy&&(before!==JSON.stringify(room)||!room))render();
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
  const foe=names[1-cfg.seat],gone=!room||!room.convidado||!room.dono,ready=room&&(cfg.seat?room.dono_baralho:room.convidado_baralho);
  return '<p class="deck-feedback" role="status">'+escapeCardText(gone?foe+' saiu da sala.':notice||(rematching?'Esperando '+foe+' aceitar…':ready?foe+' quer jogar de novo!':''))+'</p>'+btn(rematching?'Esperando…':'Jogar de novo','again','',rematching||gone,'gold');
}
function startOnline(){
  rematching=false;
  const seat=room.dono===session.id?0:1,names=[room.dono_nome,room.convidado_nome||'Amigo'],wrong=[];
  if(names[0]===names[1])names[1]+=' 2';
  const lists=room.jogo.map(x=>readCards(String(x.texto).split('\n').map((line,i)=>[i+1,line]),wrong));
  if(wrong.length||lists.some(list=>deckErrors(list).length)){spot.played=room.partida;keep(roomKey,spot);notice='Um dos baralhos não é válido. Escolham de novo.';return;}
  link={codigo:room.codigo,partida:room.partida,next:0,inbox:new Map(),outbox:[],sending:false,trouble:'',armed:false,replay:true};
  startMatch({names,decks:room.jogo.map(x=>String(x.nome).slice(0,80)),lists,level:'Sala '+room.codigo,online:true,seat,seed:room.semente});
  listen(link);
}
const linkTrouble=text=>{link.trouble=text;const el=document.getElementById('link-status');if(el)el.textContent=text;};
async function listen(l){
  while(link===l&&S.phase!=='end'){
    try{
      const got=await request('/rest/v1/jogadas?select=n,lado,acao&order=n&limit=500&sala=eq.'+l.codigo+'&partida=eq.'+l.partida+'&or=(n.gte.'+l.next+',n.lt.0)');
      if(link!==l)return;
      for(const x of got)if(x.n<0||x.n>=l.next)l.inbox.set(x.n,x);
      if(l.replay&&!l.inbox.size){l.replay=false;presentMatch();callTurn();}
      if(!l.outbox.length)linkTrouble('');
    }catch(error){if(link!==l)return;linkTrouble(error.message);if(!session)return;}
    pump();
    // shortcut: pergunta de tempo em tempo; trocar por Realtime se as jogadas precisarem chegar em menos de 1 segundo.
    for(let k=0;k<(actor()===me?30:8)&&link===l;k++){await wait(l.replay?20:130);pump();}
  }
}
function pump(){
  const l=link;if(!l||S.phase==='menu')return;
  for(const lado of [0,1])if(l.inbox.has(-1-lado)&&S.phase!=='end'){win(1-lado,names[lado]+' desistiu');render();}
  while(!locked&&S.phase!=='end'&&l.inbox.has(l.next)){
    const {lado,acao}=l.inbox.get(l.next);l.inbox.delete(l.next++);
    if(acao.d!==dice||actor()!==lado){win('draw','As duas telas ficaram diferentes e a partida parou');render();break;}
    me=lado;sel=acao.sel;target=acao.target;
    try{choiceHTML();doAct(acao);}finally{me=cfg.seat;sel=null;target=0;}
  }
  if(S.phase==='end'&&spot&&spot.played!==l.partida){spot.played=l.partida;keep(roomKey,spot);}
}
function sendMove(n,acao){link.outbox.push({sala:link.codigo,partida:link.partida,n,lado:cfg.seat,acao});flushOutbox(link);}
async function flushOutbox(l){
  if(l.sending)return;l.sending=true;
  while(l.outbox.length){
    try{await request('/rest/v1/jogadas','POST',l.outbox[0],{Prefer:'return=minimal'});l.outbox.shift();}
    catch(error){
      // Já estava gravada: a resposta da tentativa anterior é que se perdeu.
      if(error.status===409){l.outbox.shift();continue;}
      if(link===l)linkTrouble(error.status===401||error.status===403?'A sala foi fechada.':error.message+' Tentando de novo…');
      if(!session||link!==l&&S.phase!=='end'||error.status===403)break;
      await wait(1500);
    }
  }
  l.sending=false;
}
// Só mexem na tela de quem clicou; o resto é jogada e vai para o outro aparelho.
const viewOnly=['hand','skipPower','takeSeat','menu','reset','animations','copyResult','saveResult'];
function input(a){
  if(a.act==='again')return void again();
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
function makeDeck(i){return shuffle(Object.entries(deckList(i)).flatMap(([n,q])=>Array.from({length:q},()=>mk(n))))}
function player(i){let d=makeDeck(i),h=d.splice(0,7),m=0;while(!h.some(c=>c.k==='P'&&!c.stage)){d=shuffle(d.concat(h));h=d.splice(0,7);m++}return {d,h,pr:d.splice(0,6),discard:[],b:Array(6).fill(null),turn:0,attached:false,support:false,retreated:false,items:false,m,ko:0,damage:0}}
const log=m=>{S.logs.unshift(m)};
function init(phase='coin'){if(phase==='menu'){S={phase,ps:[]};render();return}uid=0;sel=null;pending=null;target=0;locked=false;fx=null;[names[0],names[1]]=cfg.names;me=cfg.seat||0;dice=cfg.seed||0;S={level:cfg.values,seat:0,ps:[player(0),player(1)],phase,first:0,t:0,round:0,logs:[],winner:null,reason:'',turbo:0,turns:[],mark:0,stadium:''};render()}
const mine=()=>S.ps[me], opp=()=>S.ps[1-me];
const take=(arr,id)=>{let i=arr.findIndex(c=>c.id===id);return i<0?null:arr.splice(i,1)[0]};
function draw(i,n=1,mandatory=false){const p=S.ps[i];if(mandatory&&!p.d.length){win(1-i,names[i]+' não pôde fazer a compra obrigatória');return 0}const cards=p.d.splice(0,mandatory?1:n);p.h.push(...cards);log(names[i]+' comprou '+cards.length+(mandatory?' carta obrigatória.':' carta(s) por efeito.'));return cards.length}
function win(i,r){S.winner=i;S.reason=r;S.phase='end';locked=false;pending=null;log(`${i==='draw'?'Empate':names[i]+' venceu!'} ${r}.`)}
function place(i,c,slot){const p=S.ps[i],unit=trainerSim[c.n]?.unit,b=p.b[slot]={c:c.k==='T'&&unit?{...c,...unit}:c,stack:[c],en:[],dmg:0,born:p.turn,evo:-1,block:0,tool:null};take(p.h,c.id);log(`${names[i]} colocou ${show(c.n)} em jogo.`);if(slot)react(fire('onBench',{last:[{i,j:slot,b}]},(e,x)=>b.played!==false&&(!e.foe||x.i!==i)&&e.f(b.c,b)))}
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
  const i=S.draws.shift(),max=i===undefined?0:S.ps[1-i].m;
  if(i===undefined){S.phase='play';start(S.first);return;}
  if(max&&!isBot(i)){S.phase='mulligan';pending={kind:'mulligan',max,who:i};render();return;}
  if(max)draw(i,1);
  openingDraws();
}
function canEvo(p,c,j,candy=false){let b=p.b[j];if(!b||c.k!=='P'||!c.stage||b.evo===p.turn||any('noEvolve',b)||locked_(S.ps.indexOf(p),c))return false;
const own=auras('evolveAs').some(({e,x})=>e.test(unitOf(b),x)&&e.f(c)),quick=!candy&&(c.abil?.auras?.some(e=>e.type==='quickCard')||auras('quick').some(({e,x})=>e.test(unitOf(b),x)&&(!e.into||e.into(c,b))&&(e.first?p.turn===1:!e.late||p.turn>1)));
if(candy)return c.stage===2&&!b.c.stage&&(c.basic===evoName(b.c)||Object.values(db).some(x=>evoName(x)===c.prev&&x.prev===evoName(b.c)))&&b.born<p.turn&&p.turn>1;const boost=j===0&&power(b)==='Boosted Evolution'&&c.prev==='Eevee';const rainbow=power(b)==='Rainbow DNA'&&c.prev==='Eevee'&&c.prize===2;return (boost||quick||p.turn>1&&b.born<p.turn)&&(c.prev===evoName(b.c)||rainbow||own)}
function searchTake(p,filter,n,destination=p.h){let picked=[];for(let k=0;k<n;k++){let idx=p.d.findIndex(filter);if(idx<0)break;let c=p.d.splice(idx,1)[0];destination.push(c);picked.push(c)}shuffle(p.d);return picked}
function evolve(i,c,j,candy=false){let p=S.ps[i],b=p.b[j];if(!canEvo(p,c,j,candy))return false;take(p.h,c.id);b.c=c;b.stack.push(c);b.evo=p.turn;b.evoHand=true;clean(b,true);b.powerTurn=0;react(fire('onEvolve',{last:[unitOf(b)]},(e,x)=>e.self?x.b===b:!e.foe||x.i!==i));log(`${names[i]} evoluiu para ${show(c.n)}${candy?' com Rare Candy':''}.`);if(c.ability==='Infernal Reign'){if(!isBot(i)){pending={kind:'reign',left:Math.min(3,p.d.filter(x=>x.k==='E'&&x.t==='Fogo').length)};if(!pending.left)pending=null}else searchTake(p,x=>x.k==='E'&&x.t==='Fogo',3,b.en)}if(c.ability==='Jewel Seeker'&&p.b.some(x=>x?.c.tera))if(!isBot(i))react(fetch(contextOf(i,b,{used:true,src:'ability'}),[{f:x=>x.k==='T',min:0,max:2}],'hand'));else searchTake(p,x=>x.k==='T',Math.min(2,Math.max(0,p.d.length-4)));return true}
function attach(i,c,j,turbo=false){let p=S.ps[i],b=p.b[j];if(!b||c.k!=='E'||!canEnergy(i,c,b))return false;if(turbo){if(!turboOK(p,j,c))return false;S.turbo++}else{if(p.attached)return false;p.attached=true}take(p.h,c.id);b.en.push(c);react(onAttach(i,b,c));log(`${names[i]} ligou energia ${c.special?c.n:c.t} a ${show(b.c.n)}${turbo?' via Excited Turbo':''}.`);return true}
function turboOK(p,j,c){return j>0&&p.b[j]?.c.t==='Fogo'&&c?.t==='Fogo'&&p.b.some(b=>evoName(b?.c)==='Oricorio ex')&&p.b.some(b=>b?.c.t==='Fogo'&&b.c.prize===3)}
function swap(p,j){if(j<1||!p.b[j])return false;const old=p.b[0],i=S.ps.indexOf(p);if(old)clean(old);[p.b[0],p.b[j]]=[p.b[j],old];
  if(S.t===i){p.b[0].arrived=p.turn;if(old){old.wentBack=p.turn;react(fire('onLeave',{last:[unitOf(old)]},(e,x)=>x.i!==i));}}
  return true}
const retreatCost=b=>Math.max(0,b.c.ret+total('retreat',b));
const canRetreat=p=>!p.retreated&&!stuck(p)&&energyCount(p.b[0])>=retreatCost(p.b[0]);
// Paga e recua. Devolve falso quando um efeito do adversário fez a tentativa falhar.
function retreatPaid(i){
  const p=S.ps[i];p.retreated=true;
  if(auras('slip').some(({x})=>x.i!==i)&&!flip({i})){log(show(p.b[0].c.n)+' não conseguiu recuar: coroa.');return false;}
  payRetreat(p,p.b[0],retreatCost(p.b[0]));return true;
}
function payable(b,at){
  if(!b||!at)return false;
  const cost=costOf(b,at),units=energyOn(b),want=Object.entries(cost).flatMap(([t,n])=>t==='C'?[]:Array(Math.max(0,n)).fill(t)),taken=[];
  const need=want.length+(cost.C||0),discount=toolOf(b)==='Sparkling Crystal'&&b.c.tera?1:0;
  if(units.length<need-discount)return false;
  // Cada Energia paga um símbolo só; quem serve para vários tipos cede lugar.
  const seat=(k,seen)=>units.some((u,j)=>serves(u,want[k])&&!seen.has(j)&&(seen.add(j),taken[j]===undefined||seat(taken[j],seen))&&(taken[j]=k,true));
  return want.filter((_,k)=>!seat(k,new Set())).length<=discount;
}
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
  const ban=b.mark?.ban;
  return !['Adormecido','Paralisado'].includes(b.cond)&&!any('noAttack',b)&&!(ban&&ban[0]===at.n&&(ban[1]===S.round||ban[1]===Infinity))&&(!at.sim?.only||!!at.sim.only(p,i,b));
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
  if(!chance(PLAN))best=anyOf([1,2,3,4,5].filter(j=>p.b[j]));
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
  const down=inPlay().filter(u=>left(u.b)<=0),by=blow?.b&&sideOf(blow.b)>=0?unitOf(blow.b):null;
  const hitBy=u=>by&&!u.b.effectKO&&blow.struck.some(([v])=>v===u.b)?by:null;
  const losses=down.map(u=>{
    let n=u.b.c.prize;const extra=u.b.mark?.extra,seen=new Set();
    for(const {e,x} of auras('prize')){
      if(!e.test(u,x)||e.by&&!(hitBy(u)&&e.by(hitBy(u),x,u))||e.once&&seen.has(e.once)||e.coin&&!flip({i:x.i}))continue;
      if(e.once)seen.add(e.once);
      if(e.game){const used=S.ps[x.i].once||=[];if(used.includes(e.game))continue;used.push(e.game);}
      n+=value(e,x);
    }
    if(extra?.[1]===S.round)n+=extra[0];
    if(u.j===0&&hitBy(u))n+=S.ps[1-u.i].morePrize||0;
    return {...u,n:Math.max(0,n)};
  });
  for(const {i,j,b,n} of losses){
    const p=S.ps[i],rival=S.ps[1-i];
    (b.salvage?p.h:p.discard).push(...b.stack);p.discard.push(...b.en,...(b.tool?[b.tool]:[]));
    clean(b);p.b[j]=null;rival.ko++;
    if(S.t!==i){if(p.koRound!==S.round)p.koCards=[];p.koRound=S.round;p.koCards.push(b.c);}
    const prizes=rival.pr.splice(0,n);
    if(rival.tookRound!==S.round){rival.tookRound=S.round;rival.took=0;}rival.took+=prizes.length;
    rival.h.push(...prizes);
    log(`${show(b.c.n)} nocauteado. ${names[1-i]} recebeu ${prizes.length} prêmio(s).`);
  }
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
  const i=S.ps.indexOf(p),q=S.ps[1-i],u=unitOf(v),a=unitOf(b),flags=at.sim?.flags||{},pierce=flags.pierce||any('pierce',b);
  let d=at.done?at.d:baseDamage(b,at);
  if(at.fx==='inferno')d=90*discarded;
  if(at.fx==='darkness'||at.fx==='blazing')d+=(at.fx==='darkness'?30:50)*(6-q.pr.length);
  if(at.fx==='whirlpool'&&v.c.prize>1)d+=90;
  if(at.fx==='moltres'&&v.c.prize>1)d+=90;
  if(at.fx==='jaws'&&b.dmg>0)d+=150;
  if(at.fx==='fangs'&&p.b.some(x=>x?.c.t==='Sombrio'&&x.c.prize===3))d+=120;
  if(at.fx==='stadium'&&!S.stadium)d=0;
  if(at.sim?.ops?.length)d=estimate(at.sim.ops,contextOf(i,b,{v,at,base:d,d:0,src:'attack',flags}));
  const sumOf=(type,fits)=>{const seen=new Set();return auras(type).reduce((n,{e,x})=>{if(!fits(e,x)||e.once&&seen.has(e.once))return n;if(e.once)seen.add(e.once);return n+value(e,x);},0);};
  const foe=u.i!==i;
  if(d>0&&foe)d=Math.max(0,d+sumOf('add',(e,x)=>e.test(a,x)&&e.vs(u,x)));
  if(d>0&&!bench){
    if(v.c.prize>1)d+=kieran;
    const types=typesOf(b);
    if(!flags.noWeak&&weakOf(v).some(t=>types.includes(t)))d*=auras('weakTimes').find(({e,x})=>e.test(u,x))?.e.n||2;
    if(!flags.noResist&&types.includes(v.c.resist))d-=30;
  }
  if(d>0&&foe&&!pierce)d+=sumOf('more',(e,x)=>e.test(u,x)&&(!e.by||e.by(a,x,u)))-sumOf('less',(e,x)=>e.test(u,x)&&(!e.by||e.by(a,x,u)));
  d=Math.max(0,d);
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
  b.used=[at.n,p.turn];((p.usedLast||={})[p.turn]||=[]).push({n:at.n,c:b.c,b});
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
function available(p,c){const i=S.ps.indexOf(p);return c.k==='T'&&!locked_(i,c)&&(!c.sup||!p.support&&(!(p.turn===1&&S.first===i)||!!trainerSim[c.n]?.first))&&(c.sup||!p.items||toolsInGame.includes(c.n))&&(!stadiums.includes(c.n)||S.stadium!==c.n&&p.stadiumTurn!==p.turn)}
function spend(p,c){take(p.h,c.id);p.discard.push(c);(p.played||=[]).push(c);if(c.sup)p.support=true}
function validCost(p,card,ids,n){return ids.length===n&&new Set(ids).size===n&&ids.every(id=>id!==card.id&&p.h.some(c=>c.id===id))}
function payCost(p,ids=[]){for(const id of ids)p.discard.push(take(p.h,id));}
function recover(p,f,n,to,ids){let pool=p.discard.filter(f);let cs=ids?ids.map(id=>pool.find(c=>c.id===id)).filter(Boolean):pool.slice(0,n);cs.slice(0,n).forEach(c=>{let x=take(p.discard,c.id);if(x)to.push(x)});if(to===p.d)shuffle(p.d)}
function playerTrainer(c){let p=mine();if(!available(p,c))return;let n=c.n;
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
function commitSearch(c,ids){let p=mine(),n=c.n,spec=searchSpec(c,p);let cs=ids.map(id=>p.d.find(x=>x.id===id)).filter(Boolean);if(n==='Nest Ball'&&(findSlot(p)<0||cs.length!==1))return;if(spec?.bench&&p.b.slice(1).filter(x=>!x).length<cs.length){err('Não há espaço no banco.');return}if(n==='Crispin'&&new Set(cs.map(x=>x.t)).size!==cs.length){err('Escolha Energias de tipos diferentes.');return}payCost(p,pending.paid);spend(p,c);for(let x of cs){take(p.d,x.id);if(n==='Nest Ball'||spec?.bench){p.h.push(x);place(me,x,findSlot(p))}else p.h.push(x)}shuffle(p.d);log(`${names[me]} usou ${show(n)}: ${cs.map(x=>show(x.n)).join(', ')||'nenhuma carta'}.`);pending=n==='Crispin'&&cs.length?{kind:'crispin',ids:cs.map(x=>x.id)}:null;sel=null;render()}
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
  if(trainerSim[n]?.run&&!stadiums.includes(n))return playTrainer(1,c);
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
  for(let j=0;j<6;j++){
    const b=p.b[j];if(!b)continue;
    const choices=p.h.filter(c=>canEvo(p,c,j));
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
function pokeHTML(b,j,i){
  if(!b)return `<div class="slot">Vazio</div>`;
  const c=b.c,full=hpOf(b),left=Math.max(0,full-b.dmg),share=100*left/full;
  return `<div class="poke ${i===me&&target===j&&(j||sel!==null)?'sel':''} ${fx&&j===0?(fx.i===i?'strike':''):''}" role="button" tabindex="0" aria-label="Ver ${escapeCardText(show(c.n))}, ${left} de ${full} PV" data-act="target" data-j="${j}" data-i="${i}" style="--pc:${color[c.t]}"><div class="name">${escapeCardText(show(c.n))}</div>${cardArt(c)}`
    +`<div class="plate"><div class="tiny"><b>${left}</b>/${full}</div><div class="hp"><i class="${share>50?'':share>25?'mid':'low'}" style="width:${share}%"></i></div></div>`
    +`<div class="energies">${b.en.map(e=>`<i class="orb" title="${e.t}" style="--pc:${color[e.t]}">${sym[e.t]}</i>`).join('')}</div>`
    +(b.tool?`<button type="button" class="card-info tool" data-inspect="${b.tool.id}" aria-label="Ver ${escapeCardText(show(b.tool.n))}">${escapeCardText(show(b.tool.n))}</button>`:'')+(conditionsOf(b).length?`<span class="cond">${conditionsOf(b).join(' · ')}</span>`:'')+'</div>';
}
function stats(i){let p=S.ps[i];return `<div class="stats"><strong>${escapeCardText(names[i])}</strong><span class="deckname">${escapeCardText(deckName(i))}</span><span class="statpill">Deck <b>${p.d.length}</b></span><span class="statpill ${audit(i)?'audit-ok':'audit-fail'}">${audit(i)?'60/60 íntegras':'Inventário inconsistente'}</span><span class="statpill">Mão <b>${p.h.length}</b></span>${pileHTML(i)}<span class="prizes"><span class="prize-count" title="Prêmios já pegos"><span>Prêmios </span><b>${6-Math.min(6,p.pr.length)}/6</b></span>${Array.from({length:6},(_,j)=>`<i class="prize ${j<6-p.pr.length?'won':''}"></i>`).join('')}</span></div>`}
function hand(){return mine().h.map(c=>`<div class="handcard ${sel===c.id?'chosen':''}" style="--pc:${color[c.t]}" role="button" tabindex="0" aria-label="Selecionar ${escapeCardText(cardName(c))}" aria-pressed="${sel===c.id}" data-act="hand" data-id="${c.id}"><strong>${escapeCardText(cardName(c))}</strong>${cardArt(c)}<em>${c.k==='P'?`${c.h} PV · ${c.stage?'Estágio '+c.stage:'Básico'}`:c.k==='E'?(c.special?'Energia especial':'Energia básica'):c.sup?'Apoiador':stadiums.includes(c.n)?'Estádio':toolsInGame.includes(c.n)?'Ferramenta':'Item'}</em>${sel===c.id?cardInfoButton(c):''}</div>`).join('')}
const btn=(s,act,extra='',disabled=false,cl='')=>`<button class="${cl}" data-act="${act}" ${extra} ${disabled?'disabled':''}>${s}</button>`;
function choiceHTML(){if(!pending||locked||actor()!==me)return '';let p=mine(),r=pending,c=p.h.find(x=>x.id===r.card),html='';
if(r.kind==='mulligan')return `<div class="choice">Compras opcionais pela abertura de mão adversária. <label>Cartas <select id="mulligan-count">${Array.from({length:r.max+1},(_,i)=>'<option>'+i+'</option>').join('')}</select></label> ${btn('Confirmar','mulligan')}</div>`;
if(r.kind==='ask')html=askHTML(r.q);
if(r.kind==='promote')html='Escolha um Pokémon do banco para assumir a posição ativa.';
if(r.kind==='reign')html=`Reino Infernal · ${r.left} energia(s) disponíveis. Clique nos seus Pokémon para distribuir. ${btn('Concluir','cancel')}`;
if(r.kind==='switch'||r.kind==='boss')html='Clique no Pokémon do banco que deseja tornar ativo.';
if(r.kind==='kieran')html='Kieran: '+btn('Trocar o Pokémon ativo','kieranSwitch','',!p.b.slice(1).some(Boolean))+' '+btn('+30 de dano contra ex ou V neste turno','kieranBoost');
if(r.kind==='crispin')html='Crispin: ligue uma das Energias a um Pokémon. A outra fica na mão.<div>'+p.h.filter(x=>r.ids.includes(x.id)).flatMap(x=>p.b.map((b,j)=>b?btn(x.t+' → '+show(b.c.n),'crispinAttach','data-id="'+x.id+'" data-j="'+j+'"'):'')).join(' ')+'</div>';
if(r.kind==='candy'){let pairs=[];p.h.filter(x=>x.k==='P'&&x.stage===2).forEach(x=>p.b.forEach((b,j)=>{if(canEvo(p,x,j,true))pairs.push(btn(`${show(b.c.n)} → ${show(x.n)}`,'candy',`data-id="${x.id}" data-j="${j}"`))}));html=pairs.join('')||'Nenhuma evolução disponível neste turno.'}
if(r.kind==='blazing')html='Escolha uma energia do Reshiram ex para descartar. '+p.b[0].en.map(x=>btn('Descartar '+x.t,'blazingConfirm','data-id="'+x.id+'"')).join(' ');
if(r.kind==='inferno'){let total=p.b.reduce((s,b)=>s+(b?.en.filter(x=>x.t==='Fogo').length||0),0);html=`Selecione as energias a descartar de cada Pokémon (90 de dano por energia).<div id="infernos">${p.b.map((b,j)=>b?`<label style="display:flex;justify-content:space-between;margin:4px">${show(b.c.n)}<select class="inferno-count" data-j="${j}">${Array.from({length:b.en.filter(x=>x.t==='Fogo').length+1},(_,n)=>`<option>${n}</option>`).join('')}</select></label>`:'').join('')}</div><strong id="forecast">0 de dano base · ${total} energias no campo</strong> ${btn('Lançar Inferno X','infernoConfirm','','', 'gold')}`}
if(r.kind==='cost')html=`Escolha ${show(r.n)} carta(s) para descartar.<div>${p.h.filter(x=>x.id!==c.id).map(x=>`<label class="pickcard"><input type="checkbox" class="costpick" value="${x.id}" aria-label="${escapeCardText(show(x.n))}">${cardArt(x)}</label>`).join('')}</div>${btn('Confirmar descarte','costConfirm')}`;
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
  const charge=big?700:260,flight=big?950:650,cols=big?5:3,rows=big?6:4;sfx('ko',wait+charge,big);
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
  const total=time+(seen.length-1)*step+450;sfx('spin');seen.forEach((up,k)=>sfx('land',time*.8+k*step,up));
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
    if(blow){burst(at,box.w*1.5,wait,'#ff3b1f',420);sfx('hit',wait,d);}
    else{
      // Um contador para cada 10, caindo sobre a carta.
      const n=Math.min(13,Math.round(d/10)),side=Math.max(18,Math.min(34,box.w*.24)),cols=Math.min(4,n);
      for(let k=0;k<n;k++){
        const row=Math.floor(k/4),rows=Math.ceil(n/4),inRow=row===rows-1?n-row*4:cols,token=shape('fx-counter','');token.textContent='10';token.style.fontSize=side*.46+'px';sfx('counter',wait+k*60+250,k);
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
// ---- Som: efeitos e músicas originais, tocados pelo próprio navegador (sem arquivo para baixar) ----
// Modo 0 = efeitos e música, 1 = só efeitos, 2 = mudo.
const soundModes=['Som e música ligados','Só efeitos','Sem som'];
let soundMode=0,ac=null,fxBus=null,tuneBus=null,noiseData=null;
try{soundMode=Math.min(2,Number(localStorage.getItem('pokemon-tcg-som'))||0);}catch{}
function wireSound(context){
  ac=context;const squash=ac.createDynamicsCompressor();squash.connect(ac.destination);
  fxBus=ac.createGain();fxBus.gain.value=.5;fxBus.connect(squash);
  tuneBus=ac.createGain();tuneBus.gain.value=soundMode?0:.2;tuneBus.connect(squash);
  noiseData=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);const d=noiseData.getChannelData(0);let seed=7;
  for(let i=0;i<d.length;i++){seed=seed*16807%2147483647;d[i]=seed/1073741823.5-1;}
}
// O navegador só libera áudio depois de um toque ou tecla.
function wakeSound(){
  try{if(!ac)wireSound(new AudioContext());if(ac.state!=='running'&&!document.hidden)ac.resume();}catch{return;}
  chooseTune();
}
for(const type of ['pointerdown','keydown'])addEventListener(type,wakeSound,true);
document.addEventListener('visibilitychange',()=>{if(ac)document.hidden?ac.suspend():ac.resume();});
function tone(bus,f,t,len,{type='triangle',vol=.3,attack=.005,to=f,cut=0}={}){
  const o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(to!==f)o.frequency.exponentialRampToValueAtTime(to,t+len);
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+attack);g.gain.exponentialRampToValueAtTime(.0008,t+Math.max(len,attack+.02));
  let last=o;if(cut){last=ac.createBiquadFilter();last.type='lowpass';last.frequency.value=cut;o.connect(last);}
  last.connect(g);g.connect(bus);o.start(t);o.stop(t+Math.max(len,attack+.02)+.03);
}
function hiss(bus,t,len,{vol=.3,type='bandpass',f=1200,to=f,q=1}={}){
  const s=ac.createBufferSource(),b=ac.createBiquadFilter(),g=ac.createGain();s.buffer=noiseData;s.loop=true;b.type=type;b.Q.value=q;
  b.frequency.setValueAtTime(f,t);if(to!==f)b.frequency.exponentialRampToValueAtTime(to,t+len);
  g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0008,t+len);s.connect(b);b.connect(g);g.connect(bus);s.start(t);s.stop(t+len+.03);
}
const effects={
  tap:t=>tone(fxBus,620,t,.05,{vol:.12}),
  draw:t=>hiss(fxBus,t,.13,{vol:.3,f:1800,to:5200,q:.8}),
  card:t=>{hiss(fxBus,t,.2,{vol:.25,f:900,to:3600});hiss(fxBus,t+.3,.09,{vol:.6,type:'lowpass',f:900});tone(fxBus,150,t+.3,.12,{type:'sine',vol:.5,to:70});},
  big:t=>{tone(fxBus,90,t,1.1,{type:'sawtooth',vol:.22,to:420,attack:.5,cut:1400});[523,659,784,1047].forEach((f,k)=>tone(fxBus,f,t+.25+k*.1,.5,{vol:.2}));hiss(fxBus,t+1.05,.6,{vol:.7,type:'lowpass',f:2200,to:120});tone(fxBus,110,t+1.05,.6,{type:'sine',vol:.8,to:38});},
  energy:t=>{tone(fxBus,660,t,.16,{vol:.2,to:990});tone(fxBus,1320,t+.1,.3,{type:'sine',vol:.18});},
  evolve:t=>[392,494,587,784,988,1175].forEach((f,k)=>tone(fxBus,f,t+k*.07,.4,{vol:.2})),
  hit:(t,d=50)=>{const k=Math.min(1.3,.6+d/250);hiss(fxBus,t,.28,{vol:.8*k,type:'lowpass',f:3200,to:200});tone(fxBus,210,t,.26,{type:'square',vol:.25*k,to:48,cut:900});tone(fxBus,95,t,.36,{type:'sine',vol:.7*k,to:34});},
  counter:(t,k=0)=>{tone(fxBus,880+k*38,t,.07,{type:'square',vol:.09,cut:3000});hiss(fxBus,t,.05,{vol:.35,f:2600,q:2});},
  heal:t=>[523,659,784,1047].forEach((f,k)=>tone(fxBus,f,t+k*.08,.5,{type:'sine',vol:.22})),
  sick:t=>{tone(fxBus,330,t,.5,{type:'sawtooth',vol:.12,to:150,cut:900});tone(fxBus,349,t+.06,.5,{type:'sawtooth',vol:.12,to:158,cut:900});},
  ko:(t,big)=>{hiss(fxBus,t,big?1.1:.6,{vol:big?1:.7,type:'lowpass',f:big?3600:2600,to:90});tone(fxBus,big?150:190,t,big?1:.5,{type:'sine',vol:.9,to:28});for(let k=0;k<(big?9:5);k++)tone(fxBus,2400-k*170,t+.05+k*.045,.12,{vol:.1});},
  spin:t=>{for(let k=0;k<9;k++)tone(fxBus,1500+(k%2)*320,t+k*.09,.06,{vol:.1});},
  land:(t,heads)=>{tone(fxBus,heads?1568:622,t,.5,{vol:.25});tone(fxBus,heads?2093:466,t+.09,.6,{vol:.2});},
  turn:t=>{[[587,0],[880,.12],[1175,.24]].forEach(([f,d])=>tone(fxBus,f,t+d,.7,{vol:.24}));tone(fxBus,294,t,.8,{type:'sine',vol:.2});},
  clash:t=>{hiss(fxBus,t,.45,{vol:.5,f:400,to:3800,q:.7});hiss(fxBus,t+.45,.8,{vol:.9,type:'lowpass',f:4200,to:110});tone(fxBus,130,t+.45,.9,{type:'sine',vol:.9,to:32});[220,330,440].forEach(f=>tone(fxBus,f,t+.45,1.1,{type:'sawtooth',vol:.1,cut:1600}));},
  win:t=>{[[523,0],[523,.14],[523,.28],[698,.42],[880,.7],[784,.9],[1047,1.15]].forEach(([f,d])=>{tone(fxBus,f,t+d,f===1047?1.4:.3,{type:'square',vol:.14,cut:3200});tone(fxBus,f/2,t+d,f===1047?1.4:.3,{vol:.2});});[523,659,784].forEach(f=>tone(fxBus,f,t+1.15,1.6,{vol:.12,attack:.04}));},
  lose:t=>[[440,0],[392,.3],[349,.6],[294,.95]].forEach(([f,d])=>{tone(fxBus,f,t+d,d>.9?1.5:.45,{vol:.22,attack:.03});tone(fxBus,f/2,t+d,d>.9?1.5:.45,{type:'sine',vol:.2,attack:.03});})
};
function sfx(name,wait=0,...more){
  if(!ac||ac.state==='suspended'||soundMode===2||document.hidden||calm())return;
  try{effects[name](ac.currentTime+.01+wait/1000,...more);}catch{}
}
// Músicas: um compasso por acorde, oito passos por compasso. "." segura ou cala.
const scale={c:0,d:2,e:4,f:5,g:7,a:9,b:11};
const pitch=n=>{const [,l,s,o]=n.match(/^([a-g])(#?)(\d)$/);return 440*2**((scale[l]+(s?1:0)+(o-4)*12-9)/12);};
const song=(bpm,drums,chords,melody)=>({step:30/bpm,drums,chords:chords.split(' | ').map(c=>c.split(' ').map(pitch)),melody:melody.trim().split(/\s+/).map(n=>n==='.'?0:pitch(n))});
const tunes={
  menu:song(88,0,'c3 e4 g4 b4 | a2 c4 e4 g4 | f2 a3 c4 e4 | g2 b3 d4 g4 | c3 e4 g4 c5 | e2 g3 b3 e4 | f2 a3 c4 f4 | g2 b3 d4 f4 | a2 c4 e4 a4 | f2 a3 c4 e4 | c3 e4 g4 c5 | g2 b3 d4 g4 | a2 c4 e4 a4 | f2 a3 c4 f4 | d3 f4 a4 c5 | g2 b3 d4 f4',
    `e5 . g5 . . . e5 .  c5 . . e5 . . a4 .  a4 . c5 . f5 . e5 .  d5 . . . . . g4 .
     e5 . g5 . c6 . b5 .  b5 . g5 . e5 . . .  a5 . g5 . f5 . e5 .  d5 . e5 . d5 . . .
     . . . . e5 . a5 .  g5 . . e5 c5 . . .  . . . . e5 . g5 .  d5 . . . . . . .
     . . a5 . g5 . e5 .  f5 . . . c5 . . .  d5 . f5 . e5 . d5 .  g5 . . . . . . .`),
  battle:song(134,1,'a2 a3 c4 e4 | a2 a3 c4 e4 | f2 a3 c4 f4 | g2 b3 d4 g4 | a2 a3 c4 e4 | c3 g3 c4 e4 | f2 a3 c4 f4 | e2 g#3 b3 e4 | d3 a3 d4 f4 | a2 a3 c4 e4 | f2 a3 c4 f4 | c3 g3 c4 e4 | d3 a3 d4 f4 | a2 a3 c4 e4 | e2 g#3 b3 e4 | e2 g#3 b3 e4',
    `a4 . c5 . e5 . d5 c5  e5 . . d5 c5 . a4 .  f5 . e5 . c5 . a4 .  g5 . f5 . d5 . b4 .
     a5 . g5 . e5 . c5 d5  e5 . g5 . c6 . b5 .  a5 . f5 . c5 . f5 .  e5 . g#5 . b5 . . .
     d5 . f5 . a5 . . g5  e5 . . . c5 . e5 .  f5 . a5 . c6 . . a5  g5 . . . e5 . . .
     f5 . e5 . d5 . f5 .  e5 . c5 . a4 . . .  b4 . e5 . g#5 . b5 .  b5 . . . . . . .`),
  final:song(150,2,'e2 g3 b3 e4 | c3 g3 c4 e4 | d3 f#3 a3 d4 | b2 f#3 b3 d#4 | e2 g3 b3 e4 | g2 b3 d4 g4 | a2 a3 c4 e4 | b2 f#3 b3 d#4',
    `e5 e5 . g5 . . f#5 e5  e5 . g5 . c6 . b5 .  a5 . f#5 . d5 . f#5 .  b5 . . a5 f#5 . d#5 .
     e5 . g5 . b5 . e6 .  d6 . b5 . g5 . . .  c6 . b5 . a5 . e5 .  f#5 . d#5 . b4 . . .`)
};
// Um passo da música: baixo, arpejo, melodia e, na batalha, bateria.
function playStep(s,n,t){
  const bar=Math.floor(n/8)%s.chords.length,k=n%8,[bass,...chord]=s.chords[bar],m=s.melody[n%s.melody.length],len=s.step;
  if(s.drums?k%2===0||s.drums>1:k%4===0)tone(tuneBus,bass,t,s.drums?len*.9:len*3.6,{type:s.drums?'sawtooth':'triangle',vol:s.drums?.34:.5,cut:s.drums?520:0});
  tone(tuneBus,chord[[0,1,2,1][k%4]]*(k>3&&s.drums?2:1),t,len*(s.drums?.8:2.2),{vol:s.drums?.16:.2});
  if(k===0)for(const f of chord)tone(tuneBus,f,t,len*7.6,{type:'sine',vol:.09,attack:.12});
  if(m){let hold=1;while(hold<6&&!s.melody[(n+hold)%s.melody.length])hold++;tone(tuneBus,m,t,len*hold*1.05+.08,{type:s.drums?'square':'triangle',vol:s.drums?.17:.38,attack:.012,cut:s.drums?2600:0});}
  if(s.drums){
    if(k%4===0)tone(tuneBus,130,t,.16,{type:'sine',vol:.8,to:42});
    if(k%4===2)hiss(tuneBus,t,.12,{vol:.34,f:1900,q:.6});
    if(k%2)hiss(tuneBus,t,.04,{vol:.15,type:'highpass',f:7000});
  }
}
let tuneName='',tuneStep=0,tuneAt=0,hushUntil=0;
function chooseTune(){
  if(!ac)return;
  const want=S.phase==='menu'||S.phase==='end'?'menu':S.ps?.some(p=>p.pr.length>0&&p.pr.length<=2)?'final':'battle';
  if(want!==tuneName){tuneName=want;tuneStep=0;tuneAt=Math.max(ac.currentTime+.15,hushUntil);}
}
// Agenda meio segundo à frente; aba escondida suspende o áudio inteiro.
setInterval(()=>{
  if(!ac||ac.state!=='running'||soundMode||!tuneName)return;
  if(tuneAt<ac.currentTime)tuneAt=ac.currentTime+.05;
  for(const s=tunes[tuneName];tuneAt<ac.currentTime+.5;tuneAt+=s.step)playStep(s,tuneStep++,tuneAt);
},120);
const soundIcon=()=>'<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z" fill="currentColor"/>'+(soundMode===2?'<path d="m16 9.5 5 5m0-5-5 5"/>':'<path d="M15.5 9a4.2 4.2 0 0 1 0 6"/>'+(soundMode?'':'<path d="M18.2 6.5a8 8 0 0 1 0 11"/>'))+'</svg>';
const soundHTML=()=>'<button type="button" class="sound" data-sound aria-label="'+soundModes[soundMode]+'. Clique para mudar" title="'+soundModes[soundMode]+'">'+soundIcon()+'</button>';
root.addEventListener('click',event=>{
  const el=event.target.closest('[data-sound]');
  if(!el){if(event.target.closest('button'))sfx('tap');return;}
  soundMode=(soundMode+1)%3;try{localStorage.setItem('pokemon-tcg-som',soundMode);}catch{}
  if(tuneBus)tuneBus.gain.setTargetAtTime(soundMode?0:.2,ac.currentTime,.05);
  el.outerHTML=soundHTML();root.querySelector('[data-sound]')?.focus();sfx('tap');
});
let finished=null;
// Depois de cada desenho: compra de carta, fim de jogo e a música do momento.
function soundAfter(past){
  if(past&&S.phase==='play'){const n=root.querySelectorAll('[data-act=hand]').length-past.hand.size;for(let k=0;k<Math.min(n,7);k++)sfx('draw',k*80);}
  if(S.phase==='end'&&finished!==S&&!calm()){
    finished=S;const wait=settle(0);sfx(S.winner==='draw'||!cfg.bot&&!cfg.online||S.winner===me?'win':'lose',wait);
    if(ac)hushUntil=ac.currentTime+wait/1000+3.4;
  }
  chooseTune();
}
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
function render(){
  // Enquanto a jogada do outro aparelho é repetida, a tela continua sendo a desta pessoa.
  const hold=[me,sel,target];if(cfg?.online&&S.phase!=='menu'&&me!==cfg.seat){me=cfg.seat;sel=null;target=0;}
  const past=before();painting=true;try{paint();}finally{painting=false;}animate(past);soundAfter(past);callTurn();presentMatch();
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
  if(['coin','chooseFirst'].includes(S.phase)&&S.seat!==me&&!locked){root.innerHTML=`${titleHTML()}<div class="toss"><div class="coin"></div><strong>Esperando ${escapeCardText(names[S.seat])}</strong></div>`;return;}
  if(S.phase==='coin'){
    root.innerHTML=`${titleHTML()}<div class="toss"><div class="coin"></div><strong>${cfg.local?escapeCardText(names[me])+', cara':'Cara'} ou coroa?</strong><p class="muted">Quem vencer decide quem começa.</p><div class="actions">${btn('Cara','coin','data-j="0"',false,'gold')} ${btn('Coroa','coin','data-j="1"',false,'gold')}</div></div>`;
    return;
  }
  if(S.phase==='chooseFirst'){
    root.innerHTML=`${titleHTML()}<div class="toss"><div class="coin"></div><strong>${cfg.local?escapeCardText(names[me]):'Você'} ganhou a moeda!</strong><div class="actions">${btn('Começar','first','data-j="0"',false,'gold')} ${btn('Jogar em segundo','first','data-j="1"')}</div></div>`;
    return;
  }
let p=mine(),c=p.h.find(x=>x.id===sel),b=p.b[target],active=p.b[0],play=S.phase==='play'&&S.t===me&&!locked&&!pending,setup=S.phase==='setup'&&S.seat===me,actions='';
if(setup){actions=c?.k==='P'&&!c.stage?btn(!active?'Colocar como ativo':'Colocar no banco','basic','',!!active&&findSlot(p)<0,'gold'):'';actions+=btn('Concluir preparação','ready','',!active)}
if(play){
if(c?.k==='P'&&!c.stage)actions+=btn('Colocar no banco','basic','',findSlot(p)<0||!canBench(me,c),'gold');
if(c&&canOwnPower(me,c))actions+=btn(escapeCardText(show(c.ability)),'ownPower','data-id="'+c.id+'"',false,'gold');
if(c?.k==='P'&&c.stage)actions+=btn(`Evoluir ${b?.c.n||'Pokémon'}`,'evolve','',!canEvo(p,c,target),'gold');
if(c?.k==='E'){actions+=btn('Ligar energia','attach','',p.attached||!b||!canEnergy(me,c,b),'gold');actions+=btn('Turbo Animado','turbo','',!turboOK(p,target,c))}
if(c?.k==='T')actions+=btn(`Usar ${show(c.n)}`,'trainer','',!available(p,c),'gold');
if(active){for(let [i,at] of attacks(p,active).entries())actions+=btn(`${show(at.n)} · ${at.fx==='inferno'?'90×':at.dmg||at.d}`,'attack',`data-j="${i}"`,!attackOK(me,at),'gold');if(target>0&&b)actions+=btn('Recuar para este Pokémon','retreat','',!canRetreat(p))}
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
<div class="field"><div class="table"><section class="half opp" aria-label="Banco de ${escapeCardText(names[1-me])}">${stats(1-me)}<div class="bench">${opp().b.slice(1).map((b,j)=>pokeHTML(b,j+1,1-me)).join('')}</div></section>
<section class="duel" aria-label="Pokémon ativos"><div class="active">${pokeHTML(opp().b[0],0,1-me)}</div>${stadiumHTML()}<div class="active">${pokeHTML(active,0,me)}</div></section>
<section class="half me" aria-label="Banco de ${escapeCardText(names[me])}">${stats(me)}<div class="bench">${p.b.slice(1).map((b,j)=>pokeHTML(b,j+1,me)).join('')}</div></section>${fx?'<div class="burn"></div>':''}</div></div>
<div class="banner"><span class="turn">${setup?'Preparação inicial':S.phase==='promote'&&!locked&&actor()===me?'Escolha o novo ativo':S.phase==='end'?'Partida encerrada':summary}</span><span class="dot"> · </span>${setup?'Selecione um Pokémon básico da mão':actor()!==me?escapeCardText(names[actor()])+(S.phase==='setup'?' está se preparando':' está jogando'):`Energia: ${p.attached?'usada':'livre'} · Apoiador: ${p.support?'usado':'livre'}`}</div>
<div class="hand">${hand()}</div><div class="controls"><div class="target">${c?`${show(c.n)} — ${desc[c.n]||(c.k==='T'&&trainerText[c.n]?escapeCardText(pt(trainerText[c.n])):'')|| (c.k==='P'?c.att.map(a=>show(a.n)+' ('+Object.entries(a.c).map(([t,n])=>n+' '+(t==='C'?'Incolor':t)).join(' + ')+')').join(' / '):'Selecione o Pokémon para ligar')}`:'Selecione uma carta da mão ou um Pokémon do campo.'}</div><div class="actions">${actions}</div>${choiceHTML()||momentHTML()}</div>
${S.phase==='end'?`<div class="victory"><h2>${S.winner==='draw'?'Empate':escapeCardText(names[S.winner])+' venceu!'}</h2><p>${escapeCardText(S.reason)}</p><p>Prêmios: ${escapeCardText(names[me])} ${6-p.pr.length} × ${escapeCardText(names[1-me])} ${6-opp().pr.length}<br>Turnos: ${S.round} · Dano de ${escapeCardText(names[me])}: ${p.damage} · Turbo Animado: ${S.turbo}</p>${cfg.online?againHTML():btn('Jogar de novo','reset','','','gold')} ${btn('Copiar log','copyResult')} ${btn('Baixar log','saveResult')} ${cfg.online?btn('Voltar para a sala','menu'):''}<p class="deck-feedback" id="report-status" role="status"></p><textarea id="resulttext" rows="12" readonly placeholder=" " aria-label="Relatório da partida"></textarea><details><summary>Histórico completo da partida</summary><div class="log full-log">${S.logs.filter(readable).reverse().map(x=>'<div>'+escapeCardText(x)+'</div>').join('')}</div></details></div>`:''}<aside class="panel-log" id="match-log" aria-label="Histórico"${logOpen?'':' hidden'}><div class="log">${S.logs.filter(readable).slice(0,40).map(x=>`<div>${escapeCardText(x)}</div>`).join('')||'<div>Os baralhos foram embaralhados.</div>'}</div></aside>`;
}
function err(m){let el=document.getElementById('err');if(el)el.textContent=m}
root.addEventListener('change',e=>{
  const pick=['askpick','searchpick','recpick','costpick'].find(x=>e.target.classList.contains(x)),max=pending?.q?.max??pending?.max??pending?.n;
  if(pick&&e.target.checked&&root.querySelectorAll('.'+pick+':checked').length>max){e.target.checked=false;err('Só dá para escolher '+max+'.');}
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
if(act==='reset'){init();return}
if(act==='menu'){showMenu();return}
if(act==='deckEditor'&&S.phase==='menu'){openEditor();return}
if(act==='animations'){toggleAnimations();return}
if(act==='shareOpen'){pickFile();return}
if(act==='opponent'&&S.phase==='menu'){rival=[...campaign.characters.keys()].filter(x=>x!==campaign.player)[j];if(deckTrouble(campaign.player)||deckTrouble(rival)){render();return}
  const pair=[campaign.player,rival],decks=pair.map(x=>campaign.characters.get(x).deck),level=campaign.characters.get(rival).level;
  startMatch({names:pair,decks,lists:decks.map(x=>campaign.decks.get(x)),level,values:campaign.levels.get(level),bot:true});return}
if(act==='mulligan'&&S.phase==='mulligan'){draw(me,Math.min(pending.max,a.n));pending=null;openingDraws();return}
if(act==='coin'){if(locked)return;let flip=rnd()<.5?0:1;const caller=me,landed=()=>{locked=false;if(flip===j||!cfg.bot){S.phase='chooseFirst';S.seat=flip===j?caller:1-caller;if(cfg.local)me=S.seat;render()}else{S.first=rnd()<.75?1:0;log(`${names[1]} ganhou a moeda e escolheu ${S.first?'começar':'jogar em segundo'}.`);S.phase='setup';render()}};if(!animated||calm()){landed();return}locked=true;later(landed,tossCoins([!flip]));return}
if(act==='first'){S.first=j?1-me:me;S.phase='setup';S.seat=0;S.cover=!!cfg.local;log(`${names[me]} ganhou a moeda e escolheu ${j?'jogar em segundo':'começar'}.`);render();return}
if(act==='copyResult'&&S.phase==='end'){
  const box=document.getElementById('resulttext'),status=document.getElementById('report-status');
  box.value=matchReport();box.focus();box.select();
  (navigator.clipboard?navigator.clipboard.writeText(box.value):Promise.reject()).then(
    ()=>{status.textContent='Log copiado. É só colar no GPT.'},
    ()=>{status.textContent='Log selecionado. Pressione Ctrl+C para copiar.'});
  return;
}
if(act==='saveResult'&&S.phase==='end'){downloadText('relatorio-partida.md',matchReport());return}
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
if(act==='infernoConfirm'&&pending?.kind==='inferno'){let map=Array(6).fill(0);a.counts.forEach(([k,n])=>map[k]=n);let at=attacks(p)[pending.at];pending=null;perform(me,at,map);return}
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
let choosing=false;
root.addEventListener('click',event=>{
  const el=event.target.closest('[data-act=target]'),kind=pending?.kind;
  choosing=!!el&&(sel!==null&&+el.dataset.i===me||['promote','reign','switch'].includes(kind)&&+el.dataset.i===me||kind==='ask'&&!!pending.q.units?.some(u=>u.i===Number(el.dataset.i)&&u.j===Number(el.dataset.j))||kind==='boss'&&+el.dataset.i!==me);
},true);
root.addEventListener('click',event=>{
  const el=event.target.closest('[data-act=target]');
  if(!el||choosing||event.target.closest('[data-inspect]'))return;
  const i=Number(el.dataset.i),j=Number(el.dataset.j),unit=S.ps[i].b[j];
  if(!unit)return;
  const energy=Object.entries(unit.en.reduce((sum,e)=>({...sum,[e.t]:(sum[e.t]||0)+1}),{})).map(([type,n])=>n+' '+type).join(', ');
  zoomCard(unit.c,i!==me?[]:unitMoves(j),names[i]+' · '+Math.max(0,hpOf(unit)-unit.dmg)+'/'+hpOf(unit)+' PV · vale '+unit.c.prize+(unit.c.prize>1?' prêmios':' prêmio')+' · '+(energy?'Energias: '+energy:'Sem energias')+(unit.tool?' · Ferramenta: '+show(unit.tool.n):''));
});
root.addEventListener('keydown',event=>{
  if((event.key==='Enter'||event.key===' ')&&event.target.matches('[data-act=hand],[data-act=target]')){event.preventDefault();event.target.click();}
});
loadCampaign();
loadOwn();
showMenu();
if(server.url&&session)pullDecks().then(()=>{if(idle()&&page!=='online')render();},()=>{});
})();
