import {titlesJa,introsJa,nounsJa,copyJa} from './ja.js?v=issue-100-20261212';
const KEY='noobeye:language';
let saved;try{if(typeof window!=='undefined')saved=localStorage.getItem(KEY);}catch{}
const preferred=(typeof navigator==='undefined'?'en':navigator.languages?.[0]||navigator.language||'en').toLowerCase();
export let language=['zh','en','ja'].includes(saved)?saved:(preferred.startsWith('zh')?'zh':preferred.startsWith('ja')?'ja':'en');
export const tr=(zh,en,ja)=>language==='zh'?zh:language==='ja'?(ja??en):en;
const inLanguage=(lang,zh,en,ja)=>lang==='zh'?zh:lang==='ja'?(ja??en):en;
const titlesEn={"088":"DIDIDO · An Ocean Overhead","089":"DIDIDO · The Night Seeds Take Flight","090":"DIDIDO · A New Window for a Dream","091":"DIDIDO · A Nest of Lightning","092":"MILO · Sheep First!","093":"DIDIDO · A Sneeze in Bloom","094":"DIDIDO · The Raincloud Menders","095":"DIDIDO · The Moonlight Sluice","096":"DIDIDO · The Cloudwhale Bathhouse","097":"DIDIDO · Cicada-Shell Theatre","098":"DIDIDO · The Starlight Saltfields","099":"DIDIDO · Even Stones Want to Dance","087":"DIDIDO · A Mountain to Go","076":"DIDIDO · Tuning the Valley","077":"DIDIDO · Moving the Rain","078":"DIDIDO · Floating Bath Day","079":"DIDIDO · The Pocket Inn","080":"DIDIDO · Thunder, Freshly Baked","081":"DIDIDO · The Antler Ferry","082":"DIDIDO · A Window for a Shadow","083":"A Home on the Move","084":"DIDIDO · The Moon’s New Tooth","085":"MILO · A Market in the Wind","086":"DIDIDO · Night on the Line",'075':'DIDIDO · A Bridge in a Knot','074':'DIDIDO · Blowing a Garden','073':'DIDIDO · The Pond Above','072':'DIDIDO · Rolling Up the Dusk','071':'DIDIDO · Dreams on the Clothesline','070':'DIDIDO · The Bridge Stretches','069':'DIDIDO · The Other Side of the Moon','068':'DIDIDO · Rain at Play','067':'DIDIDO · The Sea Beyond the Door','066':'DIDIDO · The Dragon’s Dentist','065':'DIDIDO · Winding the Wind','064':'DIDIDO · Upside-Down Orchard','063':'DIDIDO · Weaving a River','062':'MILO · The Low-Tide Market','061':'DIDIDO · A Very Large Guest','060':'MILO · Waiting for Clear Skies','059':'DIDIDO · Stairs on the Loose','058':"DIDIDO · Posting the Night",'057':"DIDIDO · A Very Unusual Catch",'056':"DIDIDO · A Rainbow on the Rise",'055':"DIDIDO · Winter, Five More Minutes",'054':'DIDIDO · Shadows on Holiday','053':'DIDIDO · A Waterfall’s Day Off','052':'DIDIDO · Newly Hatched Stars','051':'DIDIDO · Winding the Storm','050':'DIDIDO · After the Moon Tide','049':'DIDIDO · Shadows on the Line','048':'DIDIDO · A Door to the Sea','047':'DIDIDO · A Castle on the Move','046':'DIDIDO · Borrow a Little Rain','045':'DIDIDO · A Dragon’s Loose Tooth'};
export const titleOf=issue=>issue.translations?.[language]?.title??inLanguage(language,issue.title,titlesEn[issue.id]??issue.english.replace(/^THE /,'').toLowerCase().replace(/\b\w/g,c=>c.toUpperCase()).replace(/^(Didido|Milo|Poko)\b/,s=>s.toUpperCase()),titlesJa[issue.id]);
const nouns={
  '数字 8':'Number 8','斧头':'Axe','彗星':'Comet','哑铃':'Dumbbell','钻戒':'Diamond ring','竖笛':'Recorder','四分休止符':'Quarter rest','独眼兔':'One-eyed rabbit',
  '水龙头':'Faucet','相机光圈':'Camera aperture','字母 S':'Letter S','卷尺':'Measuring tape','字母 T':'Letter T','礼帽':'Top hat','足球':'Soccer ball','盐罐':'Salt shaker','魔杖':'Magic wand',
  '云朵':'Cloud','字母 E':'Letter E','洋葱':'Onion','游标卡尺':'Vernier caliper','撬棍':'Crowbar','鱼骨':'Fish skeleton','悠悠球':'Yo-yo','六角螺母':'Hex nut',
  '木桌':'Trestle table','神灯':'Genie lamp','龙卷风':'Tornado','比基尼上衣':'Bikini top','芦笋':'Asparagus','独角兽头像':'Unicorn head','洋蓟':'Artichoke','马镫':'Stirrup','蝉':'Cicada',
  '弓':'Bow','水晶球':'Crystal ball','西兰花':'Broccoli','狐狸脸':'Fox face','星环行星':'Ringed planet','卷轴':'Scroll','幽灵':'Ghost','国际象棋·象':'Chess bishop','巫师帽':'Wizard hat',
  '烟斗':'Smoking pipe','电脑鼠标':'Computer mouse','开瓶器':'Bottle opener','三角三明治':'Triangle sandwich','芜菁':'Turnip','壁虎':'Gecko','降落伞':'Parachute','刺猬':'Hedgehog','短裤':'Shorts',
  '火焰':'Flame','登山扣':'Carabiner','萨克斯管':'Saxophone','西瓜片':'Watermelon slice','电推剪':'Hair clipper','柠檬':'Lemon','乒乓球拍':'Table tennis bat','井号':'Hashtag','鹿角':'Antler',
  '薯条':'French fries','公文包':'Briefcase','仙人掌':'Cactus','齿轮':'Cogwheel','救生圈':'Lifebuoy','核桃':'Walnut','吊牌':'Price tag','遥控器':'Remote control','＆ 符号':'Ampersand',
  '排箫':'Pan flute','问号':'Question mark','牛油果':'Avocado','麦芬蛋糕':'Muffin','听诊器':'Stethoscope','U盘':'USB drive','百褶裙':'Pleated skirt','拖鞋':'Slipper','皮搋子':'Plunger',
  '披萨滚刀':'Pizza cutter','字母 A':'Letter A','蛋糕卷':'Swiss roll','饺子':'Dumpling','腋拐':'Crutch','毛毛虫':'Caterpillar','胶囊':'Capsule','螺旋桨':'Propeller','麦穗':'Wheat ear',
  '洒水壶':'Watering can','海豚':'Dolphin','草莓':'Strawberry','汉堡':'Hamburger','电视机':'Television','学士帽':'Graduation cap','卷纸':'Toilet paper roll','圆规':'Compass','红绿灯':'Traffic light',
  '冲浪板':'Surfboard','橡皮擦':'Eraser','苍蝇拍':'Fly swatter','无限符号':'Infinity symbol','水滴':'Water drop','鳐鱼':'Stingray','缝纫机':'Sewing machine','图钉':'Thumbtack','烧瓶':'Flask',
  '黑胶唱片':'Vinyl record','箭头':'Arrow','高音谱号':'Treble clef','骰子':'Die','大蒜':'Garlic','高尔夫球钉':'Golf tee','巧克力':'Chocolate bar','嘴唇':'Lips','衣架':'Clothes hanger',
  '手铐':'Handcuffs','煎蛋':'Fried egg','鸟笼':'Birdcage','飞碟':'Flying saucer','电池':'Battery','电话听筒':'Telephone receiver','水母':'Jellyfish','披萨':'Pizza slice','眼睛':'Eye',
  '爪印':'Paw print','直尺':'Ruler','棒棒糖':'Lollipop','海马':'Seahorse','注射器':'Syringe','花生':'Peanut','宝剑':'Sword','刮刀':'Squeegee','橄榄球':'Football',
  '柑橘切片':'Citrus wedge','鸭子':'Duck','打蛋器':'Whisk','铁砧':'Anvil','滚筒刷':'Paint roller','耳朵':'Ear','螺钉':'Screw','纽扣':'Button','三角旗':'Pennant',
'钳子':'Pliers','擀面杖':'Rolling pin','拼图块':'Jigsaw piece','竖琴':'Harp','挂锁':'Padlock','帐篷':'Tent','订书机':'Stapler','胶带卷':'Adhesive tape','印章':'Rubber stamp',
'剃须刀':'Safety razor','包子':'Steamed bun','火柴':'Matchstick','拉链':'Zipper','国际象棋马':'Chess knight','望远镜':'Telescope','滑板':'Skateboard','安抚奶嘴':'Pacifier','虾':'Shrimp',
'平底锅':'Frying pan','多米诺骨牌':'Domino','头戴式耳机':'Headphones','领带':'Necktie','顶针':'Thimble','扫帚':'Broom','音叉':'Tuning fork','漏斗':'Funnel','蜂蜜棒':'Honey dipper',
'扳手':'Wrench','糖果':'Candy','番茄':'Tomato','磁铁':'Magnet','安全别针':'Safety pin','螺旋开瓶器':'Corkscrew','热气球':'Hot-air balloon','棒球棒':'Baseball bat','贝壳':'Seashell',
 '海豹':'Seal','游戏摇杆':'Arcade joystick','沙锤':'Maraca','拳头':'Fist','彩虹':'Rainbow','邮票':'Postage stamp','吊灯':'Pendant light','鸡腿':'Chicken drumstick','数字 4':'Number 4',
 '爱心':'Heart','城堡':'Castle','手电筒':'Flashlight','温度计':'Thermometer','樱桃':'Cherries','班卓琴':'Banjo',
 '手铲':'Trowel','手锯':'Hand saw','牛角面包':'Croissant','话筒':'Microphone',
  '手表':'Watch','蜡烛':'Candle','梯子':'Ladder','扇子':'Fan','弹弓':'Slingshot','画笔':'Paintbrush','铃铛':'Bell','信封':'Envelope','龙蛋':'Dragon egg','叉子':'Fork','国际象棋兵':'Chess pawn','相机':'Camera','鲸鱼':'Whale','蝙蝠':'Bat','纸飞机':'Paper airplane','瓶子':'Bottle','烟雾':'Smoke','钥匙':'Key','耙子':'Rake','砍刀':'Machete','葫芦':'Gourd','铁罐':'Tin can','手杖':'Cane','书本':'Book','小猫':'Kitten','冰淇淋':'Ice cream','山竹':'Mangosteen','萝卜':'Carrot','小刀':'Knife','羽毛':'Feather','香蕉':'Banana','手枪':'Pistol','钢笔':'Fountain pen','玩偶':'Doll','山形画框':'Mountain picture','元宝':'Gold ingot','痒痒挠':'Back scratcher','牛奶':'Milk carton','乌龟':'Turtle','晴天娃娃':'Weather doll','花簪':'Flower hairpin','橡果':'Acorn','衬衫':'Shirt','风筝':'Kite','量角器':'Protractor','灯泡':'Light bulb','哨子':'Whistle','帆船':'Sailboat','火箭':'Rocket','牙刷':'Toothbrush','羽毛扇':'Feather fan','梳子':'Comb','曲棍球杆':'Hockey stick','猫':'Cat','冰棒':'Ice pop','圆框眼镜':'Round glasses','美工刀':'Utility knife','腕表':'Wristwatch','桃子':'Peach','吐司':'Toast','蝴蝶':'Butterfly','勺子':'Spoon','调色盘':'Palette','雨伞':'Umbrella','蜗牛':'Snail','鱼':'Fish','骨头':'Bone','剪刀':'Scissors','口琴':'Harmonica','胡萝卜':'Carrot','锯子':'Saw','松果':'Pine cone','牙齿':'Tooth','路锥':'Traffic cone','蘑菇':'Mushroom','领结':'Bow tie','麦克风':'Microphone','沙漏':'Hourglass','熨斗':'Iron','小铲子':'Trowel','园艺铲':'Trowel','铲子':'Trowel','钻石':'Diamond','牛角包':'Croissant','高脚杯':'Goblet','线轴':'Thread spool','回形针':'Paperclip','八分音符':'Eighth note','袜子':'Sock','海星':'Starfish','电源插头':'Electric plug','创可贴':'Bandage','螺丝刀':'Screwdriver','回旋镖':'Boomerang','号角':'Horn','梨':'Pear','手风琴':'Accordion','放大镜':'Magnifying glass','木槌':'Mallet','束口袋':'Drawstring pouch','窗户':'Window','吹风机':'Hair dryer','小胡子':'Moustache','双筒望远镜':'Binoculars','辣椒':'Chilli pepper','钉子':'Nail','雨靴':'Rain boot'
  , '镰刀':'Sickle','盾牌':'Shield','咖啡豆':'Coffee bean','安全帽':'Hard hat','奶酪':'Cheese','对话气泡':'Speech bubble','鱼钩':'Fishing hook','花瓶':'Vase','牙膏':'Toothpaste'
};
export const labelOf=target=>target.translations?.[language]?.label??inLanguage(language,target.label,nouns[target.label]||target.labelEn||target.label,nounsJa[target.label]);
const intros={
  "076":"A wind-carved valley curls like an ear. A small expedition listens as hanging stone chimes join the stream and the wind.",
  "077":"Gardeners guide a passing shower through a suspended channel to a thirsty flower bed.",
  "078":"The stone spirits slip into a hot bath, and their heavy tub begins to float.",
  "079":"An old coat has become an inn. Moth travelers follow its stitched walkways to the light in the pocket.",
  "080":"Bakers knead thunderclouds into dough. The pastries still crackle on their trays fresh from the oven.",
  "081":"A giant deer wades through the stream, ferrying people and cargo through the valley on its antlers.",
  "082":"A stone window casts a flowing shadow. Two menders stretch it out and sew in a little window for the sunlight.",
  "083":"After the rain, a mouse family loads their belongings onto a big leaf and pulls it around the puddles.",
  "084":"A ticklish crescent moon leans against the clinic while a little dentist fits its new tooth.",
  "085":"A crosswind lifts the market awnings. Milo and the stallholders scramble to secure the stalls and their wares.",
  "088":"An ocean curves down from the sky as a waterfall, carrying a little boat toward a doorway on a floating island.",
  "089":"In a moonlit courtyard, seed pods open and winged seeds drift past roots and stone railings, setting off into the night.",
  "090":"Dream windows float above a sleeping giant. A window mender climbs a ladder to give its dream a new view.",
  "091":"A thunderbird brings a strand of lightning to its great nest, where its chicks reach up to greet the glowing building material.",
  "092":"Milo waits with a pack animal beside a stone bridge, letting the flock cross the mountain stream first.",
  "093":"A little dragon sneezes a cloud of flowers and leaves across the garden while a ceramic companion holds up a pot to catch them.",
  "094":"A raincloud is stretched across a great embroidery hoop. A mender stitches its tear while a ceramic helper catches the dripping rain.",
  "095":"Moonlight pours from a domed sluice into stepped channels as its keepers turn the controls and collect the flowing light.",
  "096":"A cloudwhale stretches out in a towering bath while ceramic attendants scrub between the stone pillars and steam lifts away its old clouds.",
  "097":"A giant cicada shell has become a woodland theatre. Curtains part inside its hollow body as tiny performers take the stage.",
  "098":"Terraced saltfields glow inside an underground crystal cavern. Workers gather starlit salt beside the channels and load their little carts.",
  "099":"In a woodland clearing, stone companions swing their arms and legs and gather for a lively dance.",
  "087":"A traveler folds a whole mountain like an accordion, while a ceramic companion helps pack its streams and paths into a suitcase.",
  "086":"Two ceramic companions hang the freshly washed night sky on a line and catch dripping starlight in a basin.",

  '075':'A woven bridge has tied itself in a knot above the gorge. Travelers and their ceramic companions pull from both banks to loosen it. Search the ropes, cliffs and luggage for nine hidden shapes.',
  '074':'In the glass workshop, a fire salamander blows a spray of glass flowers while a moth apprentice catches a new bud on a cloth. Search the stems, tools and workshop for nine hidden shapes.',
  '073':'A pond hangs from the ceiling of a stone hall, its lily roots trailing in midair. Below, two ceramic companions fish from the steps. Look among the ripples, roots and stonework for nine hidden shapes.',
  '072':'On a stone terrace, two keepers and a ceramic companion roll up the sunset to reveal the stars. Look among the clouds, the great roller and the steps for nine hidden shapes.',
  '071':'Freshly washed dream blankets hang above the rooftops. As they billow, waves and castles rise from their folds. Look along the fabric, roof tiles and clotheslines for nine hidden shapes.',
  '070':'At dawn, an old stone bridge lifts one of its piers for a long stretch. A traveler and a ceramic companion wait on the riverbank. Find nine hidden shapes among the carved stones, leaves, ripples and folds of cloth.',
  '069':'In an open-air dock, the moon turns to reveal a terraced garden. A gardener gathers trailing vines, a ceramic helper patrols the curved bridge, and another steadies the axle. Find nine hidden shapes among the craters, plants, timber and stone steps.',
  '068':'Floating raindrops become a waterslide, a swing and stepping stones as three friends play beside a pond. Find nine hidden shapes among the splashes, leaves, wooden posts, ropes and clothing.',
  '067':'A wooden door opens onto a vertical sea. A manta ray swims into the dry stone hall, where a ceramic keeper pauses with a tray of tea. Find nine hidden shapes among the curtains, railings, stone steps, ornaments and sea life.',
  '066':'Beneath a stone arcade, a dragon opens wide while a ceramic dentist checks its teeth from a wooden scaffold. A helper waits with a basin of water. Find nine hidden shapes among the scales, fabric, stone steps, herbs and timber.',
  '065':'In a magical clockmaker’s courtyard, two ceramic helpers wind the breeze into a giant spring machine. Find nine hidden shapes among the timber, fabric, metal joints, tools and gaps in the paving.',
  '064':'On two floating islands facing opposite ways, ceramic helpers harvest pears across a curved rope bridge. Find nine hidden shapes among the leaves, baskets, clothing, rocky cliffs and bridge.',
  '063':'A magical loom weaves water into a long cloth that spills from its rollers as a river. Two ceramic helpers tend the loom and collect the flowing water. Find nine hidden shapes among the timbers, fabric, spools, plants and ropes.',
  '062':'The receding tide reveals a stone path to the island market. Milo leads a pack animal past the fish stalls. Find nine hidden shapes among boat planks, a cloak, seaweed, net floats and coiled ropes.',
  '061':'As a huge spring dragon relaxes in the terraced hot pools, tiny attendants pour water and carry towels. Find nine hidden shapes among the bamboo leaves, scales, rocks, roots and bathing tools.',
  '060':'At a mountain pass after the rain, cloaks dry beneath the inn’s eaves. A traveler accepts a warm drink, a craftsman repairs a pack saddle, and a child points toward the clearing mountains. Find nine hidden shapes among the timbers, clothing, luggage and stone steps.',
  '059':'In an ancient reading hall, the staircase has wandered away from its place and winds between tall stone columns. A ceramic helper hurries after it with a stack of books. Find nine hidden shapes among the pages, railings, columns and clothing.',
  '058':"In an old post house, a traveler opens a large trunk on a cart. A night sky filled with the moon and stars rises from it, while a ceramic helper reaches for a drifting corner. Find nine hidden shapes among the clothing, parcels, lamps and stone steps.",
  '057':"At a wooden pier above the clouds, a traveler raises his fishing rod and hooks a floating island with a stone doorway and a great tree. A little stone helper steadies him from behind. Find nine hidden shapes among the clothing, wooden supports, rock faces and island greenery.",
  '056':"In a stone fermentation room, one ceramic helper struggles to hold down a huge crock lid while another pulls the dough at the table. The rainbow dough keeps rising, arching over the room and spilling onto a wooden table. Find nine hidden shapes among the ropes, jars, wooden supports and tools.",
  '055':"In the season storeroom, a stone golem pulls open a drawer, but Winter is still tucked under the blanket. Find nine hidden shapes among the wooden cabinet, clothing, icy antlers and tools.",
  '054':'In a sunny laundry courtyard, an elf and a ceramic helper look up at their shadows, taking a leisurely break on the clothesline. Find nine hidden shapes among the stone arches, washing line, clothing and tools.',
  '053':'Two stone golems roll up a waterfall like a carpet, revealing the steps to an ancient doorway. A little fish still swims inside the rolled water. Find nine hidden shapes among the arches, water, ropes and tools.',
  '052':'In an old hatchery, tiny winged stars fly out of a giant egg. An elf chases them with a net while a little helper hurries over with a blanket. Find nine hidden shapes among the stone arches, baskets, cloth folds and tools.',
  '051':'In an open clock tower, a repairer pulls a drive belt to wind up a floating storm while a ceramic helper catches the rain in a basin. Find nine hidden shapes among the stone arches, machinery, cloth folds and tools.',
  '050':'After the moon tide ebbs, a great ship rests among the rooftops of a little harbor. Residents climb aboard along wooden walkways, sweep up stardust and collect moon crystals in a ceramic basin. Find nine hidden shapes among the sails, hull, ropes and harbor buildings.',
  '049':'On a sunny terrace, a long-eared ceramic resident clips a cat shadow to the line while a little stone spirit wrings out a soft shadow beside the washbasin. Find nine hidden shapes among the laundry equipment, clothing, plants and baskets.',
  '048':'A magical door in a repair workshop opens onto the sea, letting the tide spill across the threshold. A craftsperson sweeps the water aside, a little golem pours from a cup atop a stool, and a cat takes refuge on the workbench. Find nine hidden shapes among the doors, tools, clothing and water.',
  '047':'A giant snail carries a little castle along a mountain path. Residents wave goodbye and carry their luggage while a golem assistant raises the wooden bridge. Find nine hidden shapes among the towers, balcony, clothing and mountain plants.',
  '046':'A traveler visits the cloud shop beneath the arches to borrow a little rain cloud. The shopkeeper hands it over while a tiny assistant catches the drips in a basin. Find nine hidden shapes among the brass pipes, clothing, wooden cabinets and stone steps.',
  '045':'A dragon rests on a cushioned outdoor treatment table for a loose tooth. A golem operates the hoist while a rabbit assistant prepares a rinse. Find nine hidden shapes among the hoist, cushions, clothing and stonework.',
  '044':'On an autumn afternoon, a squirrel turns the press in a hillside printshop. Fresh botanical prints hang across the terrace while an assistant carries a new sheet up the stone steps. Find nine hidden shapes among the wooden frames, tools, paper and plants.',
  '043':'In an old furnace room, silvery molten ore pours from a suspended copper pot into a ceramic mold, forming snow crystals that rise toward the dome. A golem turns the mold while a craftsperson tends the warm furnace. Find nine hidden shapes among the furnace, hoist, clothing and tools.',
  '042':'Cascading waterfalls flow past ancient stone steps and doorways. A boat carries luggage across the water as a traveler heads toward a room behind the falls. Find nine hidden shapes among the ripples, stone walls, railings and bags.',
  '041':'In an ancient open-air theatre, a little golem waves its baton as brass horns send out colorful ribbons of echo. An assistant adjusts the pipes nearby. Find nine hidden shapes among the ribbons, clothing, stone steps and stage props.',
  '040':'A giant sleeps peacefully as a hill. Smoke rises from the little inn on top, while a traveler follows wooden steps toward a cup of hot tea. Find nine hidden shapes among the roofs, clothing, rocks and greenery.',
  '039':'A sun lamp hangs from a golden crane inside a stone tower. Two little golems replace its wick and deliver spare supplies. Find nine hidden shapes among the lamp, crane, stone walls and handcart.',
  '038':'An open giant book becomes paper mountains and rivers. Two travelers follow its page stairs and bridges toward a distant castle. Find nine hidden shapes among the pages, peaks, luggage and bridges.',
  '037':'In a stone workshop, a golem turns the valve to pour a ring of tide into glass bottles. Find nine hidden shapes among the water, pipes, stone walls and workbenches.',
  '036':'An ancient magical station is still running: floating steps lead to a circular portal while a porter golem holds onto drifting luggage. Find nine hidden shapes among the columns, suspended stairs, garments and luggage.',
  '035':'A long-eared elf mends a ribbon of starlight on a wooden loom among giant trees while a little fox catches the falling sparks in a bowl. Find nine hidden shapes among the treetops, loom, garments and roots.',
  '034':'A forest sprite brushes a thundercloud with a giant comb while an otter catches the rain in a clay jar among the branches. Find nine hidden shapes among the treetops, vines, ropes and cloth.',
  '033':'Water rises from a pool among the roots into a floating flower while forest sprites gather moondew beside a gentle water creature. Find nine hidden shapes among the petals, stream, roots and shore.',
  '032':'A leaf-sailed ferry docks among giant trees while travelers tuck clouds back into their baskets and a stone beast naps below. Find nine hidden shapes among the trees, ferry, dock and clouds.',
  '031':'A rabbit family works together at a rooftop dye workshop while a breeze lifts long cloth. Find nine hidden shapes among the chimney, wooden racks, dye vats and rooftop.',
  '030':'A sea otter makes shell instruments in a seaside workshop while a pelican seriously tries a conch shell. Find nine hidden shapes among the awning, chimes, tools and beach.',
  '029':'A hedgehog family sets up a yellow tent beside the lake, with tea and a campfire ready for the evening. Find nine hidden shapes among the branches, tent, backpacks and fallen leaves.',
  '028':'A squirrel reaches for ripe grapes while a rabbit brings the harvest cart. Find nine hidden shapes among the vines, leaves, ladder and vineyard.',
  '027':'A mole runs a little parcel station beneath the roots while a mouse helper hands over an oversized package. Find nine hidden shapes among the roots, shelves, workbench and cart.',
  '026':'A badger repairs a little sailboat by the river while a mouse holds a sail that is too large. Find nine hidden shapes among the hull, supports, toolbox and ropes along the shore.',
  '025':'A raccoon hangs a wind-filled sheet in a sunny outdoor laundry yard. Find nine hidden shapes among the drying racks, fabrics, wash basin and laundry basket.',
  '024':'A capybara gardener patiently tends seedlings in a bright greenhouse while a little bird watches from a wheelbarrow. Find nine hidden shapes among the plants, timber, basins and cloth.',
  '023':'An owl clockmaker and a sleepy mouse assistant repair clocks in a cozy workshop. Find nine hidden shapes among the wooden cases, mechanisms, cloth and open supports.',
  '022':'A penguin offers a tall scoop of ice cream to an otter while a little crab joins the seaside commotion. Find nine hidden shapes among the cart, canopy, basket and beach clothes.',
  '021':'In a leafy garden, a grandfather puts on a tiny puppet show for two children. A fox knight and a friendly dragon meet on the little stage. Find nine hidden shapes among the theatre, props and garden.',
  '020':'The rain has stopped. A hedgehog stationmaster helps a rabbit traveler lift a large suitcase onto a little cart, while a small rabbit leans from the carriage and a snail traveler climbs the ramp. Find nine hidden shapes among the platform, train and rain-washed plants.',
  '019':'The wind lifts the picnic cloth toward the trees as three people hold the table steady and a dog watches a napkin caught in the branches. Find nine hidden shapes among the cloth, branches and grass.',
  '018':'Beaver keeps the river mill turning as water rushes beneath the wooden wheel. Nine hidden shapes are tucked among the tools, timbers and riverbank.',
'017':'A lion settles in for a trim beneath the trees while the rabbit barber and a tiny helper keep busy. Find nine hidden shapes among the mane, cape and tools.',
'016':'Hippo hangs a giant sheet, a little bird brings clothespins, and a frog carries the laundry. Find nine hidden shapes among the fabric, branches and riverside.',
'015':'A traveler hurries to catch the mountain cable car with a tall plant, while the station keeper holds the door. Find nine hidden shapes among the treetops, cabins and highland platform.',
'014':'Bear stirs the jam, Fox brings fruit, and Dormouse sneaks a taste. Look among the jars, cloths and paving stones for nine hidden shapes.',
'013':'Cloth tails flutter as the children mend their big kite. Follow the tools, wooden frames and grass to find nine little secrets.',
'001':'Sunlight reaches the vegetable beds and the little secrets between the leaves. Take your eyes for a gentle walk through the garden.',
'002':'Sea breezes pass the windows and waves reach the shore. The lighthouse watches the distance; six little things are hiding nearby.',
'003':'Follow the mountain path to a small forest station. Ten familiar shapes are waiting among wood, leaves and stone.',
'004':'Between sand, stone walls and palm leaves, time has left more than one kind of shape. Follow the archaeologists and find nine hidden objects.',
'005':'The lanterns are lit and the alley comes alive. Nine shapes are tucked into sleeves, hairstyles, rooftops and market stalls.',
'006':'Climb the stone steps before the stars appear. A telescope, pine trees and a backpack hold nine surprises for attentive eyes.',
'007':'An elevated road curves through a sunlit city. Eight objects borrow the outlines of trees, buildings and cars. Look again to find them.',
'008':'Letters bring stories from far away while the river passes a quiet doorway. Find nine little secrets as you wait for a reply.',
'009':'One enormous pumpkin turns autumn into a tiny world. Follow its curves, gaps and leaves to uncover nine hidden gifts.',
'010':'The film has not started, but night has arrived. Explore the rooftop and find eight surprises in its unexpected outlines.',
'011':'Clay turns between the potters’ hands as afternoon light falls on the paving. Nine objects have changed direction or become part of something else.',
'012':'Pages turn softly as the library drifts downstream. Join the otter’s journey and add nine discoveries to today’s reading.'};
export const introOf=issue=>issue.translations?.[language]?.intro??inLanguage(language,issue.intro,intros[issue.id],introsJa[issue.id]);
export function clueOf(target,issue){return target.translations?.[language]?.clue??clueInLanguage(target,issue,language);}
function clueInLanguage(target,issue,lang){
 const b=target.bounds,x=(b[0]+b[2])/2/issue.width,y=(b[1]+b[3])/2/issue.height;
 return inLanguage(lang,`看看画面${y<1/3?'上方':y<2/3?'中部':'下方'}${x<1/3?'偏左':x>2/3?'偏右':''}，试着转动脑海里的形状。`,`Look in the ${y<1/3?'upper':y<2/3?'middle':'lower'} ${x<1/3?'left':x>2/3?'right':'center'} of the picture. Try rotating the shape in your mind.`,`画面の${y<1/3?'上の方':y<2/3?'中央あたり':'下の方'}${x<1/3?'、左寄り':x>2/3?'、右寄り':''}を見てみましょう。頭の中で形を回してみてください。`);
}
// The release feed uses the same wording as the website, without a DOM or a
// mutable language switch during publication.
export function releaseTranslations(issue){
 const issueCopy={},targetCopy={};
 for(const lang of ['zh','en','ja']){
  issueCopy[lang]={title:inLanguage(lang,issue.title,titlesEn[issue.id]??issue.english.replace(/^THE /,'').toLowerCase().replace(/\b\w/g,c=>c.toUpperCase()).replace(/^(Didido|Milo|Poko)\b/,s=>s.toUpperCase()),titlesJa[issue.id]),intro:inLanguage(lang,issue.intro,intros[issue.id]??issue.intro,introsJa[issue.id]),...issue.translations?.[lang]};
  for(const target of issue.targets){
   targetCopy[target.id]??={};
   targetCopy[target.id][lang]={label:inLanguage(lang,target.label,nouns[target.label]||target.labelEn||target.label,nounsJa[target.label]),clue:clueInLanguage(target,issue,lang),...target.translations?.[lang]};
  }
 }
 return {issue:issueCopy,targets:targetCopy};
}
const copy={
creationNote:["本项目 99% 的素材、创意实现、艺术创作和代码均由 Codex 完成。", "Codex created 99% of this project’s assets, creative execution, artwork, and code."],
clearRecords:['清除记录','Clear records'],clearTitle:['清除游玩记录','Clear play records'],clearDescription:['清除当前浏览器中的进度、提示、计时和个人最佳。语言、声音设置及在线累计统计保留。','Clear progress, hints, time and personal bests saved in this browser. Language, sound settings and online totals stay.'],clearCurrent:['清除本期','Clear this issue'],clearAll:['清除全部期数','Clear every issue'],clearCancel:['取消','Cancel'],
skip:['跳到找物游戏','Skip to the game'],mast:['FindPuzzle · 独立找物杂志','FindPuzzle · A hidden-object journal'],archiveLink:['往期书架','The collection'],coverKicker:['换个眼光，看见日常','THE ART OF NOTICING'],coverDescription:['放慢一点，让目光在画里散个步。每一页，都有值得停留的小世界。','Slow down. Take your eyes for a walk. There is a small world worth noticing on every page.'],enter:['开始寻找 · 含音乐','Start exploring · with music'],closer:['再靠近一点。','LOOK A LITTLE CLOSER.'],ticket:['好奇心入场券','CURIOSITY PASS'],ticker:['有些惊喜，要再看一眼。　·　让好奇心，有处可去。　·　有些惊喜，要再看一眼。','LESS SCROLLING, MORE SEEING.　·　A LITTLE CURIOSITY GOES A LONG WAY.　·　LOOK AGAIN.'],editor:['编者的话','EDITOR’S NOTE'],editorTitle:['熟悉的地方，藏着另一种形状。','Familiar places. Unfamiliar shapes.'],collection:['往期书架','THE COLLECTION'],collectionTitle:['挑一个世界，进去走走。','Pick a world. Step inside.'],swipe:['左右滑动，挑选一期','Swipe to choose an issue'],prev:['上一期','Previous issue'],next:['下一期','Next issue'],shelf:['返回书架','Back to the collection'],found:['已发现','FOUND'],time:['观察时间','TIME EXPLORING'],track:['选曲','Track'],defaultTrack:['默认 · Echoes','Default · Echoes'],volume:['音量','Volume'],color:['彩色','Color'],line:['线稿','Line art'],fit:['全景','Fit'],canvasTip:['点击发现 · 放大细看 · 拖动探索','Tap to find · Zoom in · Drag to explore'],gestures:['滚轮 / 双指缩放，拖动查看细节。键盘：＋ − 缩放，方向键移动，H 提示。','Scroll / pinch to zoom. Drag to explore. Keyboard: + − to zoom, arrows to move, H for a hint.'],findTitle:['寻找清单','FIND THESE'],findIntro:['记住形状，不必拘泥于方向。点选一件藏品，再获取提示。','Remember the shape, not its direction. Select an object if you would like a hint.'],autoSave:['进度自动保存','Progress saved automatically'],restart:['重新寻找','Start again'],finished:['全部发现','EVERY LITTLE THING, FOUND.'],completeTitle:['原来，你都看见了。','You saw it all.'],share:['复制本期链接','Copy issue link'],footerLine:['让好奇心，有处可去。','A home for your curiosity.'],footerNote:['一本可以玩的独立找物杂志','An independent journal you can play'],credits:['授权与署名','Credits & licenses'],resetTitle:['重新寻找这一期？','Explore this issue again?'],resetCopy:['本期进度与本次计时会清空，个人最佳成绩保留。','This attempt’s progress and timer will reset. Your personal best stays.'],cancel:['继续当前进度','Keep exploring'],confirm:['重新开始','Start again'],loading:['画面加载中…','Loading the picture…'],pause:['已暂停','Paused']
};
function renderTicker(){
 const ticker=document.querySelector('.ticker');if(!ticker)return;
 const phrases=tr(...copy.ticker,copyJa.ticker).split('·').map(s=>s.trim()).filter(Boolean);
 const track=document.createElement('div');track.className='ticker-track';
 for(let repeat=0;repeat<2;repeat++){
  const group=document.createElement('div');group.className='ticker-group';
  for(const phrase of phrases){const item=document.createElement('span');item.className='ticker-item';const text=document.createElement('span');text.textContent=phrase;item.append(text);group.append(item);}
  track.append(group);
 }
 ticker.replaceChildren(track);
}
export function applyLanguage(){
 document.documentElement.lang=language==='zh'?'zh-CN':language;
 renderTicker();
 document.title=tr('NoobEye · FindPuzzle — 找物解谜','NoobEye · FindPuzzle — A hidden-object journal','NoobEye · FindPuzzle — もの探しマガジン');
 document.querySelectorAll('[data-i18n]').forEach(el=>{const pair=copy[el.dataset.i18n];if(pair)el.textContent=tr(...pair,copyJa[el.dataset.i18n]);});
 const headline=document.getElementById('cover-title');if(headline)headline.innerHTML=tr('日常，<br>另有<span class="outlined">发现。</span>','Look again.<br><span class="outlined">Find wonder.</span>','いつもの景色に、<br><span class="outlined">新しい発見。</span>');
 const toggle=document.getElementById('language-toggle');if(toggle){toggle.value=language;toggle.setAttribute('aria-label',tr('语言','Language','言語'));}
 const vp=document.getElementById('viewport');if(vp){vp.dataset.loading=tr(...copy.loading,copyJa.loading);vp.setAttribute('aria-label',tr('点击藏品，拖动画面移动，加减键缩放，H 获取提示。','Click hidden objects. Drag to pan, + and − to zoom, H for a hint.','隠れたものをクリック。ドラッグで移動、＋と−で拡大縮小、Hでヒント。'));}
 for(const[id,zh,en,ja]of[['zoom-in','放大','Zoom in','拡大'],['zoom-out','缩小','Zoom out','縮小'],['music-volume','背景音乐音量','Music volume','音楽の音量']])document.getElementById(id)?.setAttribute('aria-label',tr(zh,en,ja));
}
export function setupLanguage(){
 const control=document.getElementById('language-toggle');if(control)control.innerHTML='<option value="zh">中文</option><option value="en">English</option><option value="ja">日本語</option>';
 applyLanguage();control?.addEventListener('change',e=>{if(!['zh','en','ja'].includes(e.target.value))return;language=e.target.value;try{localStorage.setItem(KEY,language);}catch{}applyLanguage();window.dispatchEvent(new Event('noobeye-language'));});
}

