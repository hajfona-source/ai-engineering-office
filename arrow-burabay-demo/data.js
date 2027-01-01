/* Published winter rates: Arrow Burabay Instagram, 16 Nov 2026.
   Demonstration only; the property must confirm all terms and inventory. */
window.ARROW = {
  phone: '77052427487',
  source: 'https://www.instagram.com/arrow_burabay/p/Dfzf_2eDAeX/',
  menuSource: 'https://www.instagram.com/stories/highlights/18029742758416721/',
  map: 'https://2gis.kz/kokshetau/firm/70000001061831903',
  base: 'https://hajfona-source.github.io/ai-engineering-office/arrow-burabay-demo/',
  winter: {from:'2026-12-01', through:'2027-02-28'},
  homes: [
    {id:'mini',name:'Мини А-Фрейм',en:'Mini A-frame',base:2,weekday:15000,saturday:20000,breakfast:false,description:'Компактный формат для спокойного отдыха вдвоём.',tag:'Уютный минимум'},
    {id:'square',name:'Квадрат',en:'Square cabin',base:2,weekday:30000,saturday:40000,breakfast:true,description:'Отдельный домик для неспешных вечеров и отдыха в лесу.',tag:'Завтрак включён'},
    {id:'aframe',name:'Большой А-Фрейм',en:'A-frame',base:2,weekday:35000,saturday:45000,breakfast:true,description:'Треугольная архитектура и атмосфера загородного отдыха.',tag:'Завтрак включён'},
    {id:'barn',name:'Big Barn House',en:'Barn house',base:4,weekday:70000,saturday:90000,breakfast:true,description:'Просторный вариант для семейной поездки или компании.',tag:'На 4 гостей'}
  ],
  spa:[
   {id:'none', name:'Без банных услуг',price:0},
   {id:'sauna',name:'Баня • 2 часа',price:20000},
   {id:'tub',name:'Чан • 1 час',price:20000},
   {id:'combo',name:'Баня + чан • 2 часа',price:40000}
  ],
  menu:[
   ['soups','Первые блюда','Окрошка',2300],['soups','Первые блюда','Борщ',2600],['soups','Первые блюда','Солянка',2800],['soups','Первые блюда','Пельмени с бульоном',2600],
   ['hot','Горячее','Бефстроганов',2700],['hot','Горячее','Курица по-азиатски',2900],['hot','Горячее','Мясо по-тайски',2900],['hot','Горячее','Плов',2800],['hot','Горячее','Лагман классический',2900],['hot','Горячее','Лагман жареный',3100],
   ['sides','Гарниры и закуски','Рис припущенный',1100],['sides','Гарниры и закуски','Картофель фри',1400],['sides','Гарниры и закуски','Картофельное пюре',1200],['sides','Гарниры и закуски','Овощи на гриле',1700],['sides','Гарниры и закуски','Наггетсы',1900],
   ['salads','Салаты','Греческий',2900],['salads','Салаты','Цезарь с курицей',3100],['salads','Салаты','Малибу',2700],['salads','Салаты','Свежий',2500],
   ['pizza','Пицца','Маргарита',3300],['pizza','Пицца','Пепперони',3400],['pizza','Пицца','Пицца с курицей',3400],['pizza','Пицца','4 сезона',3700],
   ['extras','Соусы и хлеб','Сметана',500],['extras','Соусы и хлеб','Кетчуп',500],['extras','Соусы и хлеб','Лепёшка',400],['extras','Соусы и хлеб','Хлебная корзина',500]
  ].map((x,i)=>({id:'dish-'+i,category:x[0],categoryName:x[1],name:x[2],price:x[3]}))
};
window.fmt = n => new Intl.NumberFormat('ru-RU',{maximumFractionDigits:0}).format(n)+' ₸';
window.waLink = text => 'https://wa.me/'+ARROW.phone+'?text='+encodeURIComponent(text);
window.localDate = () => {const p=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Almaty',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date());const get=t=>p.find(x=>x.type===t).value;return get('year')+'-'+get('month')+'-'+get('day');};
window.addDays = (s,n) => {let d=new Date(s+'T00:00:00Z');d.setUTCDate(d.getUTCDate()+n);return d.toISOString().slice(0,10);};
window.dateLabel = s => new Intl.DateTimeFormat('ru-RU',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'}).format(new Date(s+'T00:00:00Z'));
window.quoteStay = (home,start,end,extra=0) => {
  if(!home || !/^\d{4}-\d{2}-\d{2}$/.test(start)||!/^\d{4}-\d{2}-\d{2}$/.test(end)||end<=start)return null;
  const diff=(Date.parse(end+'T00:00:00Z')-Date.parse(start+'T00:00:00Z'))/86400000;
  if(!Number.isInteger(diff)||diff<1||diff>60)return null;
  let base=0,week=0,sat=0,unknown=false;
  for(let i=0;i<diff;i++){const day=addDays(start,i);if(day<ARROW.winter.from||day>ARROW.winter.through)unknown=true;const isSat=new Date(day+'T00:00:00Z').getUTCDay()===6;isSat?sat++:week++;base+=isSat?home.saturday:home.weekday;}
  return {nights:diff,base:unknown?null:base,week,sat,unknown,extra:10000*extra*diff};
};
