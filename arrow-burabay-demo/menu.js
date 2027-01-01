'use strict';
const $=id=>document.getElementById(id), items=ARROW.menu, cats=[...new Map(items.map(x=>[x.category,x.categoryName])).entries()];
const cart=new Map();let category='all';
$('filters').innerHTML=[['all','Всё меню'],...cats].map(([id,label])=>'<button class="chip'+(id==='all'?' active':'')+'" type="button" data-cat="'+id+'">'+label+'</button>').join('');
function money(){let subtotal=0,count=0;for(const [id,q] of cart){const x=items.find(i=>i.id===id);if(x){subtotal+=x.price*q;count+=q;}}return{subtotal,fee:Math.round(subtotal*.1),total:subtotal+Math.round(subtotal*.1),count};}
function qtyControl(x){const q=cart.get(x.id)||0;return q?'<div class="quantity" aria-label="Количество: '+x.name+'"><button type="button" data-dec="'+x.id+'" aria-label="Убрать '+x.name+'">−</button><span>'+q+'</span><button type="button" data-add="'+x.id+'" aria-label="Добавить '+x.name+'">+</button></div>':'<button type="button" class="plus" data-add="'+x.id+'" aria-label="Добавить '+x.name+'">+</button>';}
function renderMenu(){
 const q=$('search').value.trim().toLocaleLowerCase('ru'),parts=[];
 for(const [id,label] of cats){if(category!=='all'&&category!==id)continue;const visible=items.filter(x=>x.category===id&&x.name.toLocaleLowerCase('ru').includes(q));if(!visible.length)continue;parts.push('<section class="menu-section"><h2>'+label+'</h2><div class="dish-list">'+visible.map(x=>'<article class="dish"><div><div class="name">'+x.name+'</div><div class="price">'+fmt(x.price)+'</div></div>'+qtyControl(x)+'</article>').join('')+'</div></section>');}
 $('menu-content').innerHTML=parts.join('')||'<p class="empty">Не нашли такое блюдо. Попробуйте другой запрос.</p>';
}
function message(){
 const x=money(),lines=['Здравствуйте! 😊 Хотим сделать заказ в кафе Arrow Burabay.','','🍽️ Заказ:'];
 for(const [id,n] of cart){const i=items.find(x=>x.id===id);if(i)lines.push('• '+i.name+' × '+n);}
 lines.push('','Имя: '+($('order-name').value.trim()||'—'),'Получение: '+$('order-type').value);
 if($('order-type').value.startsWith('В домик'))lines.push('Домик: '+($('room').value.trim()||'уточним'));
 if($('order-comment').value.trim())lines.push('Комментарий: '+$('order-comment').value.trim());
 lines.push('','Подтвердите, пожалуйста, наличие блюд, стоимость и время приготовления. Спасибо!');
 return lines.join('\n');
}
function refreshCart(){
 const x=money();$('cart-list').innerHTML=x.count?[...cart].map(([id,n])=>{const i=items.find(k=>k.id===id);return '<div class="cart-line"><div><b>'+i.name+'</b><div class="price">'+fmt(i.price*n)+'</div></div>'+qtyControl(i)+'</div>';}).join(''):'<p class="empty">Добавьте блюдо из меню.</p>';
 $('subtotal').textContent=fmt(x.subtotal);$('service-fee').textContent=fmt(x.fee);$('cart-total').textContent=fmt(x.total);
 $('order-send').disabled=!x.count;$('mobile-cart').classList.toggle('hide',!x.count);$('cart-count').textContent='Корзина · '+x.count+' шт';$('mobile-total').textContent=fmt(x.total);
 $('room-wrap').classList.toggle('hide',!$('order-type').value.startsWith('В домик'));
 $('order-preview').textContent=message();
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-add],[data-dec]');if(!b)return;const id=b.dataset.add||b.dataset.dec;if(!items.some(x=>x.id===id))return;const q=Math.min(50,Math.max(0,(cart.get(id)||0)+(b.dataset.add?1:-1)));q?cart.set(id,q):cart.delete(id);renderMenu();refreshCart();});
$('filters').addEventListener('click',e=>{const b=e.target.closest('[data-cat]');if(!b)return;category=b.dataset.cat;document.querySelectorAll('.chip[data-cat]').forEach(x=>x.classList.toggle('active',x.dataset.cat===category));renderMenu();});
$('search').addEventListener('input',renderMenu);$('order-form').addEventListener('input',refreshCart);$('order-form').addEventListener('change',refreshCart);
$('order-form').addEventListener('submit',e=>{e.preventDefault();if(!money().count||!$('order-name').value.trim()){ $('order-error').textContent='Добавьте блюдо и укажите имя.';return;}if($('order-type').value.startsWith('В домик')&&!$('room').value.trim()){$('order-error').textContent='Укажите номер или название домика.';return;} $('order-error').textContent='';window.location.href=waLink(message());});
$('print-qr').addEventListener('click',()=>window.print());renderMenu();refreshCart();