Object.assign(nouns,{'章鱼':'Octopus','飞艇':'Airship','握寿司':'Sushi','蜘蛛':'Spider','Wi-Fi':'Wi-Fi','企鹅':'Penguin','海螺':'Conch','小鼓':'Drum','三叉戟':'Trident'});

Object.assign(nouns,{"钢笔尖": "Fountain pen nib", "板球拍": "Cricket bat", "马蹄铁": "Horseshoe", "纸鹤": "Origami crane", "魔毯": "Magic carpet", "研钵与杵": "Mortar and pestle", "杏仁": "Almond", "数字 3": "Number 3", "百分号": "Percent sign"});

Object.assign(nouns,{"郁金香": "Tulip", "里拉琴": "Lyre", "棺木": "Coffin", "低音谱号": "Bass clef", "风向袋": "Windsock", "竹笋": "Bamboo shoot", "国际象棋国王": "Chess king", "三角铁": "Triangle", "和平标志": "Peace symbol"});

Object.assign(nouns,{"青蛙": "Frog", "奶酪刨": "Cheese grater", "弩": "Crossbow", "鹦鹉螺壳": "Nautilus shell", "机器人头像": "Robot head", "龙虾": "Lobster", "小地精": "Gnome", "小丑帽": "Jester hat", "鹤嘴镐": "Pickaxe"});

