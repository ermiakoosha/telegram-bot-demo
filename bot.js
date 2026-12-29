// Telegram bot demo. Everything here is sample data.
(()=>{
let L='en',at='home',S;
const start=()=>({ad3:null,no2:false,joined:false,type:null,day:null});S=start();
const T=(en,fa)=>L==='en'?en:fa;
const B=(en,fa,to,fn)=>({t:T(en,fa),to,fn});
const home=()=>[B('🔙 Dashboard','🔙 پنل همکاری','home')];
const days=[['Saturday','شنبه',2,'۲'],['Sunday','یکشنبه',5,'۵'],['Monday','دوشنبه',6,'۶'],['Tuesday','سه‌شنبه',0,'۰'],['Wednesday','چهارشنبه',4,'۴']];
const when=()=>{const d=days[S.day??0];return T(`${d[0]}, 18:00`,`${d[1]}، ساعت ۱۸:۰۰`)};
const kind=()=>S.type==='now'?T('⚡️ Urgent','⚡️ فوری'):T('🆓 Free slot','🆓 رایگان (داخل بازه)');
const cost=()=>S.type==='now'?T('100,000 tomans','۱۰۰٬۰۰۰ تومان'):T('free, from your quota','رایگان، با سهمیه');
const time=()=>S.type==='now'?T('first chance after approval','نخستین فرصت پس از تأیید'):when();
const post=()=>T('📷 The spring photo walk is open!\nSign up by the end of the month.','📷 ثبت‌نام عکس‌گردی بهاره آغاز شد!\nمهلت ثبت‌نام: پایان ماه');
const V={
home:()=>({h:T(`🤝 <b>My partnership dashboard</b>
🏛 Sample Photography Club: ✅ active
🏅 Level 3, silver partner
✨ 120 points (80 to level 4)

<b>What you can post</b>
🆓 Free slots: ${S.ad3&&S.type!=='now'?0:1} of 2 left this week
⚡️ Urgent: paid

🔎 In review: ${(S.no2?0:1)+(S.ad3==='review'?1:0)} | ⏳ Queued: 1 | ✅ Published: ${S.ad3==='live'?1:0}
⚖️ Exchange balance: 🔵 1 in credit`,
`🤝 <b>داشبورد همکاری من</b>
🏛 انجمن عکاسی نمونه: ✅ فعال
🏅 سطح ۳، همکار نقره‌ای
✨ ۱۲۰ امتیاز (۸۰ امتیاز تا سطح ۴)

<b>امکانات آگهی</b>
🆓 رایگان (داخل بازه): ${S.ad3&&S.type!=='now'?'۰':'۱'} از ۲ این هفته
⚡️ فوری: با پرداخت

🔎 در بررسی: ${'۰۱۲'[(S.no2?0:1)+(S.ad3==='review'?1:0)]} | ⏳ در صف: ۱ | ✅ منتشرشده: ${S.ad3==='live'?'۱':'۰'}
⚖️ تراز تبادل: 🔵 ۱ واحد اعتبار مثبت`),
k:[[B('➕ New ad','➕ آگهی جدید','new')],[B('📋 My ads','📋 آگهی‌های من','my'),B('📅 Open slots','📅 نوبت‌های خالی','cal')],[B('📣 Campaigns','📣 کمپین‌ها','camp'),B('⚖️ Balance','⚖️ تراز تبادل','bal')],[B('🏅 Level and points','🏅 سطح و امتیاز','lvl'),B('🙋 Appeals','🙋 اعتراض و بازبینی','app')],[B('📜 Rules','📜 قوانین','rules')]]}),
new:()=>S.ad3?({h:T('⚠️ You already have an ad in progress in this demo. Start again to post another.','⚠️ در این نمونه یک آگهی ثبت کرده‌اید. برای آگهی تازه، از نو شروع کنید.'),k:[[B('📢 See ad #3','📢 مشاهدهٔ آگهی #۳','ad3')],home()]}):({h:T(`➕ <b>New ad</b>

Please send the post you want to advertise:
• <b>Forward it from your channel</b> to keep your channel’s name and links.
• <b>Send it here</b> as text, or up to 3 photos with a caption.`,`➕ <b>آگهی جدید</b>

لطفاً پست آگهی را ارسال کنید:
• <b>فوروارد پست از کانال خود:</b> پست با نام کانال شما و همهٔ لینک‌ها منتشر می‌شود.
• <b>ارسال مستقیم در این گفتگو:</b> متن، یا ۱ تا ۳ عکس همراه با متن در کپشن.`),k:[[B('📜 Content rules','📜 قوانین محتوا','rules')],[B('🔙 Cancel','🔙 انصراف','home')]],bar:B('Send the sample post','ارسال پست نمونه','type')}),
type:()=>({me:post(),h:T(`✅ Post received.

📢 <b>Ad #3</b>
Please choose how to publish it:
🆓 <b>Free slot:</b> the first opening is Saturday, 18:00
⚡️ <b>Urgent</b> (after approval): 100,000 tomans`,`✅ پست دریافت شد.

📢 <b>آگهی #۳</b>
لطفاً نوع انتشار را انتخاب کنید:
🆓 <b>داخل بازه:</b> اولین نوبت خالی شنبه، ساعت ۱۸:۰۰
⚡️ <b>فوری</b> (پس از تأیید): ۱۰۰٬۰۰۰ تومان`),k:[[B('🚀 Free, first open slot','🚀 رایگان، اولین نوبت خالی','review',()=>{S.type='free';S.day=0})],[B('📅 Free, choose the day','📅 رایگان، انتخاب روز','pick')],[B('⚡️ Urgent','⚡️ فوری','review',()=>{S.type='now'})],[B('🔙 Cancel','🔙 انصراف','home')]]}),
pick:()=>({h:T('📅 Please choose a day:\n🟢 has room | 🔴 full','📅 لطفاً روز انتشار را انتخاب کنید:\n🟢 جای خالی دارد | 🔴 پر'),k:[...days.map((d,i)=>[d[2]?B(`🟢 ${d[0]} • ${d[2]} open`,`🟢 ${d[1]} • ${d[3]} خالی`,'review',()=>{S.type='free';S.day=i}):{t:T(`🔴 ${d[0]} • full`,`🔴 ${d[1]} • پر`),say:T('This day is full. Please choose another.','این روز پر است. لطفاً روز دیگری انتخاب کنید.')}]),[B('🔙 Back','🔙 بازگشت','type')]]}),
review:()=>({h:T(`🧾 <b>Final check, ad #3</b>

Type: ${kind()}
Goes out: ${time()}
Cost: <b>${cost()}</b>

🔎 We review every ad before it goes out${S.type==='now'?'. You pay only after approval.':', and your slot is held while you wait.'}`,`🧾 <b>مرور نهایی آگهی #۳</b>

نوع: ${kind()}
زمان انتشار: ${time()}
هزینه: <b>${cost()}</b>

🔎 آگهی پس از ثبت بررسی می‌شود${S.type==='now'?'. هزینه فقط پس از تأیید دریافت می‌شود.':' و نوبت شما تا اعلام نتیجه محفوظ است.'}`),k:[[B('✅ Submit for review','✅ ثبت و ارسال برای بررسی','sent',()=>{S.ad3='review'})],[B('🔙 Back','🔙 بازگشت','type')]]}),
sent:()=>({h:T(`✅ <b>Ad #3 is in review.</b>
${kind()}
🕒 ${time()}

You’ll get the result here. Please keep your original message until the ad goes out.`,`✅ <b>آگهی #۳ برای بررسی ارسال شد.</b>
${kind()}
🕒 ${time()}

نتیجه از طریق همین بات اعلام می‌شود. لطفاً تا زمان انتشار، پیام اصلی را حذف نکنید.`),k:[[B('📋 Details or cancel','📋 جزئیات یا لغو','ad3')],home()],bar:B('Skip ahead to publishing','رفتن به لحظهٔ انتشار','live',()=>{S.ad3='live'})}),
live:()=>({chan:post(),h:T('✅ Your ad #3 is live in the channel.','✅ آگهی #۳ شما در کانال منتشر شد.'),k:[[B('📋 My ads','📋 آگهی‌های من','my')],home()]}),
my:()=>({h:T(`📋 <b>My ads</b>`,`📋 <b>آگهی‌های من</b>`),k:[...(S.ad3?[[B(`${S.ad3==='live'?'✅':'🔎'} #3 The spring photo walk…`,`${S.ad3==='live'?'✅':'🔎'} #۳ ثبت‌نام عکس‌گردی…`,'ad3')]]:[]),...(S.no2?[]:[[B('🔎 #2 Portrait workshop…','🔎 #۲ کارگاه پرتره…','ad2')]]),[B('⏳ #1 Student photo zine…','⏳ #۱ نشریهٔ عکس دانشجویی…','ad1')],home()]}),
ad1:()=>({h:T('📢 <b>Ad #1</b>: ⏳ queued\nStudent photo zine\n\nType: 🆓 Free slot\n🕒 Goes out: Sunday, 18:00','📢 <b>آگهی #۱</b>: ⏳ در صف انتشار\nنشریهٔ عکس دانشجویی\n\nنوع: 🆓 رایگان (داخل بازه)\n🕒 زمان انتشار: یکشنبه، ساعت ۱۸:۰۰'),k:[[B('🔙 My ads','🔙 آگهی‌های من','my')]]}),
ad2:()=>({h:T('📢 <b>Ad #2</b>: 🔎 in review\nPortrait workshop\n\nType: ⚡️ Urgent\n💰 Cost: 100,000 tomans (not paid)','📢 <b>آگهی #۲</b>: 🔎 در انتظار بررسی\nکارگاه پرتره\n\nنوع: ⚡️ فوری\n💰 هزینه: ۱۰۰٬۰۰۰ تومان (پرداخت‌نشده)'),k:[[B('🚫 Cancel the ad','🚫 لغو آگهی','cx2')],[B('🔙 My ads','🔙 آگهی‌های من','my')]]}),
ad3:()=>({h:T(`📢 <b>Ad #3</b>: ${S.ad3==='live'?'✅ published':'🔎 in review'}
The spring photo walk

Type: ${kind()}
🕒 ${time()}`,`📢 <b>آگهی #۳</b>: ${S.ad3==='live'?'✅ منتشرشده':'🔎 در انتظار بررسی'}
عکس‌گردی بهاره

نوع: ${kind()}
🕒 ${time()}`),k:[...(S.ad3==='live'?[]:[[B('🚫 Cancel the ad','🚫 لغو آگهی','cx3')]]),[B('🔙 My ads','🔙 آگهی‌های من','my')]]}),
cx2:()=>({h:T('🚫 Cancel ad #2?\nYou haven’t paid anything yet.','🚫 آیا آگهی #۲ لغو شود؟\nهنوز مبلغی پرداخت نکرده‌اید.'),k:[[B('Yes, cancel it','بله، لغو شود','done',()=>{S.no2=true}),B('🔙 No','🔙 خیر','ad2')]]}),
cx3:()=>({h:S.type==='now'?T('🚫 Cancel ad #3?\nYou haven’t paid anything yet.','🚫 آیا آگهی #۳ لغو شود؟\nهنوز مبلغی پرداخت نکرده‌اید.'):T('🚫 Cancel ad #3?\nYou’ll get your free slot back.','🚫 آیا آگهی #۳ لغو شود؟\nسهمیهٔ شما نیز بازمی‌گردد.'),k:[[B('Yes, cancel it','بله، لغو شود','done',()=>{S.ad3=S.type=S.day=null}),B('🔙 No','🔙 خیر','ad3')]]}),
done:()=>({h:T('✅ The ad is cancelled.','✅ آگهی لغو شد.'),k:[[B('📋 My ads','📋 آگهی‌های من','my')],home()]}),
cal:()=>({h:T('📅 <b>Free ad slots</b>\n🟢 has room | 🔴 full\n\n','📅 <b>نوبت‌های رایگان تبلیغ</b>\n🟢 جای خالی دارد | 🔴 پر\n\n')+days.map(d=>T(`${d[2]?'🟢':'🔴'} ${d[0]}, 18:00 to 21:00: ${d[2]} of 6 open`,`${d[2]?'🟢':'🔴'} ${d[1]}، ۱۸:۰۰ تا ۲۱:۰۰: ${d[3]} خالی از ۶`)).join('\n'),k:[[B('➕ New ad','➕ آگهی جدید','new')],home()]}),
camp:()=>({h:T(`📣 <b>Student photo contest</b>
${S.joined?'✅ You joined this campaign':'🟢 Open'}

🎯 Invite students to enter
🕒 Keep the post up for 24 hours
✨ 50 points
⚖️ 1 exchange credit`,`📣 <b>مسابقهٔ عکس دانشجویی</b>
${S.joined?'✅ این کمپین را پذیرفته‌اید':'🟢 فعال'}

🎯 دعوت دانشجویان به مسابقه
🕒 ماندگاری پست: ۲۴ ساعت
✨ امتیاز: ۵۰
⚖️ واحد تبادل: ۱`),k:[...(S.joined?[]:[[B('✅ Join','✅ پذیرش کمپین','camp',()=>{S.joined=true})]]),home()]}),
bal:()=>({h:T(`⚖️ <b>Exchange balance</b>

Status: 🔵 1 in credit

📥 We posted for you: 1
📤 You posted for us: 2

Ads you pay for in full don’t count here.`,`⚖️ <b>تراز تبادل تبلیغات</b>

وضعیت: 🔵 ۱ واحد اعتبار مثبت

📥 دریافت‌شده از ما: ۱ واحد
📤 انتشار برای ما: ۲ واحد

آگهی خریداری‌شده با تعرفهٔ کامل در تراز حساب نمی‌شود.`),k:[home()]}),
lvl:()=>({h:T(`🏅 <b>Level and points</b>

Level 3, silver partner
✨ 120 points
▰▰▰▰▰▰▱▱▱▱
80 points to level 4

<b>Ways to earn points</b>
• Post about our club
• Run an event together
• Introduce a speaker

An admin checks each one. Buying ads earns no points.`,`🏅 <b>سطح و امتیاز</b>

سطح ۳، همکار نقره‌ای
✨ امتیاز: ۱۲۰
▰▰▰▰▰▰▱▱▱▱
۸۰ امتیاز تا سطح ۴

<b>فعالیت‌های امتیازآور</b>
• انتشار پست معرفی انجمن ما
• برگزاری رویداد مشترک
• معرفی سخنران یا مدرس

فعالیت‌ها پس از بررسی ادمین ثبت می‌شود. خرید آگهی امتیازی ندارد.`),k:[home()]}),
app:()=>({h:T(`🙋 <b>Appeals</b>

You can ask for a second look at a decision. Where possible, a different admin reviews it.

You have no decisions to appeal right now.`,`🙋 <b>اعتراض و درخواست بازبینی</b>

می‌توانید به هر تصمیم اعتراض کنید. در صورت امکان، ادمین دیگری آن را بررسی می‌کند.

در حال حاضر تصمیم قابل اعتراضی وجود ندارد.`),k:[home()]}),
rules:()=>({h:T(`📜 <b>Rules</b>

• Ads should be educational or for students.
• You’re responsible for accuracy and copyright.
• No ad goes out without approval, including urgent ones.
• You pay only after approval.
• If we reject an ad, you get your quota back.`,`📜 <b>قوانین همکاری و تبلیغات</b>

• محتوا باید آموزشی یا دانشجویی باشد.
• مسئولیت صحت محتوا و حق نشر آن با منتشرکننده است.
• هیچ آگهی، حتی فوری، بدون تأیید محتوا منتشر نمی‌شود.
• هزینه فقط پس از تأیید دریافت می‌شود.
• در صورت رد آگهی، سهمیه بازمی‌گردد.`),k:[home()]}),
};
const css=document.createElement('style');css.textContent=`
#bot{direction:ltr;margin:auto;padding:0;border:0;width:min(440px,calc(100vw - 24px));height:min(760px,calc(100dvh - 24px));border-radius:24px;overflow:hidden;background:var(--bg);color:var(--ink);box-shadow:0 0 0 1px var(--acc),0 40px 90px var(--sh)}
#bot[open]{display:flex;flex-direction:column}#bot::backdrop{background:#000a}
#bot header{display:flex;align-items:center;gap:8px;padding:12px 12px 12px 18px;background:var(--panel)}#bot header div{flex:1;min-width:0}#bot h2{font:600 18px/1.3 "Hanken Grotesk",sans-serif;letter-spacing:0;margin:0;color:var(--ink)}#bot small{display:block;font-size:14px;color:var(--txt)}
#bot button{min-height:44px;padding:6px 12px;font:600 15px/1.4 "Hanken Grotesk","Vazirmatn","Geeza Pro",Tahoma,sans-serif;border-radius:12px}#bot button:hover{transform:none}
#bot header button{background:none;color:var(--ink);box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--ink) 45%,transparent)}
#bot .log{flex:1;overflow-y:auto;padding:16px 14px;display:flex;flex-direction:column;gap:10px}#bot .log>:first-child{margin-top:auto}
#bot .b{white-space:pre-wrap;background:var(--panel);padding:12px 16px;border-radius:16px 16px 16px 4px;font:400 16px/1.55 "Hanken Grotesk","Vazirmatn","Geeza Pro",Tahoma,sans-serif;color:var(--ink);overflow-wrap:anywhere}#bot [dir=rtl] .b{border-radius:16px 16px 4px 16px;line-height:1.85}
#bot .me{align-self:flex-end;max-width:85%;background:var(--acc);color:var(--on)}#bot .ch{max-width:85%;align-self:flex-start;box-shadow:inset 0 0 0 1px var(--acc)}#bot .ch i{display:block;font-style:normal;font-weight:700}
#bot .r{display:flex;gap:6px;margin-top:-4px}#bot .r button{flex:1;min-width:0;justify-content:center;text-align:center;background:color-mix(in srgb,var(--panel) 70%,var(--bg));color:var(--ink);box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--acc) 55%,transparent)}#bot .r button:hover{background:var(--acc);color:var(--on)}
#bot footer{all:unset;display:block;padding:10px 14px 14px;background:var(--panel)}#bot footer button{width:100%;justify-content:center}#bot footer p{margin:0;font-size:14px;line-height:1.45;color:var(--txt);max-width:none}#bot footer button+p{margin-top:8px}
#bot :focus-visible{outline:2px solid var(--ink);outline-offset:2px}`;
document.head.append(css);
const D=document.createElement('dialog');D.id='bot';D.setAttribute('aria-labelledby','bott');
D.innerHTML='<header><div><h2 id="bott"></h2><small></small></div><button type="button" class="lg"></button><button type="button" class="x">✕</button></header><div class="log" role="log" tabindex="-1"></div><footer></footer>';
document.body.append(D);
const q=s=>D.querySelector(s);
function btn(b,go){const e=document.createElement('button');e.type='button';e.textContent=b.t;e.onclick=ev=>go(b,ev);return e}
function go(b,ev){if(b.say)return draw(b.say);b.fn&&b.fn();at=b.to;draw();if(ev.detail===0)(q('.r button')||q('.log')).focus()}
function draw(note){const v=V[at](),log=q('.log'),rtl=L==='fa';
 q('h2').textContent=T('Partnerships bot','بات همکاری');q('small').textContent=T('Demo with sample data','نسخهٔ نمایشی با دادهٔ نمونه');
 const lg=q('.lg');lg.textContent=rtl?'English':'فارسی';lg.lang=rtl?'en':'fa';q('.x').setAttribute('aria-label',T('Close','بستن'));
 log.dir=rtl?'rtl':'ltr';log.lang=L;q('footer').dir=log.dir;q('footer').lang=L;log.replaceChildren();
 const add=(c,h)=>{const e=document.createElement('div');e.className='b '+c;e.innerHTML=h;log.append(e)};
 if(v.me)add('me',v.me);if(v.chan)add('ch',`<i>${T('📣 Channel','📣 کانال')}</i>`+v.chan);add('',v.h);
 for(const r of v.k){const e=document.createElement('div');e.className='r';e.append(...r.map(b=>btn(b,go)));log.append(e)}
 if(note)add('',`⚠️ ${note}`);
 const f=q('footer');f.replaceChildren();if(v.bar)f.append(btn(v.bar,go));
 const p=document.createElement('p');p.textContent=T('A shortened version of the real bot. The club, prices and posts are invented.','نسخهٔ کوتاه‌شدهٔ بات واقعی. انجمن، قیمت‌ها و پست‌ها ساختگی است.');f.append(p);log.scrollTop=note?log.scrollHeight:0}
q('.lg').onclick=()=>{L=L==='en'?'fa':'en';draw()};
q('.x').onclick=()=>D.close();
D.onclick=e=>{if(e.target===D)D.close()};
D.addEventListener('close',()=>{document.documentElement.style.overflow=''});
window.openBot=()=>{L=document.documentElement.lang==='fa'?'fa':'en';S=start();at='home';draw();D.showModal();document.documentElement.style.overflow='hidden';q('.log').focus()};
window.botScreens=V;
})();
