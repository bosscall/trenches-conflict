(()=>{
const lang=document.documentElement.lang.slice(0,2);
const t={
games:['Games','Игры'],world:['World archive · 中文','Мир · 中文'],news:['Patch notes','Новости'],get:['Download Conflict','Скачать «Конфликт»'],
lead:['The gods rule Nevada.\nSome fight for them. Others fight to end their reign.','Боги правят Невадой.\nОдни сражаются за них. Другие хотят положить конец их власти.'],
explore:['Explore the world · 中文','Мир игры · 中文'],wall:['Wheatfield · Live wallpaper','Пшеничное поле · Живые обои'],status:['Free download · Windows 64-bit','Бесплатно · Windows 64 бит'],
conflict:['TFE: Conflict','TFE: Конфликт'],cintro:['Command your soldier from above. Fight alongside your team for every inch of Nevada.','Управляйте бойцом с высоты. Сражайтесь за каждый клочок Невады вместе с командой.'],download:['Download','Скачать'],wiki:['Player Wiki','Вики'],maps:['Map atlas','Карты'],
dev:['In development · Real-time strategy','В разработке · Стратегия в реальном времени'],army:['TFE: Nexus Core','TFE: Ядро Нексуса'],nintro:['Before the World Coalition was formed, Nexus Core began its war to unite Nevada under Forbes.','До создания мировой коалиции Ядро Нексуса под командованием Форбса начало войну за объединение Невады.'],
factions:['Factions','Фракции'],units:['Units','Бойцы'],vehicles:['Vehicles','Техника'],story:['Story','Сюжет'],context:['From the Creator and the gods to A.A.H.W., Nexus Core and the Silicon Nest. The full archive is in Chinese.','От Создателя и богов до A.A.H.W., Ядра Нексуса и Кремниевого улья. Полный архив доступен на китайском языке.'],gods:['The gods','Боги'],sides:['Three factions','Три фракции'],roster:['Units and heroes','Войска и герои'],plot:['Story · Spoilers','Сюжет · Спойлеры'],official:['The Final End · Official site','The Final End · Официальный сайт']};
if(lang==='en'||lang==='ru'){
 const k=lang==='ru'?1:0;
 document.title=t.official[k]+' · MADNESS:TFE';
 document.querySelector('h1').textContent='The Final End';
 document.querySelector('meta[name="description"]').content=t.cintro[k]+' '+t.context[k];
 document.querySelectorAll('[data-key]').forEach(el=>el.innerText=t[el.dataset.key][k]);
 document.querySelector('.nexus .meta').append(' · 中文');
}
document.querySelectorAll('a[href*=".html"]').forEach(a=>{const u=new URL(a.href);u.searchParams.set('lang',lang);a.href=u.href});
})();