Object.assign(nouns,{"镊子": "Tweezers", "葡萄": "Grapes", "王冠": "Crown", "银杏叶": "Ginkgo leaf", "试管": "Test tube", "变色龙": "Chameleon", "纸船": "Paper boat", "长柄汤勺": "Ladle", "纸风车": "Pinwheel"});

Object.assign(nouns,{"猫头鹰脸": "Owl face", "小号": "Trumpet", "手掌": "Hand", "独轮车": "Wheelbarrow", "钉头锤": "Mace", "金字塔": "Pyramid", "蜜蜂": "Bee", "生命之符": "Ankh", "滴管": "Dropper"});

Object.assign(nouns,{"蜂巢": "Beehive", "木琴": "Xylophone", "鲨鱼牙齿": "Shark tooth", "奶酪": "Cheese", "手镜": "Hand mirror", "剪刀": "Scissors", "发梳": "Comb", "宝石项链": "Gem necklace", "许愿骨": "Wishbone"});

Object.assign(nouns,{"小老鼠": "Mouse", "信箱": "Mailbox", "拳击手套": "Boxing glove", "蚱蜢": "Grasshopper", "沙漏": "Hourglass", "卷蕨": "Fiddlehead fern", "开瓶器": "Bottle opener", "游泳脚蹼": "Swim fin", "单片眼镜": "Monocle"});

