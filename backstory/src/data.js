// ---------- materials ----------
// cls: which extract scene, proc: which refine scene
export const MATS = {
  wood:      {label:'Wood',      color:'#b9844f', rough:.72, metal:0,   cls:'forest',  proc:'mill'},
  paper:     {label:'Paper',     color:'#efe9dc', rough:.9,  metal:0,   cls:'forest',  proc:'mill'},
  steel:     {label:'Steel',     color:'#aeb4bc', rough:.32, metal:1,   cls:'mine',    proc:'smelt', ore:'#8c3b22'},
  aluminium: {label:'Aluminium', color:'#d3d8de', rough:.24, metal:1,   cls:'mine',    proc:'smelt', ore:'#b2552c'},
  copper:    {label:'Copper',    color:'#c8784a', rough:.3,  metal:1,   cls:'mine',    proc:'smelt', ore:'#4f7f6a'},
  brass:     {label:'Brass',     color:'#cfa84e', rough:.28, metal:1,   cls:'mine',    proc:'smelt', ore:'#4f7f6a'},
  gold:      {label:'Gold',      color:'#e3b341', rough:.2,  metal:1,   cls:'mine',    proc:'smelt', ore:'#9a8a6a'},
  lithium:   {label:'Lithium',   color:'#c9cdd2', rough:.4,  metal:.6,  cls:'mine',    proc:'smelt', ore:'#cfc6b8'},
  graphite:  {label:'Graphite',  color:'#3b3f45', rough:.45, metal:.35, cls:'mine',    proc:'kiln',  ore:'#2b2d31'},
  silicon:   {label:'Silicon',   color:'#4a5266', rough:.2,  metal:.7,  cls:'quarry',  proc:'kiln'},
  glass:     {label:'Glass',     color:'#cfe3ea', rough:.05, metal:0,   cls:'quarry',  proc:'kiln', glass:true},
  ceramic:   {label:'Ceramic',   color:'#f1eee8', rough:.35, metal:0,   cls:'quarry',  proc:'kiln'},
  clay:      {label:'Clay',      color:'#d8c7ae', rough:.85, metal:0,   cls:'quarry',  proc:'kiln'},
  stone:     {label:'Stone',     color:'#9b9890', rough:.8,  metal:0,   cls:'quarry',  proc:'mill'},
  plastic:   {label:'Plastic',   color:'#e5e5e5', rough:.4,  metal:0,   cls:'oil',     proc:'polymer'},
  rubber:    {label:'Rubber',    color:'#2b2b2b', rough:.9,  metal:0,   cls:'farm',    proc:'polymer'},
  fabric:    {label:'Fabric',    color:'#c9c2b4', rough:1,   metal:0,   cls:'farm',    proc:'spin'},
  leather:   {label:'Leather',   color:'#7b4a2c', rough:.7,  metal:0,   cls:'farm',    proc:'spin'},
  paint:     {label:'Paint',     color:'#f0c030', rough:.5,  metal:0,   cls:'oil',     proc:'polymer'},
  other:     {label:'Material',  color:'#bbbbbb', rough:.6,  metal:0,   cls:'quarry',  proc:'kiln'}
};
export const SHAPES = ['box','cylinder','tube','sphere','cone','torus','capsule','cup'];
export const KINDS = ['extract','refine','make','ship','assemble','use'];
export const PROV = {
  observed:{label:'Seen in photo', c:'#1f9d55'},
  documented:{label:'Documented', c:'#2440f0'},
  inferred:{label:'Inferred', c:'#c27c0e'},
  estimated:{label:'Estimated', c:'#b3261e'}
};

