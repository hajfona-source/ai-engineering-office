'use strict';
const $=id=>document.getElementById(id);
const homes=ARROW.homes;
const palettes=[['#d1d5bd','#6a8a78','#694a35','#bc905c'],['#c9d3ca','#8da090','#4c5247','#cca771'],['#b2c8c6','#5f8278','#6a4e3d','#d5ac6b'],['#d6c9af','#81937a','#5c5143','#daaf71']];
function cabinArt(i){
 const [sky,forest,roof,wood]=palettes[i],a=i===0||i===2,large=i===3;
 let trees='';
 for(let x=8;x<320;x+=31){let h=48+(x*7%53),y=131+(x*5%11);trees+='<path d="M'+x+' '+(y-h)+'l-19 39h8l-15 24h11l-13 17h56l-13-17h11l-15-24h8z" fill="'+forest+'" opacity=".78"/>';}
 let structure=a?
 '<path d="M83 150L160 32L237 150Z" fill="'+roof+'" stroke="#2e4038" stroke-width="7"/><path d="M101 144L160 54L219 144Z" fill="'+wood+'"/><path d="M125 143L160 87L195 143Z" fill="#f3ce82" stroke="#3f4b3c" stroke-width="3"/><path d="M160 88v56M137 119h46" stroke="#534b3d" stroke-width="3"/>':
 '<path d="M'+(large?45:76)+' 72H'+(large?275:244)+'V148H'+(large?45:76)+'Z" fill="'+wood+'"/><path d="M'+(large?38:68)+' 79L'+(large?72:98)+' 48H'+(large?262:230)+'L'+(large?285:251)+' 79Z" fill="'+roof+'"/><rect x="'+(large?70:100)+'" y="93" rx="2" width="54" height="47" fill="#f4d48c" stroke="#3c5144" stroke-width="4"/><rect x="169" y="89" width="35" height="59" fill="#5c563e"/><rect x="175" y="95" width="23" height="30" fill="#d7ddb5"/>'+(large?'<rect x="221" y="93" width="34" height="47" fill="#f2d48e" stroke="#3c5144" stroke-width="4"/>':'');
 return '<svg role="img" aria-label="Условная иллюстрация типа домика" viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg"><rect width="320" height="180" fill="'+sky+'"/><circle cx="268" cy="41" r="18" fill="#f3e7c1"/><path d="M0 99L60 45 123 94 186 41 254 96 320 61V160H0z" fill="'+forest+'" opacity=".4"/>'+trees+'<path d="M0 151Q90 139 160 153T320 149V180H0Z" fill="#e7e3d3"/><ellipse cx="162" cy="157" rx="110" ry="9" fill="#78887b" opacity=".45"/>'+structure+'<path d="M63 152H258M78 158H245M96 164H229" stroke="#7b7763" stroke-width="3" stroke-linecap="round"/></svg>';
}
$('homes-list').innerHTML=homes.map((h,i)=>'<article class="home-card"><div class="pic">'+cabinArt(i)+'<span class="badge">'+h.tag+'</span><small>Иллюстрация</small></div><div class="home-body"><span class="tiny">'+h.en+' · '+h.base+' гостя</span><h3>'+h.name+'</h3><p>'+h.description+'</p><div class="rate"><strong>'+fmt(h.weekday)+'</strong><small>вс–пт / ночь</small></div><div class="hint">Суббота '+fmt(h.saturday)+'</div><button class="button secondary choose-home" data-home="'+h.id+'">Выбрать домик ↗</button></div></article>').join('');
$('home').innerHTML=homes.map(h=>'<option value="'+h.id+'">'+h.name+' · от '+fmt(h.weekday)+'</option>').join('');
$('spa').innerHTML=ARROW.spa.map(x=>'<option value="'+x.id+'">'+x.name+(x.price?' · '+fmt(x.price):'')+'</option>').join('');
$('home').value='square';
const today=localDate(); $('arrival').min=today; $('arrival').value=addDays(today,1); $('departure').min=addDays($('arrival').value,1); $('departure').value=addDays($('arrival').value,1);
function val(id){return $(id).value.trim();} function num(id){const n=Number($(id).value);return Number.isInteger(n)&&n>=0?n:0;}
function getSelection(){
 const h=homes.find(x=>x.id===val('home'))||homes[0],s=ARROW.spa.find(x=>x.id===val('spa'))||ARROW.spa[0],start=val('arrival'),end=val('departure'),adults=num('adults'),kids=num('children'),extra=num('extra'),ps=num('ps'),quote=quoteStay(h,start,end,extra);
 const services=s.price+ps*3000,unknownServices=[];if($('karaoke').checked)unknownServices.push('Караоке');if($('pc').checked)unknownServices.push('Компьютерный клуб');if($('transfer').checked)unknownServices.push('Трансфер');if($('extras').checked)unknownServices.push('Дополнительные развлечения');
 const extrasPending=extra>0||adults+kids>h.base||kids>0, hasUnpriced=extrasPending||unknownServices.length>0;
 const total=quote&&!quote.unknown?quote.base+services:null;
 return {h,s,start,end,adults,kids,extra,ps,quote,services,unknownServices,total,extrasPending,hasUnpriced};
}
function line(k,v){return '<div class="summary-line"><span>'+k+'</span><b>'+v+'</b></div>';}
function message(sel){
 const {h,s,start,end,adults,kids,extra,ps,quote,unknownServices,total,hasUnpriced}=sel;
 const out=['Здравствуйте! 😊 Хотим отдохнуть у вас в Arrow Burabay.', '', '🏡 Домик: '+h.name];
 if(start&&end&&quote)out.push('📅 Заезд: '+dateLabel(start),'📅 Выезд: '+dateLabel(end)+' ('+quote.nights+' ноч.)');
 else out.push('📅 Даты: уточним');
 out.push('👥 Взрослых: '+adults+', детей: '+kids);
 if(kids&&val('ages'))out.push('Возраст детей: '+val('ages'));
 if(extra)out.push('Доп. места: '+extra+' (уточнить цену и доступность)');
 const list=[];if(s.price)list.push(s.name+' — '+fmt(s.price));if(val('spa-time')&&s.price)list.push('Желаемое время: '+val('spa-time'));if(ps)list.push('PS5: '+ps+' ч — '+fmt(ps*3000));list.push(...unknownServices.map(x=>x+' (уточнить стоимость)'));
 out.push('🎯 Доп. услуги: '+(list.length?list.join('; '):'не требуются'));
 out.push('💰 Предварительно'+(hasUnpriced?' (без услуг/мест по запросу)':'')+': '+(total===null?'уточнить тариф':fmt(total)));
 out.push('Имя: '+(val('name')||'—'),'Телефон: '+(val('phone')||'—'));
 if(val('comment'))out.push('Пожелания: '+val('comment'));
 out.push('', 'Подскажите, пожалуйста, свободен ли домик на эти даты и какую предоплату нужно внести? Спасибо!');
 return out.join('\n');
}
function render(){
 const x=getSelection(); $('ages-wrap').classList.toggle('hide',!x.kids);
 $('summary-home').textContent=x.h.name;
 $('summary-dates').textContent=x.quote?dateLabel(x.start)+' — '+dateLabel(x.end)+' · '+x.quote.nights+' ноч.':'Выберите корректные даты (до 60 ночей)';
 let rows='';
 if(x.quote){rows+=line('Проживание',x.quote.unknown?'По запросу':fmt(x.quote.base));if(!x.quote.unknown){if(x.quote.week)rows+=line('Вс–Пт · '+x.quote.week+' ноч.',fmt(x.h.weekday));if(x.quote.sat)rows+=line('Суббота · '+x.quote.sat+' ноч.',fmt(x.h.saturday));}}
 if(x.s.price)rows+=line(x.s.name,fmt(x.s.price));
 if(x.ps)rows+=line('PS5 · '+x.ps+' ч',fmt(x.ps*3000));
 if(x.extra)rows+=line('Доп. места · '+x.extra,'Уточнить');
 x.unknownServices.forEach(n=>rows+=line(n,'По запросу'));
 rows+=line('Завтрак',x.h.breakfast?'Включён для тарифа':'Не указан в тарифе');
 $('breakdown').innerHTML=rows;
 $('total').textContent=x.total===null?'По запросу':fmt(x.total);
 let notes=['Наличие и окончательную стоимость подтверждает администратор.'];
 if(x.quote?.unknown)notes.push('Тариф известен только на декабрь–февраль; для выбранных дат запросим цену.');
 if(x.extrasPending)notes.push('Размещение детей, дополнительных гостей и стоимость мест согласуются отдельно. Допместа не входят в рассчитанную сумму.');
 if(x.unknownServices.length)notes.push('Услуги по запросу не входят в предварительную сумму.');
 if(x.quote&&!x.quote.unknown)notes.push('Праздничные и акционные тарифы могут отличаться.');
 $('quote-note').textContent=notes.join(' '); $('booking-preview').textContent=message(x);
}
$('arrival').addEventListener('change',()=>{if(val('arrival')){const min=addDays(val('arrival'),1);$('departure').min=min;if(!val('departure')||val('departure')<min)$('departure').value=min;}render();});
$('booking-form').addEventListener('input',render);
$('booking-form').addEventListener('change',render);
document.querySelectorAll('.choose-home').forEach(b=>b.addEventListener('click',()=>{$('home').value=b.dataset.home;const chosen=homes.find(h=>h.id===b.dataset.home);$('adults').value=chosen.base;render();$('booking').scrollIntoView({behavior:'smooth',block:'start'});}));
$('booking-form').addEventListener('submit',e=>{e.preventDefault();const x=getSelection(),phone=val('phone').replace(/\D/g,'');if(!x.quote||x.start<today||x.adults<1||!val('name')||phone.length<10||phone.length>15){$('form-error').textContent='Проверьте даты, число гостей, имя и номер телефона.';return;}$('form-error').textContent='';window.location.href=waLink(message(x));});
render();