Object.assign(nouns,{"石榴": "Pomegranate", "手锯": "Handsaw", "海象": "Walrus", "火炮": "Cannon", "八角": "Star anise", "蜗牛": "Snail", "流苏圆帽": "Fez", "船桨": "Oar", "木槌": "Mallet"});

Object.assign(nouns,{"圆规": "Drawing compass", "豌豆荚": "Peapod", "潜望镜": "Periscope", "轮滑鞋": "Roller skate", "棉签": "Cotton swab", "收拢的雨伞": "Closed umbrella", "捕鼠夹": "Mousetrap", "陀螺": "Spinning top", "培根": "Bacon"});

Object.assign(nouns,{"羽翼": "Wing", "问号": "Question mark", "飞蛾": "Moth", "三枝烛台": "Three-arm candelabrum", "钢笔": "Fountain pen", "银杏叶": "Ginkgo leaf", "弹弓": "Slingshot", "击剑面罩": "Fencing mask", "＆ 符号": "Ampersand"});

Object.assign(nouns,{"奶酪块": "Cheese wedge", "雪花": "Snowflake", "咖啡豆": "Coffee bean", "长面包": "Baguette", "茶包": "Tea bag", "锅铲": "Spatula", "安全别针": "Safety pin", "锁眼": "Keyhole", "旅行箱": "Suitcase"});