// ---------- samples (hand-checked, typical examples) ----------
// sizes and positions in cm, y up, object resting on y=0
export const SAMPLES = [
{
  id:'pencil', sample:true, tint:'#f2b705',
  object:{name:'HB pencil', kind:'Stationery', summary:'A typical yellow wood-cased pencil: graphite and clay core, cedar casing, brass ferrule and rubber eraser.', confidence:'Typical example'},
  parts:[
    {id:'body',name:'Cedar casing',material:'wood',shape:'cylinder',size:[.37,15.6,.37],sides:6,pos:[0,8.6,0],color:'#f2b705'},
    {id:'tip',name:'Sharpened cedar',material:'wood',shape:'cone',size:[.37,1.7,.37],sides:6,pos:[0,17.25,0],color:'#d9a46b'},
    {id:'lead',name:'Graphite core',material:'graphite',shape:'cone',size:[.1,.55,.1],pos:[0,18.3,0]},
    {id:'ferrule',name:'Brass ferrule',material:'brass',shape:'cylinder',size:[.39,1.2,.39],pos:[0,.2,0]},
    {id:'eraser',name:'Eraser',material:'rubber',shape:'capsule',size:[.35,.5,.35],pos:[0,-.75,0],color:'#e8838f'}
  ],
  stages:[
    {kind:'extract',title:'Incense-cedar is felled',place:'Sierra Nevada, California',lat:38.6,lon:-120.4,material:'wood',detail:'Incense-cedar is soft, straight-grained and sharpens without splintering, which is why it became the standard pencil wood.',stat:'Calocedrus decurrens',prov:'documented'},
    {kind:'refine',title:'Sawn into pencil slats',place:'Central Valley, California',lat:37.95,lon:-121.29,material:'wood',detail:'Logs are cut into thin slats, kiln-dried, then soaked in wax and stain so they cut cleanly in a sharpener.',stat:'Slats ~5 mm thick',prov:'documented'},
    {kind:'extract',title:'Graphite is mined',place:'Heilongjiang, China',lat:45.3,lon:130.9,material:'graphite',detail:'China mines most of the world’s natural flake graphite. The "lead" in a pencil has never contained lead.',stat:'Pure carbon',prov:'documented'},
    {kind:'extract',title:'Kaolin clay is dug',place:'Georgia, USA',lat:32.98,lon:-82.81,material:'clay',detail:'Fine clay is mixed into the graphite. More clay makes a harder, lighter pencil; HB sits in the middle.',stat:'Roughly 70% graphite in HB',prov:'inferred'},
    {kind:'refine',title:'Core is fired',place:'Pencil factory',lat:49.45,lon:11.08,material:'graphite',detail:'Graphite and clay are ground with water, pressed into thin rods, dried and fired so the core holds together.',stat:'Fired near 1,000 °C',prov:'documented'},
    {kind:'extract',title:'Copper ore for the ferrule',place:'Atacama, Chile',lat:-24.27,lon:-69.07,material:'brass',detail:'Brass is copper plus zinc. Chile’s Atacama desert holds some of the largest copper mines on Earth.',stat:'Brass ≈ 2 parts copper : 1 zinc',prov:'inferred'},
    {kind:'extract',title:'Latex is tapped',place:'Southern Thailand',lat:7.6,lon:100.1,material:'rubber',detail:'Rubber trees are cut in a thin spiral and the milky latex is collected each morning, then mixed with oils and pumice-free fillers for the eraser.',stat:'Hevea brasiliensis',prov:'estimated'},
    {kind:'make',title:'Sandwiched, glued and cut',place:'Pencil factory',lat:49.45,lon:11.08,material:'wood',detail:'Cores are laid in grooved slats, a second slat is glued on top, and the sandwich is cut into six-sided pencils, then painted several coats of yellow.',stat:'Up to 8 pencils per sandwich',prov:'estimated',parts:['body','tip','lead']},
    {kind:'assemble',title:'Ferrule and eraser crimped on',place:'Pencil factory',lat:49.45,lon:11.08,material:'brass',detail:'A brass ring is crimped over the end and the eraser plug pushed in. The tip is sharpened last.',prov:'estimated',parts:['ferrule','eraser']},
    {kind:'ship',title:'Boxed and shipped',place:'North Sea route',lat:52.0,lon:3.5,material:'other',mode:'land',detail:'Pencils travel by the gross (144) in cartons, mostly by truck and ferry within Europe.',prov:'estimated'},
    {kind:'use',title:'On your desk',place:'London, UK',lat:51.51,lon:-.13,material:'wood',detail:'A pencil like this draws a line about 56 km long before it runs out.',stat:'~45,000 words',prov:'documented'}
  ]
},
{
  id:'can', sample:true, tint:'#d22f2f',
  object:{name:'Drink can', kind:'Packaging', summary:'A 330 ml aluminium drink can. Thinner than two sheets of paper, and one of the most recycled objects there is.', confidence:'Typical example'},
  parts:[
    {id:'body',name:'Can body',material:'aluminium',shape:'cylinder',size:[3.3,10.4,3.3],pos:[0,5.6,0],color:'#d22f2f'},
    {id:'base',name:'Domed base',material:'aluminium',shape:'cylinder',size:[3.3,.4,2.7],pos:[0,.2,0]},
    {id:'neck',name:'Neck',material:'aluminium',shape:'cylinder',size:[2.7,.9,3.3],pos:[0,11.25,0]},
    {id:'lid',name:'Lid',material:'aluminium',shape:'cylinder',size:[2.75,.3,2.75],pos:[0,11.85,0]},
    {id:'tab',name:'Ring pull',material:'aluminium',shape:'box',size:[1.2,.1,2.2],pos:[0,12.05,.6]}
  ],
  stages:[
    {kind:'extract',title:'Bauxite is strip-mined',place:'Weipa, Queensland',lat:-12.63,lon:141.88,material:'aluminium',detail:'Red bauxite is scraped from shallow pits in tropical soil. It is the ore almost all aluminium comes from.',stat:'~4 t bauxite → 1 t aluminium',prov:'documented'},
    {kind:'refine',title:'Refined into alumina',place:'Gladstone, Queensland',lat:-23.84,lon:151.25,material:'aluminium',detail:'The Bayer process dissolves bauxite in hot caustic soda, then bakes out white alumina powder.',stat:'Calcined near 1,000 °C',prov:'documented'},
    {kind:'refine',title:'Smelted with electricity',place:'New South Wales, Australia',lat:-32.82,lon:151.71,material:'aluminium',detail:'Alumina is dissolved in molten cryolite and split by a huge current (Hall–Héroult). This step uses most of the can’s energy.',stat:'~14 MWh per tonne',prov:'inferred'},
    {kind:'make',title:'Rolled thinner than paper',place:'Rolling mill, South Korea',lat:36.8,lon:128.6,material:'aluminium',detail:'Slabs are hot- and cold-rolled into coils of can-body sheet about a quarter of a millimetre thick.',stat:'~0.25 mm',prov:'estimated',parts:['body','base','neck']},
    {kind:'ship',title:'Coils cross the ocean',place:'Indian Ocean',lat:5.0,lon:80.0,material:'aluminium',mode:'sea',detail:'Coils weighing several tonnes each travel by container ship for about five weeks.',stat:'~20,000 km',prov:'estimated'},
    {kind:'assemble',title:'Drawn, ironed, filled',place:'Can plant, UK',lat:52.04,lon:-.76,material:'aluminium',detail:'A disc is punched, drawn into a cup and ironed into a tall thin wall, printed, necked, filled and sealed with the lid.',stat:'Over 2,000 cans a minute',prov:'estimated',parts:['lid','tab']},
    {kind:'use',title:'In your hand',place:'London, UK',lat:51.51,lon:-.13,material:'aluminium',detail:'Recycled aluminium needs about 5% of the energy of new metal, and a can can be back on the shelf in about 60 days.',stat:'5% of the energy',prov:'documented'}
  ]
},
{
  id:'mug', sample:true, tint:'#2440f0',
  object:{name:'Ceramic mug', kind:'Kitchenware', summary:'A glazed stoneware mug from England’s Potteries, made from Cornish china clay and Devon ball clay.', confidence:'Typical example'},
  parts:[
    {id:'cup',name:'Mug body',material:'ceramic',shape:'cup',size:[4.2,9.5,4.2],pos:[0,0,0],color:'#2440f0'},
    {id:'handle',name:'Handle',material:'ceramic',shape:'torus',size:[2.6,.55,2.6],arc:200,pos:[4.15,4.9,0],rot:[0,0,-100],color:'#2440f0'}
  ],
  stages:[
    {kind:'extract',title:'China clay is washed out',place:'St Austell, Cornwall',lat:50.34,lon:-4.79,material:'clay',detail:'Kaolin is blasted from rotten granite with water jets. The white spoil heaps are known as the Cornish Alps.',stat:'Kaolin',prov:'documented'},
    {kind:'extract',title:'Ball clay is quarried',place:'Bovey Basin, Devon',lat:50.6,lon:-3.65,material:'clay',detail:'Ball clay is sticky and plastic, so it lets the body be shaped without cracking.',stat:'Highly plastic clay',prov:'documented'},
    {kind:'make',title:'Shaped on a jigger',place:'Stoke-on-Trent',lat:53.0,lon:-2.18,material:'ceramic',detail:'Clay is pressed onto a spinning mould by a profile tool. The handle is cast separately and stuck on with slip.',stat:'The Potteries',prov:'documented',parts:['cup','handle']},
    {kind:'refine',title:'Fired twice',place:'Stoke-on-Trent',lat:53.0,lon:-2.18,material:'ceramic',detail:'A bisque firing hardens the clay, then the glaze is dipped and fired again until it melts into glass.',stat:'Glaze firing ~1,200 °C',prov:'documented'},
    {kind:'use',title:'On your table',place:'London, UK',lat:51.51,lon:-.13,material:'ceramic',detail:'Fired clay is chemically changed; it can never become soft clay again.',stat:'',prov:'documented'}
  ]
},
{
  id:'chair', sample:true, tint:'#b9844f',
  object:{name:'Wooden chair', kind:'Furniture', summary:'A solid beech dining chair with turned legs, held together with glue, dowels and steel screws.', confidence:'Typical example'},
  parts:[
    {id:'seat',name:'Seat',material:'wood',shape:'box',size:[44,3,42],pos:[0,45,0]},
    {id:'leg1',name:'Front leg',material:'wood',shape:'cylinder',size:[1.9,43.5,1.5],pos:[-19,21.75,18]},
    {id:'leg2',name:'Front leg',material:'wood',shape:'cylinder',size:[1.9,43.5,1.5],pos:[19,21.75,18]},
    {id:'leg3',name:'Back leg',material:'wood',shape:'cylinder',size:[1.9,88,1.7],pos:[-19,44,-18]},
    {id:'leg4',name:'Back leg',material:'wood',shape:'cylinder',size:[1.9,88,1.7],pos:[19,44,-18]},
    {id:'rail1',name:'Back rail',material:'wood',shape:'box',size:[36,7,2],pos:[0,80,-18]},
    {id:'rail2',name:'Back rail',material:'wood',shape:'box',size:[36,4,2],pos:[0,64,-18]},
    {id:'str1',name:'Stretcher',material:'wood',shape:'cylinder',size:[1,36,1],pos:[0,14,18],rot:[0,0,90]},
    {id:'str2',name:'Stretcher',material:'wood',shape:'cylinder',size:[1,36,1],pos:[0,14,-18],rot:[0,0,90]},
    {id:'screw',name:'Steel screws',material:'steel',shape:'cylinder',size:[.35,4,.35],pos:[0,42,19]}
  ],
  stages:[
    {kind:'extract',title:'Beech is felled',place:'Carpathian forests',lat:45.6,lon:25.0,material:'wood',detail:'European beech is hard, pale and bends well under steam, so it is a classic chair wood.',stat:'Fagus sylvatica',prov:'estimated'},
    {kind:'refine',title:'Sawn and kiln-dried',place:'Sawmill, Romania',lat:46.2,lon:24.8,material:'wood',detail:'Boards are dried in a kiln for weeks so the chair doesn’t warp or crack in a heated home.',stat:'Dried to ~8% moisture',prov:'inferred'},
    {kind:'extract',title:'Iron ore for the screws',place:'Pilbara, Australia',lat:-22.6,lon:118.0,material:'steel',detail:'Iron ore is dug from huge open pits and loaded onto trains kilometres long.',stat:'Hematite',prov:'estimated'},
    {kind:'refine',title:'Made into steel',place:'Tangshan, China',lat:39.6,lon:118.2,material:'steel',detail:'Ore is reduced in a blast furnace, then blown with oxygen to cut the carbon and make steel wire.',stat:'Blast furnace ~1,500 °C',prov:'estimated'},
    {kind:'make',title:'Turned, cut and sanded',place:'Furniture factory, Poland',lat:52.4,lon:16.9,material:'wood',detail:'Legs are turned on a lathe, the seat is CNC-cut, and every part is sanded and lacquered.',stat:'',prov:'estimated',parts:['seat','leg1','leg2','leg3','leg4','rail1','rail2','str1','str2']},
    {kind:'assemble',title:'Glued and screwed',place:'Furniture factory, Poland',lat:52.4,lon:16.9,material:'wood',detail:'Dowels and glue hold the frame; screws pull the seat down tight.',prov:'estimated',parts:['screw']},
    {kind:'ship',title:'Trucked across Europe',place:'E30 corridor',lat:52.3,lon:8.0,material:'wood',mode:'land',detail:'Flat-packed or fully built, chairs travel by lorry and ferry.',stat:'~1,700 km',prov:'estimated'},
    {kind:'use',title:'At your table',place:'London, UK',lat:51.51,lon:-.13,material:'wood',detail:'A well-made beech chair can last for generations.',stat:'',prov:'inferred'}
  ]
}
];