Object.assign(nouns,{"鲨鱼": "Shark", "回形针": "Paperclip", "高脚杯": "Goblet", "指甲刀": "Nail clipper", "蝴蝶": "Butterfly", "感叹号": "Exclamation mark", "扫帚": "Broom", "创可贴": "Bandage", "蜈蚣": "Centipede"});

Object.assign(nouns,{"鲸尾": "Whale tail", "六分仪": "Sextant", "潜水头盔": "Diving helmet", "背带": "Suspenders", "鲎": "Horseshoe crab", "锚": "Anchor", "胡椒磨": "Pepper mill", "日晷": "Sundial", "胶带座": "Tape dispenser"});

Object.assign(nouns,{"睡眠眼罩": "Sleep mask", "龙卷风": "Tornado", "响板": "Castanets", "彩虹": "Rainbow", "理发店转灯": "Barber pole", "海盗帽": "Pirate hat", "捕蝶网": "Butterfly net", "灭火器": "Fire extinguisher", "温度计": "Thermometer"});

Object.assign(nouns,{"提灯": "Lantern", "π": "Pi", "DNA 双螺旋": "DNA double helix", "围兜": "Bib", "飞碟": "Flying saucer", "弯月": "Crescent moon", "甜椒": "Bell pepper", "潜水脚蹼": "Diving fin", "人造卫星": "Satellite"});

Object.assign(nouns,{"贻贝": "Mussel", "人字拖": "Flip-flop", "簸箕": "Dustpan", "河豚": "Pufferfish", "鱼叉": "Harpoon", "字母 N": "Letter N", "弹簧": "Coil spring", "耳机": "Headphones", "鲨鱼背鳍": "Shark fin"});

Object.assign(nouns,{"遮阳帽": "Sunhat", "杂耍棒": "Juggling club", "鸡尾酒杯": "Cocktail glass", "鸟屋": "Birdhouse", "拐杖糖": "Candy cane", "麦穗": "Wheat ear", "钢笔尖": "Pen nib", "不等号": "Not-equal sign", "蜡笔": "Crayon"});

Object.assign(nouns,{"油桶": "Jerrycan", "马卡龙": "Macaron", "国际象棋·后": "Chess queen", "灭烛罩": "Candle snuffer", "叉骨": "Wishbone", "除号": "Division sign", "T骨牛排": "T-bone steak", "水平尺": "Spirit level", "冰壶": "Curling stone"});

Object.assign(nouns,{"意式方饺": "Ravioli", "字母 J": "Letter J", "台阶": "Staircase", "鱼漂": "Fishing float", "Ω": "Omega", "字母 B": "Letter B", "奶酪刨": "Cheese slicer", "犀牛": "Rhinoceros", "纸帽": "Paper hat"});

Object.assign(nouns,{"椰子": "Coconut", "珊瑚枝": "Coral branch", "字母 K": "Letter K", "铅垂锤": "Plumb bob", "龙翼": "Dragon wing", "海饼": "Sand dollar", "盾牌": "Shield", "王字": "Chinese character 王", "马蹄莲": "Calla lily"});

Object.assign(nouns,{"纸飞机": "Paper airplane", "叶子": "Leaf", "字母 M": "Letter M", "月亮炸弹": "Moon bomb", "爱心": "Heart", "钥匙": "Key", "奖杯": "Trophy", "香蕉": "Banana", "汉字“山”": "Chinese character 山"});

Object.assign(nouns,{"闪电": "Lightning bolt", "兔子头像": "Rabbit head"});

Object.assign(nouns,{"三角尺": "Set square", "棋兵": "Chess pawn", "独木舟": "Canoe"});

Object.assign(nouns,{"眼镜": "Eyeglasses", "蜻蜓": "Dragonfly"});

Object.assign(nouns,{"菠萝": "Pineapple", "旗帜": "Flag"});

Object.assign(nouns,{"口哨": "Whistle", "马蹄磁铁": "Horseshoe magnet", "猫脸": "Cat face", "油漆刷": "Paintbrush", "罐头盒": "Tin can"});

Object.assign(nouns,{"钥匙孔": "Keyhole", "连指手套": "Mitten", "高顶礼帽": "Top hat", "石箭头": "Arrowhead"});

Object.assign(nouns,{"数字6": "Number 6"});

Object.assign(nouns,{"书": "Book", "铅笔": "Pencil", "厨师帽": "Chef hat"});

Object.assign(nouns,{"卷胡须": "Moustache", "玻璃瓶": "Glass bottle", "折扇": "Folding fan"});

Object.assign(nouns,{"逆流的三只蝌蚪": "Three upstream tadpoles", "双翼种子": "Winged seed pair", "双环行星": "Double-ringed planet", "阶梯拼块": "Stepped tile", "单脚跳的蘑菇": "One-legged hopping mushroom", "侧卷的火焰": "Side-curled flame", "螺旋魔杖": "Spiral wand", "四孔短笛": "Four-hole flute"});

Object.assign(nouns,{"指纹": "Fingerprint", "打盹的三头鸟": "Dozing three-headed bird", "侧身的蝴蝶": "Butterfly in profile", "扭纹面包圈": "Twisted bread ring", "火炬": "Torch", "三叶螺旋桨": "Three-bladed propeller", "小乌贼": "Little squid"});

Object.assign(nouns,{"双头蛇": "Two-headed snake", "战斧": "Battle axe", "长叶的音符": "Leafy musical note", "鸢形盾": "Kite shield"});

Object.assign(nouns,{"扇贝": "Scallop shell", "长袍小仙子": "Fairy in a robe", "惊讶的脸": "Surprised face", "巧克力板": "Chocolate bar"});

Object.assign(nouns,{"展翼凤凰": "Phoenix with spread wings", "蜷起的大虾": "Curled prawn", "仰起头的天鹅": "Swan with raised head"});

Object.assign(nouns,{"马蹄形磁铁": "Horseshoe magnet", "振翅的蜂鸟": "Hummingbird in flight", "羽毛球": "Shuttlecock", "跃起的海豚": "Leaping dolphin", "手套": "Glove"});

Object.assign(nouns,{"一对樱桃": "Pair of cherries", "保龄球瓶": "Bowling pin", "蝠鲼": "Manta ray", "一双芭蕾舞鞋": "Pair of ballet slippers", "踮脚的舞者": "Dancer on tiptoe"});

Object.assign(nouns,{"带翼的钥匙": "Winged key", "弯刀": "Scimitar", "四芒星": "Four-pointed star"});

Object.assign(nouns,{"土星": "Saturn", "悬挂式滑翔翼": "Hang glider", "摆尾的蝌蚪": "Tadpole", "弧背梳": "Comb", "黄油松饼叠": "Stack of pancakes", "蜷睡的小熊": "Sleeping bear", "收拢翅膀的鹦鹉": "Parrot", "椒盐卷饼": "Pretzel", "攀爬的壁虎": "Gecko", "招手的小幽灵": "Waving ghost", "象脸": "Elephant face", "卷尾龙": "Coiled dragon", "月亮车": "Crescent cart", "字母 H": "Letter h", "船锚": "Anchor", "飞行背包": "Winged satchel", "瓢虫": "Ladybug", "棋子（兵）": "Chess pawn", "卷尾变色龙": "Chameleon", "举手的树精": "Dancing sprig sprite", "独角鲸": "Narwhal", "长袜": "Stocking", "天使翅膀": "Angel wing", "心形": "Heart", "火苗": "Flame", "面包片": "Bread slice", "侧脸": "Face profile", "包纸糖果": "Wrapped sweet", "气球": "Balloon", "漏勺": "Slotted spoon", "蜷起的毛毛虫": "Curled caterpillar", "缝衣针": "Sewing needle", "汤匙": "Spoon", "扇贝壳": "Scallop shell", "臼齿": "Molar tooth", "垂坠耳环": "Drop earring", "月纹卷轴": "Magic scroll", "双环扳手": "Ring spanner", "四叶风轮": "Pinwheel", "双首卷尾兽": "Two headed curl tailed creature", "睡舱旅人": "Sleeping pod traveller", "错身双鱼": "Two fish swimming past each other", "托星长尾鸟": "Long-tailed bird holding a star", "指尖托籽": "Hand balancing a seed", "小飞碟": "Flying saucer"});
Object.assign(nouns,{'算盘':'Abacus','尖帽老巫师':'Wizard in a pointed hat','锤头鲨':'Hammerhead shark'});

Object.assign(nouns,{"旅行蜗牛": "Traveling snail", "喷发的火山": "Erupting volcano", "花肚蛙": "Flower-bellied frog", "流星": "Shooting star", "叶裙舞者": "Leaf-skirt dancer", "带环行星": "Ringed planet", "汤勺": "Soup spoon", "华夫饼": "Waffle", "字母 Y": "Letter Y", "皇冠": "Crown", "蚂蚁": "Ant", "蝌蚪": "Tadpole", "圆顶帽": "Bowler hat", "骑行头盔": "Cycling helmet", "伸头的海龟": "Turtle peeking out", "睡帽": "Nightcap", "蜂鸟": "Hummingbird", "蜷睡的狐狸": "Sleeping fox", "胶卷": "Film roll", "扭结饼": "Pretzel", "卷着触腕的鱿鱼": "Squid with curled tentacles", "蜷睡的小兔": "Sleeping rabbit", "萨克斯": "Saxophone", "双头波纹蛇": "Two-headed wavy snake", "躺着的月牙": "Reclining crescent moon", "独眼茶杯": "One-eyed teacup", "云舟睡猫": "Cat asleep in a cloud boat", "双帆船": "Two-sailed boat", "弯烟囱汽船": "Steamboat with a curved funnel", "可颂": "Croissant", "飞翔的翼龙": "Flying pterosaur", "蒜头": "Garlic bulb", "蕨叶": "Fern frond", "人脸侧影": "Face in profile", "弯角号": "Curved horn", "潜水艇": "Submarine", "弯腿长裤": "Bent-leg trousers", "一叠松饼": "Stack of pancakes", "螳螂": "Praying mantis", "象头": "Elephant head", "蝾螈": "Salamander", "生姜": "Ginger", "龙虾钳": "Lobster claw", "鸢尾纹章": "Fleur-de-lis", "马蹄莲花苞": "Calla lily bud"});
