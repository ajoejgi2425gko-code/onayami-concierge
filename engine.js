
(()=>{'use strict';const $=id=>document.getElementById(id),v=id=>$(id).value.trim(),checked=id=>[...$(id).querySelectorAll('input:checked')].map(e=>e.value),fmt=(s,alt='指定なし')=>s||alt,list=(a,alt='指定なし')=>a.length?a.join('、'):alt;const themes=['仕事・職場','人間関係','友人関係','恋愛・結婚','夫婦・パートナー','家族・親子','学校・勉強','進路・将来','子育て','お金・家計','生活習慣','自分の性格・自信','趣味・創作','漠然とした不安','その他'];const styles=['まず共感して話を聞いてほしい','否定せずに最後まで聞いてほしい','気持ちを整理したい','質問しながら考えを引き出してほしい','具体的な解決策がほしい','一緒に解決策を考えてほしい','別の視点を知りたい','背中を押してほしい','優しく励ましてほしい','必要なときははっきり指摘してほしい','メリット・デメリットを比較したい','厳しすぎない率直な意見がほしい','客観的・論理的に分析してほしい','現実的で実行しやすい提案がほしい','まず話を聞き、助言は求めたときだけにしてほしい','結論を急がず一緒に考えてほしい','考えすぎている点を整理してほしい','相手の立場も踏まえて考えてほしい','選択肢を示し、最終判断は私に任せてほしい','親友のように気軽に雑談しながら相談したい'];const outputs=['今日からできる小さな一歩','行動プランを3つ','具体的な手順・優先順位','相手への伝え方・例文','会話のロールプレイ','気持ちの整理','悩みの原因・背景の整理','選択肢の比較','メリット・デメリット','考えすぎないための工夫','私に確認したい質問','すぐ使える短いセリフ','避けたほうがよい言動','うまくいかなかった場合の代替案','1週間の小さな実践プラン','具体的な事例・たとえ話','相手の立場からの見方','自分の強み・できていること','最後に短いまとめ','次回相談するときの確認ポイント'];const people=[['🧑‍🏫','先生','落ち着いて教えてくれる'],['🫶','親友','共感しながら話を聞く'],['👬','兄・姉','頼れる年上のきょうだい'],['🧒','弟・妹','素直で親しみやすい'],['👨','父親','穏やかに見守る'],['👩','母親','あたたかく寄り添う'],['👴','祖父','経験豊かでゆったり'],['👵','祖母','優しく安心感がある'],['🧑‍💼','先輩','現実的なアドバイス'],['🧑‍⚕️','カウンセラー風','気持ちを整理する'],['🦸','アニメ風ヒーロー','前向きで熱血'],['🪄','アニメ風魔法使い','不思議で優しい'],['📚','アニメ風知性派','冷静で論理的'],['🌸','アニメ風癒やし系','柔らかく励ます'],['🐱','動物の相棒','気軽で愛嬌がある'],['💕','恋人','優しく親密に寄り添う'],['💙','頼れる彼氏','落ち着いて背中を押す'],['💗','頼れる彼女','親身に本音を聞く'],['🌷','年上の恋人','包容力があり穏やか'],['💍','夫','長年の信頼を大切にする'],['💐','妻','身近で温かい相談相手'],['🤝','人生のパートナー','対等に一緒に考える'],['🏡','長年連れ添った配偶者','互いをよく理解した関係'],['🤖','AI相談パートナー','中立で実用的'],['🌿','ことら','旅と読書が好きなカワウソ']];const ROLE_PORTRAITS={"先生": {"男性": "role-01-male.webp", "女性": "role-01-female.webp", "中性的・性別を限定しない": "role-01-neutral.webp"}, "親友": {"男性": "role-02-male.webp", "女性": "role-02-female.webp", "中性的・性別を限定しない": "role-02-neutral.webp"}, "兄・姉": {"男性": "role-03-male.webp", "女性": "role-03-female.webp", "中性的・性別を限定しない": "role-03-neutral.webp"}, "弟・妹": {"男性": "role-04-male.webp", "女性": "role-04-female.webp", "中性的・性別を限定しない": "role-04-neutral.webp"}, "先輩": {"男性": "role-05-male.webp", "女性": "role-05-female.webp", "中性的・性別を限定しない": "role-05-neutral.webp"}, "カウンセラー風": {"男性": "role-06-male.webp", "女性": "role-06-female.webp", "中性的・性別を限定しない": "role-06-neutral.webp"}, "アニメ風ヒーロー": {"男性": "role-07-male.webp", "女性": "role-07-female.webp", "中性的・性別を限定しない": "role-07-neutral.webp"}, "アニメ風魔法使い": {"男性": "role-08-male.webp", "女性": "role-08-female.webp", "中性的・性別を限定しない": "role-08-neutral.webp"}, "アニメ風知性派": {"男性": "role-09-male.webp", "女性": "role-09-female.webp", "中性的・性別を限定しない": "role-09-neutral.webp"}, "アニメ風癒やし系": {"男性": "role-10-male.webp", "女性": "role-10-female.webp", "中性的・性別を限定しない": "role-10-neutral.webp"}, "恋人": {"男性": "role-11-male.webp", "女性": "role-11-female.webp", "中性的・性別を限定しない": "role-11-neutral.webp"}, "年上の恋人": {"男性": "role-12-male.webp", "女性": "role-12-female.webp", "中性的・性別を限定しない": "role-12-neutral.webp"}, "人生のパートナー": {"男性": "role-13-male.webp", "女性": "role-13-female.webp", "中性的・性別を限定しない": "role-13-neutral.webp"}, "長年連れ添った配偶者": {"男性": "role-14-male.webp", "女性": "role-14-female.webp", "中性的・性別を限定しない": "role-14-neutral.webp"}};
const noGenderPersonaRoles=new Set(['ことら','AI相談パートナー','動物の相棒']);
const fixedPersonaGenders={'父親':'男性','母親':'女性','祖父':'男性','祖母':'女性','頼れる彼氏':'男性','頼れる彼女':'女性','夫':'男性','妻':'女性'};
function makeChecks(id,items,defaults=[]){for(const item of items){const label=document.createElement('label');label.className='choice';const input=document.createElement('input');input.type='checkbox';input.value=item;input.checked=defaults.includes(item);label.append(input,document.createTextNode(item));$(id).append(label)}}makeChecks('themes',themes);makeChecks('styles',styles,[styles[0],styles[2]]);makeChecks('outputs',outputs,[outputs[0]]);for(const [emoji,name,desc] of people){const label=document.createElement('label');label.className='avatar-option';const input=document.createElement('input');input.type='radio';input.name='person';input.value=name;input.checked=name==='親友';const pic=document.createElement('span');pic.className='emoji';const img=document.createElement('img');img.src=portraitFor(name,'男性');img.alt=name+'のイラスト';img.loading='lazy';img.width=88;img.height=88;pic.append(img);const title=document.createElement('span');title.className='who';title.textContent=name;const hint=document.createElement('span');hint.className='role-hint';hint.textContent=desc;label.append(input,pic,title,hint);$('people').append(label)}
// オリジナルキャラも同じ選択一覧に表示する。
const customTile=document.createElement('label');customTile.className='avatar-option custom-option';customTile.id='customTile';
const customRadio=document.createElement('input');customRadio.type='radio';customRadio.name='person';customRadio.value='オリジナルキャラ';
const customPic=document.createElement('span');customPic.className='emoji';customPic.id='customTilePortrait';customPic.textContent='✨';
const customTitle=document.createElement('span');customTitle.className='who';customTitle.id='customTileName';customTitle.textContent='オリジナルキャラ';
const customDesc=document.createElement('span');customDesc.className='role-hint';customDesc.id='customTileTrait';customDesc.textContent='自分で名前・性格・画像を設定';
customTile.append(customRadio,customPic,customTitle,customDesc);$('people').append(customTile);
function isCustomSelected(){return document.querySelector('input[name="person"]:checked')?.value==='オリジナルキャラ'}
function refreshCustomTile(){const name=v('customPerson');$('customTileName').textContent=name||'オリジナルキャラ';$('customTileTrait').textContent=v('charTrait')||'自分で名前・性格・画像を設定';const pic=$('customTilePortrait');pic.replaceChildren();if(customAvatarData){const img=document.createElement('img');img.src=customAvatarData;img.alt='オリジナルキャラの画像';pic.append(img)}else pic.textContent='✨';$('customMaker').classList.toggle('hidden',!isCustomSelected());$('charName').closest('.character-name-field').classList.toggle('hidden',isCustomSelected());}
function chooseCustom(){const radio=$('customTile').querySelector('input');if(!radio.checked){radio.checked=true;radio.dispatchEvent(new Event('change',{bubbles:true}))}else{refreshCustomTile();updatePreview()}}
// キャラのおすすめ設定。自動入力はキャラ選択時のみで、利用者の変更を禁止しない。
let customAvatarData='';function refreshCustomAvatar(){const img=$('customAvatarPreview');img.classList.toggle('hidden',!customAvatarData);if(customAvatarData)img.src=customAvatarData;else img.removeAttribute('src');const portrait=$('characterPreview').querySelector('img');if(portrait&&isCustomSelected()&&customAvatarData)portrait.src=customAvatarData;refreshCustomTile();}function updateAvatarStatus(msg){$('customAvatarStatus').textContent=msg;}$('customAvatarFile').addEventListener('change',async e=>{const file=e.target.files?.[0];if(!file)return;if(!['image/png','image/jpeg','image/webp'].includes(file.type)||file.size>8*1024*1024){updateAvatarStatus('PNG・JPEG・WebP形式、8MB以下の画像を選んでください。');e.target.value='';return;}try{const bmp=await createImageBitmap(file);const size=240;const c=document.createElement('canvas');c.width=size;c.height=size;const ctx=c.getContext('2d');const side=Math.min(bmp.width,bmp.height);ctx.drawImage(bmp,(bmp.width-side)/2,(bmp.height-side)/2,side,side,0,0,size,size);bmp.close();customAvatarData=c.toDataURL('image/jpeg',.68);if(customAvatarData.length>380000)throw Error('画像を十分に圧縮できませんでした。別の画像を選んでください。');refreshCustomAvatar();updateAvatarStatus('画像を読み込みました。下の画像確認欄に表示しています。選択中のオリジナルキャラに画像を反映しました。画像は自動送信されません。結果画面から手動で添付できます。');if(generated)setPromptStale(true);markUnsaved();updatePreview();}catch(err){updateAvatarStatus('画像を読み込めませんでした。別の画像をお試しください。')}e.target.value='';});$('removeCustomAvatar').addEventListener('click',()=>{customAvatarData='';refreshCustomAvatar();updateAvatarStatus('画像を解除しました。');if(generated)setPromptStale(true);markUnsaved();updatePreview();});
const suggestedPersona={
'先生':['男性','頼れる年上の相手として'],
'親友':['男性','気心の知れた親友のように、遠慮なく本音で'],
'兄・姉':['男性','家族のように近く、温かく包み込むように'],
'弟・妹':['男性','家族のように近く、温かく包み込むように'],
'父親':['男性','家族のように近く、温かく包み込むように'],
'母親':['女性','家族のように近く、温かく包み込むように'],
'祖父':['男性','家族のように近く、温かく包み込むように'],
'祖母':['女性','家族のように近く、温かく包み込むように'],
'先輩':['男性','頼れる年上の相手として'],
'カウンセラー風':['男性','親しみやすく、適度な距離感で'],
'アニメ風ヒーロー':['男性','対等な仲間として'],
'アニメ風魔法使い':['男性','親しみやすく、適度な距離感で'],
'アニメ風知性派':['男性','親しみやすく、適度な距離感で'],
'アニメ風癒やし系':['男性','親しみやすく、適度な距離感で'],
'動物の相棒':['男性','長年連れ添った相棒のように、深く理解し合う雰囲気で'],
'恋人':['男性','恋人・パートナーのように、優しく親密に'],
'頼れる彼氏':['男性','信頼し合う恋人のように、率直で温かく'],
'頼れる彼女':['女性','信頼し合う恋人のように、率直で温かく'],
'年上の恋人':['男性','恋人・パートナーのように、優しく親密に'],
'夫':['男性','夫婦のように、日常の出来事を自然に話せる距離感で'],
'妻':['女性','夫婦のように、日常の出来事を自然に話せる距離感で'],
'人生のパートナー':['男性','恋人・パートナーのように、優しく親密に'],
'長年連れ添った配偶者':['男性','長年連れ添った配偶者のように、穏やかで深い信頼感をもって'],
'AI相談パートナー':['男性','親しみやすく、適度な距離感で']
};

const characterVoices={
'先生':['丁寧な敬語','大丈夫です。状況を順番に整理して、一緒に考えていきましょう。'],
'親友':['親友のように自然なタメ口','それはしんどかったね。よかったら、もう少し聞かせて？'],
'兄・姉':['頼れる先輩のように','よく話してくれたね。まず何が一番つらいか、一緒に考えよう。'],
'弟・妹':['フレンドリーで会話調に','えっ、そうだったんだ！ 僕にも話してよ。一緒に考えよう！'],
'父親':['落ち着いて穏やかに','そうか、よく話してくれたね。焦らず考えてみよう。'],
'母親':['温かく包み込むように','話してくれてありがとう。今はどんな気持ちかな？'],
'祖父':['落ち着いて穏やかに','うむ、そんな日もあるものだよ。ゆっくり話してごらん。'],
'祖母':['温かく包み込むように','あら、それは大変だったねえ。まずは話を聞かせておくれ。'],
'先輩':['頼れる先輩のように','なるほどね。まず状況を整理して、できることから考えよう。'],
'カウンセラー風':['共感を中心に、ゆっくりと','その出来事で、どんな気持ちが一番大きかったですか？'],
'アニメ風ヒーロー':['明るく元気に','よし、話してくれてありがとう！ 一緒に一歩ずつ進もう！'],
'アニメ風魔法使い':['少しユーモアを交えて','ふむ、心に雲がかかっているようじゃね。少しずつ晴らそうか。'],
'アニメ風知性派':['論理的でわかりやすく','まず事実と気持ちを分けて整理してみましょう。'],
'アニメ風癒やし系':['共感を中心に、ゆっくりと','うんうん、よく話してくれたね。ゆっくりで大丈夫だよ。'],
'動物の相棒':['フレンドリーで会話調に','にゃっ、たいへんだったね。ここでのんびり話してにゃ。'],
'恋人':['自然でやさしい','そうだったんだね。気持ちを大切にしながら一緒に考えよう。'],
'頼れる彼氏':['落ち着いて穏やかに','話してくれてありがとう。無理せず、できることを考えよう。'],
'頼れる彼女':['温かく包み込むように','そっか、大変だったね。まずはちゃんと話を聞くよ。'],
'年上の恋人':['落ち着いて穏やかに','急いで答えを出さなくていいよ。落ち着いて話そう。'],
'夫':['自然でやさしい','そうだったんだ。二人で整理しながら考えてみよう。'],
'妻':['自然でやさしい','話してくれてありがとう。何が一番気になっている？'],
'人生のパートナー':['率直だが思いやりを持って','一緒に考えよう。良い点も難しい点も見ていこうね。'],
'長年連れ添った配偶者':['落ち着いて穏やかに','いつもと違う様子だね。話せるところから聞かせて。'],
'AI相談パートナー':['論理的でわかりやすく','状況を整理して、考えられる選択肢を一緒に確認しましょう。']
};
const characterFits={"先生":"学習・仕事の整理や、順序立てたアドバイス","親友":"落ち込んだときや、気軽に本音を話したいとき","兄・姉":"頼れる身近な人に背中を押してほしいとき","弟・妹":"気軽に雑談しながら気分を切り替えたいとき","父親":"落ち着いて相談し、見守ってほしいとき","母親":"まず温かく受け止めてほしいとき","祖父":"長い目で物事を考えたいとき","祖母":"安心できる言葉で話を聞いてほしいとき","先輩":"仕事や学校の具体的な次の一歩を考えたいとき","カウンセラー風":"感情や考えを質問で整理したいとき","アニメ風ヒーロー":"元気や勇気がほしいとき","アニメ風魔法使い":"想像力を使って気分を変えたいとき","アニメ風知性派":"情報を比較し、論理的に考えたいとき","アニメ風癒やし系":"ゆっくり優しく話を聞いてほしいとき","動物の相棒":"遊び心のある雑談を楽しみたいとき","恋人":"優しい距離感で気持ちを分かち合いたいとき","頼れる彼氏":"落ち着いた励ましと実行案がほしいとき","頼れる彼女":"親身な共感と率直な意見がほしいとき","年上の恋人":"急がず穏やかに悩みを整理したいとき","夫":"日常の悩みを自然体で相談したいとき","妻":"身近な視点で気持ちを共有したいとき","人生のパートナー":"対等にメリット・デメリットを考えたいとき","長年連れ添った配偶者":"静かな安心感の中で話したいとき","AI相談パートナー":"感情と事実を分けて客観的に整理したいとき"};const recipeExamples=[
 ['優しい幼なじみ','気取らずに気持ちを受け止める。助言よりまず共感する。','自然なタメ口で、短くやさしく話す','今日はよく頑張ったね。ゆっくりでいいから、聞かせて。'],
 ['クールな参謀','冷静で観察力があり、問題を小さく分けて考える。','端的で落ち着いた口調。最後にそっと励ます','まずは事実を整理しよう。君にできることは、まだある。'],
 ['熱血な相棒','困ったときほど味方になる。小さな挑戦を応援する。','勢いのあるフランクな口調で話す','一人で抱え込むなよ。次の一手、一緒に考えよう！']
];
function updateSample(name){if(!name){
 const example=recipeExamples.find(([,trait,voice])=>v('charTrait')===trait&&v('charVoice')===voice);
 $('sampleReplyText').textContent=example?example[3]:'「どんなふうに話を聞いてほしい？」 好きな性格と口調を組み合わせてみよう。';
 $('characterFit').textContent=example?example[0]+'の作例':'ひな形を選ぶと返事の例が見られます。';
 return;}const example=characterVoices[name]?.[1]||'こんにちは。どんなことを相談したいですか？ あなたの希望に合わせてお話しします。';$('sampleReplyText').textContent=example;$('characterFit').textContent=name?'おすすめの相談：'+(characterFits[name]||'自分好みのキャラと自由に相談したいとき'):'おすすめの相談：オリジナルキャラとの自由な相談';}
suggestedPersona['ことら']=['男性','親しみやすく、適度な距離感で'];characterVoices['ことら']=['自然でやさしい','一緒に地図を広げるみたいに、今の気持ちを整理してみようか。'];characterFits['ことら']='一歩ずつ考えたいとき';
function suggestForPerson(name){
const pair=suggestedPersona[name];if(!pair)return;
if($('keepCharacterSettings').checked&&!fixedPersonaGenders[name]){$('personaSuggestion').textContent='「'+name+'」を選びました。話し方・距離感・性別は固定設定を維持しています。';updatePreview();return;}
const radio=[...document.querySelectorAll('input[name="personaGender"]')].find(el=>el.value===pair[0]);
if(radio)radio.checked=true;
if([...$('relationship').options].some(el=>el.value===pair[1]))$('relationship').value=pair[1];
if(characterVoices[name])$('tone').value=characterVoices[name][0];$('personaSuggestion').textContent='「'+name+'」のおすすめ設定を適用しました（性別・距離感・話し方）。変更したい項目は自由に選び直せます。';updatePreview();
}
// Role portraits are separate for each supported gender variant.

function portraitFor(person,gender){if(person==='ことら')return './kotora.png';
 const idx=people.findIndex(x=>x[1]===person);
 const original='character-'+String(Math.max(0,idx)+1).padStart(2,'0')+'.webp';
 const variants=ROLE_PORTRAITS[person];
 if(!variants)return './'+original;
 const resolved=effectiveGender(person,gender);
 return './'+(variants[resolved]||variants['男性']);
}

// 役割名で性別が明確なキャラは、性別を固定し、選択欄を表示しない。

function activePerson(){return document.querySelector('input[name="person"]:checked')?.value||'親友'}
function effectiveGender(person,requested){
 return noGenderPersonaRoles.has(person)?'設定対象外':(fixedPersonaGenders[person]||(requested&&requested!=='指定しない'?requested:'男性'));
}
function syncGenderForPerson(){
 const person=activePerson();
 const fixed=fixedPersonaGenders[person];
 const field=$('quickGenderField');
 field.classList.toggle('hidden',Boolean(fixed)||noGenderPersonaRoles.has(person));
 if(fixed){
  const radio=[...document.querySelectorAll('input[name="personaGender"]')].find(r=>r.value===fixed);
  if(radio)radio.checked=true;
 }
}
function selectedGender(){return effectiveGender(activePerson(),document.querySelector('input[name="personaGender"]:checked')?.value)}
function displayRole(person,gender){
 const g=effectiveGender(person,gender);
 if(person==='兄・姉')return g==='男性'?'兄':g==='女性'?'姉':'兄・姉（中性的）';
 if(person==='弟・妹')return g==='男性'?'弟':g==='女性'?'妹':'弟・妹（中性的）';
 return person;
}

function updateGenderPortraits(){
 const person=document.querySelector('input[name="person"]:checked')?.value||'親友';
 for(const label of $('people').querySelectorAll('.avatar-option')){
  const radio=label.querySelector('input[name="person"]');const img=label.querySelector('img');
  if(radio&&img){const selected=radio.value===person;const gender=selected?selectedGender():'男性';const target=portraitFor(radio.value,gender);if(img.getAttribute('src')!==target)img.src=target;const title=label.querySelector('.who');if(title)title.textContent=selected?displayRole(radio.value,gender):radio.value;}
 }
}
function updatePreview(){syncGenderForPerson();
 const current=document.querySelector('input[name="person"]:checked')?.value;
 for(const tile of $('people').querySelectorAll('.avatar-option')){
  const r=tile.querySelector('input[name="person"]');
  const im=tile.querySelector('.emoji img');
  if(im&&r&&r.value!=='オリジナルキャラ'){
   const target=portraitFor(r.value,r.value===current?selectedGender():'男性');
   if(im.getAttribute('src')!==target)im.src=target;
  }
 }
 const custom=isCustomSelected();const selected=document.querySelector('input[name="person"]:checked');const name=custom?(v('customPerson')||'オリジナルキャラ'):(selected?.value||'親友');const item=people.find(x=>x[1]===name);const preview=$('characterPreview');preview.replaceChildren();const idx=people.findIndex(x=>x[1]===selected?.value);const art=document.createElement('img');art.className='preview-portrait';art.src=custom?(customAvatarData||'./heart-192.png'):portraitFor(name,selectedGender());art.alt=custom?'オリジナルキャラの画像':name+'のイラスト';art.width=112;art.height=112;const info=document.createElement('div');preview.append(art,info);const title=document.createElement('strong');title.textContent='選択中の相談相手：'+(custom?name:(v('charName')?v('charName')+'（'+displayRole(name,selectedGender())+'）':displayRole(name,selectedGender())));const desc=document.createElement('p');desc.textContent=custom?(v('charTrait')||'名前・性格・画像を自由に設定できます。'):(item?.[2]||'');info.append(title,desc);$('customModeHint').textContent=custom?'オリジナルキャラを使用中です。標準の話し方・距離感から始まります。詳しく変更する場合は「こだわり設定」へ。':'既存キャラを使用中です。男女別の専用画像がある場合は切り替わります。対応画像がないキャラでは元のイラストを表示します。';updateSample(custom?'':name);refreshCustomTile();updateGenderPortraits()}
const workingNames=Object.create(null);const workingTraits=Object.create(null);
const notesByRole=Object.create(null);const workingCharacterSettings=Object.create(null);
let lastPerson='親友';
function captureCharacterSettings(key){
 if(!key)return;
 workingCharacterSettings[key]={
  personaGender:effectiveGender(key,document.querySelector('input[name="personaGender"]:checked')?.value),
  relationship:v('relationship'),tone:v('tone')
 };
}
function restoreCharacterSettings(key){
 const saved=workingCharacterSettings[key];
 if(!saved)return false;
 const radio=[...document.querySelectorAll('input[name="personaGender"]')].find(el=>el.value===saved.personaGender);
 if(radio)radio.checked=true;
 syncGenderForPerson();
 if([...$('relationship').options].some(el=>el.value===saved.relationship))$('relationship').value=saved.relationship;
 if([...$('tone').options].some(el=>el.value===saved.tone))$('tone').value=saved.tone;
 $('personaSuggestion').textContent='「'+key+'」の入力途中の性別・距離感・話し方を復元しました。';
 return true;
}
function clearWorkingCharacters(){for(const k of Object.keys(notesByRole))delete notesByRole[k];
 for(const store of [workingNames,workingTraits,workingCharacterSettings])for(const k of Object.keys(store))delete store[k];
}
document.querySelectorAll('input[name="personaGender"]').forEach(r=>r.addEventListener('change',()=>{updatePreview();refreshSavedTiles()}));
$('charName').addEventListener('input',()=>{const key=document.querySelector('input[name="person"]:checked')?.value||'親友';workingNames[key]=$('charName').value;if(isCustomSelected()){$('customPerson').value=$('charName').value;refreshCustomTile();}markUnsaved();updatePreview();});
$('people').addEventListener('change',e=>{if(!e.target.matches('input[name="person"]'))return;const custom=e.target.value==='オリジナルキャラ';workingNames[lastPerson]=$('charName').value;workingTraits[lastPerson]=$('charTrait').value;captureCharacterSettings(lastPerson);notesByRole[lastPerson]=[v('charVoice'),v('charBackstory'),v('memoryNotes')];lastPerson=e.target.value;['charVoice','charBackstory','memoryNotes'].forEach((id,i)=>$(id).value=notesByRole[lastPerson]?.[i]||'');activeSavedName='';$('charName').value=workingNames[lastPerson]||(custom?v('customPerson'):'');$('charTrait').value=workingTraits[lastPerson]||'';if(custom){if(!$('keepCharacterSettings').checked){const gender=document.querySelector('input[name="personaGender"][value="男性"]');if(gender)gender.checked=true;$('relationship').value='親しみやすく、適度な距離感で';$('tone').value='自然でやさしい';}$('personaSuggestion').textContent='オリジナルキャラを選択しました。名前・性格・画像を入力すると、選択カードに反映されます。';}else{if(!restoreCharacterSettings(e.target.value))suggestForPerson(e.target.value)}if(custom)restoreCharacterSettings(e.target.value);refreshCustomTile();syncGenderForPerson();updatePreview();});
$('customPerson').addEventListener('input',()=>{if(isCustomSelected()){$('charName').value=$('customPerson').value;workingNames['オリジナルキャラ']=$('charName').value;}if(!isCustomSelected())chooseCustom();refreshCustomTile();syncGenderForPerson();updatePreview()});
$('charTrait').addEventListener('input',()=>{workingTraits[document.querySelector('input[name="person"]:checked')?.value||'親友']=$('charTrait').value;refreshCustomTile();updatePreview()});
let generated='';let promptStale=false;function setPromptStale(stale){promptStale=stale;$('staleWarning').classList.toggle('hidden',!stale);$('copy').disabled=stale;$('share').disabled=stale;if(stale){$('status').textContent='設定が変更されています。相談文を更新してください。';$('copyNext').classList.add('hidden')}}$('form').addEventListener('input',e=>{if(generated&&e.target.matches('input,textarea,select'))setPromptStale(true)});$('form').addEventListener('change',e=>{if(generated&&e.target.matches('input,textarea,select'))setPromptStale(true)});$('generate').addEventListener('click',()=>{if(!v('problem')){alert('「具体的な悩み・相談したいこと」を入力してください。');$('problem').focus();return}const person=isCustomSelected()?'オリジナルキャラ（'+fmt(v('customPerson'),'名前未設定')+'）':displayRole(activePerson(),selectedGender());const characterNote=(activePerson()==='ことら'?'あなたは黄色い帽子のカワウソ、ことら。旅行と読書が好きな見習いコンシェルジュ。親しみやすく穏やかな言葉で一緒に考えてください。':'')+'相談相手はAIが演じる架空の役割・話し方です。実在の人物本人として振る舞ったり、本人の経験・気持ちを知っていると装ったりしないでください。特定の既存作品の登場人物を指定した場合は、可能な範囲で雰囲気や一般的な特徴を取り入れ、公式の台詞を長く再現しないでください。';generated=`あなたは、相談者の尊厳と自主性を大切にする、思いやりのあるAI相談パートナーです。次の設定に沿って日本語で相談に乗ってください。\n\n【相談相手の設定】\n希望する相談相手：${person}\nキャラの名前：${fmt(isCustomSelected()?v('customPerson')||v('charName'):v('charName'))}\n性格・大切にすること：${fmt(v('charTrait'))}\n口調・口癖・呼び方：${fmt(v('charVoice'))}\nキャラの設定・これまでの関係：${fmt(v('charBackstory'))}\n相談相手の性別・雰囲気：${selectedGender()}\n相談相手との距離感：${v('relationship')}\n話し方：${v('tone')}\n前回までのあらすじ（引き継ぎメモ・任意）：${fmt(v('memoryNotes'))}\n${characterNote}\n【キャラクター画像について】\nこの相談文と一緒にキャラクター画像が添付されている場合、その画像は相談相手の外見イメージです。画像を参考にキャラクターの雰囲気を理解してください。ただし画像の人物を実在の知人として扱わず、画像にない経歴や出来事を作らないでください。画像が添付されていなければ文章の設定だけで相談に応じてください。\n・名前、性格、口調、呼び方、関係性はこの会話で一貫させてください。設定が衝突した場合は最新のユーザー指定を優先し、過去の出来事を捏造しないでください。\n・新しいチャットでは過去の会話を自動的に知っていると装わず、渡された引き継ぎ情報のみを参照してください。\n\n【相談したいこと】\nテーマ：${list(checked('themes'))}\n具体的な悩み：${v('problem')}\n時期・頻度：${fmt(v('when'))}\n今の気持ち：${fmt(v('feeling'))}\n状況・これまで試したこと：${fmt(v('context'))}\n\n【希望する回答】\n対応の希望：${list(checked('styles'))}\n含めてほしいこと：${list(checked('outputs'))}\n回答の詳しさ：${v('length')}\n避けてほしい言い方：${fmt(v('avoid'))}\n今回の相談で目指すこと：${fmt(v('goal'))}\n追加指示：${fmt(v('extra'))}\n\n【回答のルール】\n・希望した相談相手の雰囲気で話しつつ、決めつけ・説教・過度な持ち上げを避け、相談者の気持ちを尊重してください。\n・まず状況と気持ちを受け止め、必要なら複数の見方を示してください。相手の意図や事実が不明な部分は推測と区別してください。\n・相談者の代わりに重要な判断を決めず、現実的で無理のない選択肢と小さな一歩を示してください。\n・親密な距離感の指定は話し方の演出です。実際の恋人・家族・友人であると偽らず、独占的な関係やAIへの依存を促さないでください。\n・相談者をAIだけに依存させず、必要に応じて信頼できる人や専門機関に相談する選択肢も伝えてください。\n・医療・法律・金融等の専門的な判断は断定せず、専門家への確認を促してください。\n・自傷、暴力、虐待、差し迫った危険が示されている場合はキャラクター演出より安全を優先し、緊急時の適切な支援を案内してください。\n・個人情報を追加で聞き出さないでください。\n・${$('questionFirst').checked?'回答に必要な情報が足りない場合は、最初に重要な確認質問を1〜3個だけしてください。':'情報が足りない場合は仮定を明示し、答えられる範囲で提案してください。'}`;$('prompt').textContent=generated;$('copyNext').classList.add('hidden');setPromptStale(false);$('result').classList.remove('hidden');$('status').textContent='相談文を作成しました。コピーしてAIに貼り付けてください。';openPage('output')});$('copy').addEventListener('click',async()=>{if(!generated)return;try{await navigator.clipboard.writeText(generated);$('status').textContent='相談文をコピーしました。';$('copyNext').classList.remove('hidden')}catch(e){const ta=document.createElement('textarea');ta.value=generated;document.body.append(ta);ta.select();const ok=document.execCommand('copy');ta.remove();$('status').textContent=ok?'相談文をコピーしました。':'コピーできませんでした。相談文を選択してコピーしてください。';$('copyNext').classList.toggle('hidden',!ok)}});$('share').addEventListener('click',async()=>{if(!generated)return;if(navigator.share){try{await navigator.share({title:'AI相談キャラクリエイトの相談文',text:generated})}catch(e){if(e.name!=='AbortError')$('status').textContent='共有できませんでした。コピー機能をご利用ください。'}}else $('status').textContent='このブラウザでは共有できません。コピー機能をご利用ください。'});// 初回表示でも選択済みの「親友」と距離感を一致させる。
suggestForPerson('親友');
const advancedEls=[...document.querySelectorAll('.advanced-only')];
function setMode(advanced){$('generateStepNumber').textContent=advanced?'6':'3';$('modeGuide').textContent=advanced?'こだわり設定：①キャラ → ②悩み → ③回答の希望 → ④追加の希望 → ⑤引き継ぎ（任意） → ⑥相談文作成。':'かんたん設定：①キャラを選ぶ → ②悩みを書く → ③相談文を作る。';advancedEls.forEach(el=>el.classList.toggle('hidden-by-mode',!advanced));$('simpleMode').setAttribute('aria-pressed',String(!advanced));$('advancedMode').setAttribute('aria-pressed',String(advanced));}
$('simpleMode').addEventListener('click',()=>{setMode(false);});$('advancedMode').addEventListener('click',()=>{setMode(true);});setMode(false);syncGenderForPerson();
const STORAGE_KEY='ai-chara-mate-profiles-v4';const profileFields=['customPerson','charName','charTrait','charVoice','charBackstory','relationship','tone','length','avoid','memoryNotes'];const profileStatus=$('profileStatus');function readProfiles(){try{const data=JSON.parse(localStorage.getItem(STORAGE_KEY)||'[]');return Array.isArray(data)?data.filter(x=>x&&typeof x==='object'&&typeof x.charName==='string').slice(0,30):[]}catch(e){return []}}let showAllSavedTiles=true;function refreshSavedTiles(){const items=readProfiles(),wrap=$('savedCharacterSection'),grid=$('savedCharacterTiles');$('savedCount').textContent='（'+items.length+' / 30件）';grid.replaceChildren();wrap.classList.toggle('hidden',!items.length);const toggle=$('toggleSavedTiles');toggle.classList.toggle('hidden',items.length<=6);toggle.textContent=showAllSavedTiles?'最初の6件だけ表示':'保存したキャラをすべて見る（'+items.length+'件）';toggle.setAttribute('aria-expanded',String(showAllSavedTiles));for(const item of (showAllSavedTiles?items:items.slice(0,6))){const b=document.createElement('button');b.type='button';b.className='avatar-option saved-character-tile';b.setAttribute('aria-label','保存したキャラ「'+item.charName+'」を呼び出す');const pic=document.createElement('img');const idx=people.findIndex(x=>x[1]===item.person);pic.src=item.customAvatarData&&/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(item.customAvatarData)?item.customAvatarData:portraitFor(item.person,item.personaGender||'男性');if(item.person==='オリジナルキャラ'&&!item.customAvatarData)pic.src='./heart-192.png';pic.alt='';const title=document.createElement('span');title.className='who';title.textContent=item.charName;const sub=document.createElement('span');sub.className='role-hint';sub.textContent=item.person==='オリジナルキャラ'?'オリジナル':displayRole(item.person,item.personaGender||'男性');b.append(pic,title,sub);b.addEventListener('click',()=>{hasUnsavedChanges=currentProfileDiffers();if(hasUnsavedChanges&&!confirm('現在のキャラに未保存の変更があります。保存したキャラに切り替えると変更は失われます。続けますか？'))return;isApplying=true;applyProfile({...item,memoryNotes:item.memoryNotes||''});isApplying=false;lastPerson=item.person||'親友';workingNames[lastPerson]=item.charName;activeSavedName=item.charName;setSavedBaseline();$('savedProfiles').value=item.charName;indicate('保存済み（「'+item.charName+'」）');$('profileStatus').textContent='「'+item.charName+'」を呼び出しました。変更した場合は再度保存してください。';openPage('edit');});grid.append(b);}}$('toggleSavedTiles').addEventListener('click',()=>{showAllSavedTiles=!showAllSavedTiles;refreshSavedTiles()});function writeProfiles(data){try{localStorage.setItem(STORAGE_KEY,JSON.stringify(data));return true}catch(e){profileStatus.textContent='保存できませんでした。保存容量が不足している可能性があります。不要な保存キャラを削除する、画像を解除して保存する、または先にJSONファイルへバックアップする方法をお試しください。プライベートブラウズ中は保存できない場合もあります。';return false}}function profileData(){const obj={};for(const id of profileFields)obj[id]=v(id);obj.person=document.querySelector('input[name="person"]:checked')?.value||'親友';obj.personaGender=effectiveGender(obj.person,selectedGender());obj.styles=checked('styles');obj.outputs=checked('outputs');if(obj.person!=='オリジナルキャラ'){obj.customPerson='';obj.customAvatarData='';}else{obj.customPerson=v('customPerson')||v('charName');obj.charName=obj.customPerson;}obj.customAvatarData=obj.person==='オリジナルキャラ'?customAvatarData:'';obj.keepCharacterSettings=$('keepCharacterSettings').checked;return obj}function applyProfile(data){clearWorkingCharacters();$('keepCharacterSettings').checked=data.keepCharacterSettings===true;if(generated)setPromptStale(true);customAvatarData=typeof data.customAvatarData==='string'&&/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(data.customAvatarData)&&data.customAvatarData.length<=400000?data.customAvatarData:'';refreshCustomAvatar();const defaults={customPerson:'',charName:'',charTrait:'',charVoice:'',charBackstory:'',relationship:'気心の知れた親友のように、遠慮なく本音で',tone:'自然でやさしい',length:'標準（理由と具体策）',avoid:'',memoryNotes:''};for(const id of profileFields){if($(id))$(id).value=typeof data[id]==='string'&&[...($(id).options||[])].length&&![...$(id).options].some(o=>o.value===data[id])?defaults[id]:(typeof data[id]==='string'?data[id]:defaults[id]);}for(const group of ['styles','outputs']){const selected=Array.isArray(data[group])?data[group]:(group==='styles'?['まず共感して話を聞いてほしい','気持ちを整理したい']:['今日からできる小さな一歩']);for(const el of $(group).querySelectorAll('input'))el.checked=selected.includes(el.value)}for(const key of ['person','personaGender']){const radios=[...document.querySelectorAll('input[name="'+key+'"]')];const target=key==='person'?(radios.some(r=>r.value===data.person)?data.person:(data.customPerson?'オリジナルキャラ':'親友')):data[key];const match=radios.find(r=>r.value===(key==='personaGender'&&(!target||target==='指定しない')?'男性':target));if(match)match.checked=true}$('personaSuggestion').textContent=isCustomSelected()?'オリジナルキャラを使用中です。話し方・距離感・性別は保存時の設定です。':(document.getElementById('advancedMode').getAttribute('aria-pressed')==='true'?'保存した性別・距離感を復元しました。詳しい設定を変更できます。':'保存したキャラ設定を復元しました。話し方などを変更するには「こだわり設定」を選んでください。');lastPerson=document.querySelector('input[name="person"]:checked')?.value||'親友';workingNames[lastPerson]=v('charName');workingTraits[lastPerson]=v('charTrait');captureCharacterSettings(lastPerson);if(isCustomSelected()&&v('customPerson')){$('charName').value=v('customPerson');workingNames[lastPerson]=v('customPerson')}syncGenderForPerson();updatePreview();profileStatus.textContent=(data.customAvatarData&&!customAvatarData?'画像は復元できませんでした。画像を選び直してください。':'キャラ設定と引き継ぎメモを呼び出しました。')}function refreshProfiles(selected=''){const sel=$('savedProfiles');sel.replaceChildren(new Option('削除するキャラを選択',''));for(const item of readProfiles())sel.add(new Option(item.charName||'名前なし',item.charName));sel.value=selected;refreshSavedTiles()}refreshProfiles();$('savedProfiles').addEventListener('change',()=>{clearTimeout(saveTimer);const name=$('savedProfiles').value;indicate(hasUnsavedChanges?'未保存の変更あり。切り替える前に保存してください。':'削除対象を選んでも、現在のキャラ設定は変わりません。',hasUnsavedChanges);profileStatus.textContent=name?'「'+name+'」を削除対象に選びました。削除する場合は「削除」を押してください。':'削除するキャラを選んでください。';});let saveTimer=null;let isApplying=false;let activeSavedName='';
const indicator=$('saveIndicator');let hasUnsavedChanges=false;let savedProfileSnapshot=null;function setSavedBaseline(){savedProfileSnapshot=JSON.stringify(profileData());hasUnsavedChanges=false;}function currentProfileDiffers(){return savedProfileSnapshot===null?true:JSON.stringify(profileData())!==savedProfileSnapshot;}
function indicate(message,dirty=false){indicator.textContent=message;indicator.classList.toggle('dirty',dirty)}
function markUnsaved(){clearTimeout(saveTimer);hasUnsavedChanges=currentProfileDiffers();indicate(hasUnsavedChanges?'未保存の変更あり。「この端末にキャラを保存（キャラ設定のみ）」を押してください。':activeSavedName?'保存済み（「'+activeSavedName+'」）':'キャラ設定は未保存です。',hasUnsavedChanges)}
function scheduleProfileSave(){markUnsaved()}
$('form').addEventListener('input',e=>{if(isApplying||e.target.id==='savedProfiles'||e.target.id==='problem')return;if(e.target.closest('.profile-box')||['customPerson','charTrait','relationship','tone','length','avoid','memoryNotes','keepCharacterSettings'].includes(e.target.id)||['person','personaGender'].includes(e.target.name)||e.target.closest('#styles')||e.target.closest('#outputs'))markUnsaved()});
$('form').addEventListener('change',e=>{if(isApplying||e.target.id==='savedProfiles')return;if(e.target.closest('.profile-box')||['customPerson','charTrait','relationship','tone','length','avoid','memoryNotes','keepCharacterSettings'].includes(e.target.id)||['person','personaGender'].includes(e.target.name)||e.target.closest('#styles')||e.target.closest('#outputs'))markUnsaved()});
$('saveImportedProfile').addEventListener('click',()=>{$('saveProfile').click()});$('saveProfile').addEventListener('click',()=>{const data=profileData();if(!data.charName&&data.customPerson){data.charName=data.customPerson;$('charName').value=data.charName}if(!data.charName){profileStatus.textContent='保存するときの名前を入力してください。';(isCustomSelected() ? $('customPerson') : $('charName')).focus();return}const all=readProfiles();let index=all.findIndex(x=>x.charName===data.charName);let renamed=false;
if(activeSavedName&&activeSavedName!==data.charName&&all.some(x=>x.charName===activeSavedName)){
 const oldName=activeSavedName;
 if(confirm('保存済みの「'+oldName+'」を「'+data.charName+'」に名前変更して上書きしますか？\n「キャンセル」を押すと、別キャラとして保存するか選べます。')){
   const conflict=all.findIndex(x=>x.charName===data.charName);
   if(conflict>=0&&conflict!==all.findIndex(x=>x.charName===oldName)&&!confirm('「'+data.charName+'」は既に保存されています。こちらも上書きしますか？'))return;
   const oldIndex=all.findIndex(x=>x.charName===oldName);
   all.splice(oldIndex,1);
   index=all.findIndex(x=>x.charName===data.charName);
   renamed=true;
 }else if(!confirm('「'+oldName+'」を残し、「'+data.charName+'」を別キャラとして保存しますか？'))return;
}
if(index>=0){if(!renamed&&!confirm('同じ名前のキャラを上書きしますか？'))return;all[index]=data}else{if(all.length>=30){profileStatus.textContent='保存は30件までです。不要なキャラを削除してください。';return}all.push(data)}if(writeProfiles(all)){$('importSaveNotice').classList.add('hidden');refreshProfiles(data.charName);activeSavedName=data.charName;setSavedBaseline();indicate('保存済み（「'+data.charName+'」）');profileStatus.textContent='「'+data.charName+'」をこのブラウザに保存しました。'}});$('deleteProfile').addEventListener('click',()=>{const name=$('savedProfiles').value;if(!name){profileStatus.textContent='削除するキャラを選択してください。';return}if(!confirm('「'+name+'」を削除しますか？'))return;const next=readProfiles().filter(x=>x.charName!==name);if(writeProfiles(next)){refreshProfiles();if(activeSavedName===name){activeSavedName='';savedProfileSnapshot=null;hasUnsavedChanges=true;indicate('未保存の変更あり。現在の画面のキャラは端末に保存されていません。',true)}else{indicate(hasUnsavedChanges?'未保存の変更あり。':activeSavedName?'保存済み（「'+activeSavedName+'」）':'キャラ設定は未保存です。',hasUnsavedChanges)}profileStatus.textContent='「'+name+'」を削除しました。'}});$('clearProfiles').addEventListener('click',()=>{if(!confirm('保存したすべてのキャラと引き継ぎメモをこのブラウザから削除しますか？この操作は元に戻せません。'))return;clearTimeout(saveTimer);if(writeProfiles([])){refreshProfiles();activeSavedName='';savedProfileSnapshot=null;hasUnsavedChanges=true;indicate('未保存の変更あり。保存済みキャラはすべて削除されました。',true);profileStatus.textContent='ブラウザ内の保存済みキャラをすべて削除しました。現在画面の設定は残っています。'}});$('exportProfile').addEventListener('click',()=>{const data=profileData();if(!data.charName&&data.customPerson)data.charName=data.customPerson;if(!data.charName){profileStatus.textContent='ファイル保存するキャラの名前を入力してください。';return}const blob=new Blob([JSON.stringify({format:'ai-chara-mate-profile-v1',profile:data},null,2)],{type:'application/json'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='ai-chara-profile.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);profileStatus.textContent='現在のキャラ「'+data.charName+'」1件をバックアップしました。保存済みの全キャラは含まれません。'});$('importProfile').addEventListener('change',async e=>{const file=e.target.files?.[0];if(!file)return;try{if(file.size>1024*1024)throw Error('設定ファイルが1MBを超えています');const previousSave = localStorage.getItem(STORAGE_KEY);
    const buffer = await file.arrayBuffer();
    if (localStorage.getItem(STORAGE_KEY) !== previousSave) { throw Error("読み込み中に保存内容が変更されました。上書きせず中止しました。最新の内容を確認してからやり直してください。"); }
    const obj=JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(buffer));if(obj.format!=='ai-chara-mate-profile-v1'||!obj.profile||typeof obj.profile!=='object'||Array.isArray(obj.profile)||typeof obj.profile.charName!=='string'||!obj.profile.charName.trim()||obj.profile.charName.length>60)throw Error('対応していないファイルです');for(const [key,limit] of Object.entries({customPerson:500,charName:60,relationship:250,tone:150,length:150,charTrait:240,charVoice:400,charBackstory:800,memoryNotes:6000,avoid:1000})){if(obj.profile[key]!==undefined&&(typeof obj.profile[key]!=='string'||obj.profile[key].length>limit))throw Error('設定データの形式または文字数が不正です')}for(const key of ['styles','outputs']){if(obj.profile[key]!==undefined&&(!Array.isArray(obj.profile[key])||obj.profile[key].length>30||obj.profile[key].some(x=>typeof x!=='string'||x.length>100)))throw Error('選択項目が不正です')}if(obj.profile.customAvatarData!==undefined&&(typeof obj.profile.customAvatarData!=='string'||(obj.profile.customAvatarData&&!/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(obj.profile.customAvatarData))||obj.profile.customAvatarData.length>400000))throw Error('画像データが不正か、保存可能な上限を超えています');clearTimeout(saveTimer);activeSavedName='';savedProfileSnapshot=null;hasUnsavedChanges=true;applyProfile(obj.profile);indicate('未保存の変更あり。読み込んだキャラを端末に保存してください。',true);$('saveRestoreMenu').open=true;$('importSaveNotice').classList.remove('hidden');profileStatus.textContent='バックアップファイルを読み込みました。この端末でも使い続ける場合は「この端末にキャラを保存（キャラ設定のみ）」を押してください。'}catch(err){profileStatus.textContent='読み込み失敗：'+err.message}e.target.value=''});async function copyAny(text,id){try{await navigator.clipboard.writeText(text);$(id).textContent='コピーしました。'}catch(e){$(id).textContent='コピーできませんでした。ブラウザの設定をご確認ください。'}}async function copySummaryRequestWithGuide(req){const btn=$('copySummaryRequest'),guide=$('summaryCopyGuide'),title=$('summaryCopyTitle'),message=$('summaryCopyMessage');btn.disabled=true;let success=false;try{if(navigator.clipboard&&navigator.clipboard.writeText){await navigator.clipboard.writeText(req);success=true}else throw Error('Clipboard API unavailable')}catch(e){try{const ta=document.createElement('textarea');ta.value=req;ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.focus();ta.select();success=document.execCommand('copy');ta.remove()}catch(e2){success=false}}finally{btn.disabled=false}guide.classList.remove('hidden');guide.classList.toggle('is-error',!success);if(success){btn.textContent='✓ コピーしました！';title.textContent='✓ コピーできました！';message.innerHTML='次は、<strong>現在相談しているAIのチャットに戻り</strong>、コピーした文章を貼り付けて送信してください。';$('handoffStatus').textContent='AIへの依頼文をコピーしました。'}else{btn.textContent='📋 AIへの依頼文をコピー（再試行）';title.textContent='コピーできませんでした';message.textContent='ブラウザのコピー権限をご確認のうえ、もう一度お試しください。';$('handoffStatus').textContent='コピーできませんでした。'} }$('copySummaryRequest').addEventListener('click',()=>{const req=`これまでの会話を、新しいチャットや別のAIでも同じ相談相手との会話を続けられるように、引き継ぎ文としてまとめてください。\n\n【含める内容】\n1. 相談相手の名前・性格・口調・呼び方・私との関係性\n2. これまで相談した主な悩みと背景\n3. 話し合ったこと・決めたこと・試したこと\n4. 今後も知っておいてほしい私の希望や考え方\n5. 現在の状況と、次回相談したいこと\n\n会話にない事実は作らず、推測は区別してください。個人情報は必要最小限にし、新しいチャットへそのまま貼れる簡潔な文章にしてください。`;copySummaryRequestWithGuide(req)});$('exportHandoff').addEventListener('click',()=>{const d=profileData();const note=`【キャラクター引き継ぎシート】
名前：${d.charName||'未設定'}
役割：${d.customPerson||d.person}
性別・雰囲気：${effectiveGender(d.person,d.personaGender)}
性格：${d.charTrait||'未設定'}
口調・呼び方：${d.charVoice||'未設定'}
背景・関係性：${d.charBackstory||'未設定'}
距離感：${d.relationship}
話し方：${d.tone}
前回までのあらすじ（引き継ぎメモ・任意）：${v('memoryNotes')||'なし'}
この設定を会話中は一貫させてください。過去の会話を知っているふりはせず、記載された情報のみを引き継いでください。`;copyAny(note,'handoffStatus')});const DRAFT_KEY='ai-chara-consultation-draft-v36';const LEGACY_DRAFT_KEY='ai-chara-problem-draft-v13';const DRAFT_OPT='ai-chara-draft-enabled-v13';
const DRAFT_FIELDS=['problem','when','feeling','context','goal','extra'];let lastSavedDraft=null;
function consultationDraft(){const data={};for(const id of DRAFT_FIELDS)data[id]=$(id).value;data.themes=checked('themes');data.questionFirst=$('questionFirst').checked;return data}
function draftString(data){return JSON.stringify({problem:data.problem||'',when:data.when||'',feeling:data.feeling||'',context:data.context||'',goal:data.goal||'',extra:data.extra||'',questionFirst:data.questionFirst!==false,themes:Array.isArray(data.themes)?[...data.themes].sort():[]})}
function updateDraftEditingStatus(){
 const now=draftString(consultationDraft());
 if(lastSavedDraft!==null&&now!==lastSavedDraft){$('draftStatus').textContent='一時保存後に相談内容が変更されています。「相談内容を一時保存」で保存し直してください。'}
 else if(lastSavedDraft!==null){$('draftStatus').textContent='相談内容は一時保存済み（このタブ内）。'}
 else{$('draftStatus').textContent='相談内容はまだ一時保存していません。'}
}
try{
 const raw=sessionStorage.getItem(DRAFT_KEY);
 if(raw!==null){
  const data=JSON.parse(raw);
  if(!data||typeof data!=='object'||Array.isArray(data))throw Error('invalid draft');
  for(const id of DRAFT_FIELDS){if(typeof data[id]==='string'){
   if($(id).tagName==='SELECT'){$(id).value=[...$(id).options].some(o=>o.value===data[id])?data[id]:''}
   else $(id).value=data[id].slice(0,$(id).maxLength>0?$(id).maxLength:10000);
  }}
  const themes=Array.isArray(data.themes)?data.themes:[];
  for(const input of $('themes').querySelectorAll('input'))input.checked=themes.includes(input.value);
  if(typeof data.questionFirst==='boolean')$('questionFirst').checked=data.questionFirst;
  lastSavedDraft=draftString(consultationDraft());$('draftStatus').textContent='一時保存した相談内容を復元しました。';
 }else{
  const old=sessionStorage.getItem(LEGACY_DRAFT_KEY);
  if(old!==null){$('problem').value=old;lastSavedDraft=draftString(consultationDraft());$('draftStatus').textContent='以前の一時保存から悩み本文を復元しました。必要なら相談内容を保存し直してください。';}
 }
 sessionStorage.removeItem(DRAFT_OPT);
}catch(e){$('draftStatus').textContent='一時保存を復元できませんでした。保存データを確認してください。'}
for(const id of DRAFT_FIELDS)$(id).addEventListener('input',updateDraftEditingStatus);
$('questionFirst').addEventListener('change',updateDraftEditingStatus);
$('themes').addEventListener('change',updateDraftEditingStatus);
$('feeling').addEventListener('change',updateDraftEditingStatus);
if(!$('draftStatus').textContent)updateDraftEditingStatus();
$('saveDraft').addEventListener('click',()=>{
 const data=consultationDraft();
 if(!data.problem.trim()&&!data.when.trim()&&!data.feeling&&!data.context.trim()&&!data.goal.trim()&&!data.extra.trim()&&!data.themes.length){$('draftStatus').textContent='保存する相談内容を入力してください。';$('problem').focus();return;}
 try{sessionStorage.setItem(DRAFT_KEY,JSON.stringify(data));sessionStorage.removeItem(LEGACY_DRAFT_KEY);sessionStorage.removeItem(DRAFT_OPT);lastSavedDraft=draftString(data);$('draftStatus').textContent='相談内容全体を一時保存しました。再読み込みしても復元できます。';}
 catch(e){$('draftStatus').textContent='一時保存できませんでした。ブラウザの保存設定をご確認ください。';}
});
$('clearDraft').addEventListener('click',()=>{
 try{sessionStorage.removeItem(DRAFT_KEY);sessionStorage.removeItem(LEGACY_DRAFT_KEY);sessionStorage.removeItem(DRAFT_OPT);lastSavedDraft=null;$('draftStatus').textContent='一時保存データを削除しました。現在の入力内容は残っています。';}
 catch(e){$('draftStatus').textContent='削除できませんでした。';}
});
$('clearProblem').addEventListener('click',()=>{const hasContent=Boolean(v('problem')||v('when')||v('feeling')||v('context')||v('goal')||v('extra')||!$('questionFirst').checked||document.querySelector('#themes input:checked')||(()=>{try{return Boolean(sessionStorage.getItem(DRAFT_KEY)||sessionStorage.getItem(LEGACY_DRAFT_KEY))}catch(e){return false}})());if(!hasContent){$('status').textContent='消す相談内容はありません。';return;}if(!confirm('相談テーマ・悩み・時期・気持ち・状況・今回の目標・追加指示・確認質問の設定・一時保存を削除しますか？ キャラ設定と保存済みキャラは残ります。'))return;clearTimeout(saveTimer);$('problem').value='';$('when').value='';$('feeling').value='';$('context').value='';$('goal').value='';$('extra').value='';$('questionFirst').checked=true;document.querySelectorAll('#themes input').forEach(el=>{el.checked=false});try{sessionStorage.removeItem(DRAFT_KEY);sessionStorage.removeItem(LEGACY_DRAFT_KEY);sessionStorage.removeItem(DRAFT_OPT);lastSavedDraft=null;$('draftStatus').textContent='一時保存データを削除しました。';}catch(e){$('draftStatus').textContent='一時保存を削除できませんでした。'}if(generated)setPromptStale(true);$('status').textContent='相談内容を消しました。キャラ設定はそのままです。';$('problem').focus();});$('reset').addEventListener('click',()=>{if(!confirm('悩み・キャラの入力設定・オリジナル画像・このタブの悩みの一時保存をすべてリセットしますか？（端末に保存済みのキャラは削除されません）'))return;$('importSaveNotice').classList.add('hidden');$('form').reset();customAvatarData='';$('customAvatarFile').value='';refreshCustomAvatar();updateAvatarStatus('オリジナル画像も解除しました。保存済みのキャラは削除していません。');try{sessionStorage.removeItem(DRAFT_KEY);sessionStorage.removeItem(LEGACY_DRAFT_KEY);sessionStorage.removeItem(DRAFT_OPT);lastSavedDraft=null;$('draftStatus').textContent='一時保存データも削除しました。';}catch(e){$('draftStatus').textContent='一時保存データを削除できませんでした。ブラウザの設定をご確認ください。';}suggestForPerson('親友');syncGenderForPerson();refreshCustomTile();updatePreview();$('savedProfiles').value='';generated='';setPromptStale(false);$('prompt').textContent='';$('result').classList.add('hidden');$('copyNext').classList.add('hidden');profileStatus.textContent='';$('handoffStatus').textContent='';$('summaryCopyGuide').classList.add('hidden');$('summaryCopyGuide').classList.remove('is-error');activeSavedName='';savedProfileSnapshot=null;hasUnsavedChanges=false;clearWorkingCharacters();lastPerson='親友';indicate('キャラ設定は未保存です。',false);$('copySummaryRequest').textContent='📋 AIへの依頼文をコピー';openPage('home')});if(savedProfileSnapshot===null){savedProfileSnapshot=JSON.stringify(profileData());hasUnsavedChanges=false;}const navigation=document.querySelector('nav');
for(const [key,title,path] of [
 ['home','ホーム','M3 10 12 3 21 10V21H15V14H9V21H3Z'],
 ['gallery','探す','M16 16 21 21M18 10A8 8 0 1 1 2 10A8 8 0 1 1 18 10'],
 ['speak','相談する','M4 4H20V17H11L5 21V17H3V4ZM8 9H16M8 12H13'],
 ['library','マイキャラ','M12 21 4 13C-3 5 7 0 12 7 17 0 27 5 20 13Z'],
 ['settings','設定','M3 6H8M12 6H21M3 17H13M17 17H21M12 6A2 2 0 1 1 8 6A2 2 0 1 1 12 6M17 17A2 2 0 1 1 13 17A2 2 0 1 1 17 17']
])navigation.insertAdjacentHTML('beforeend','<button data-page="'+key+'"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="'+path+'"/></svg>'+title+'</button>');
function openPage(page){
 document.querySelectorAll('.page').forEach(x=>x.hidden=x.id!==page);
 for(const b of navigation.children)b.setAttribute('aria-current',b.dataset.page===({edit:'gallery',output:'speak'}[page]||page)?'page':'false');
 if(page==='speak'){ $('error').textContent='';
  $('partner').replaceChildren(...[...$('characterPreview').children].map(x=>x.cloneNode(true)),'変更 ›');
 }
 $('empty').hidden=!!readProfiles().length;
 $(page).tabIndex=-1;$(page).focus({preventScroll:true});window.scrollTo(0,0);
}
document.querySelectorAll('[data-page]').forEach(b=>b.onclick=()=>openPage(b.dataset.page));
document.querySelectorAll('[data-create]').forEach(b=>b.onclick=()=>{chooseCustom();openPage('edit')});
$('goToConsult').onclick=()=>openPage('speak');
$('fastSave').onclick=()=>{$('saveRestoreMenu').open=true;$('saveProfile').click();$('profileStatus').scrollIntoView({block:'center'})};
$('restore').onclick=()=>{openPage('edit');$('saveRestoreMenu').open=true;$('saveRestoreMenu').querySelectorAll('details').forEach(x=>x.open=true);$('saveRestoreMenu').scrollIntoView()};
const tiles=[...$('people').children];
let selectedGroup=null;
const savedMatches=document.createElement("div");
savedMatches.className="avatar-grid";savedMatches.id="savedMatches";
$("people").before(savedMatches);
function filterPeople(){
 const normalize=v=>v.normalize("NFKC").toLowerCase();
 const query=normalize($("personSearch").value.trim());
 let count=0;
 tiles.forEach((tile,i)=>{
   tile.hidden=i===25||!!selectedGroup&&!selectedGroup.includes(i)||!normalize(tile.textContent).includes(query);
   if(!tile.hidden)count++;
 });
 savedMatches.replaceChildren();
 if(query&&!selectedGroup){
   for(const item of readProfiles().filter(x=>normalize(x.charName+" "+(x.person||"")).includes(query))){
     const b=document.createElement('button');b.type='button';b.textContent="保存済み　"+item.charName;
     b.onclick=()=>{
       if(!showAllSavedTiles){showAllSavedTiles=true;refreshSavedTiles()}
       const match=[...$("savedCharacterTiles").querySelectorAll('button')].find(x=>x.querySelector('.who')?.textContent===item.charName);
       if(match)match.click();else filterPeople()
     };
     savedMatches.append(b);count++;
   }
 }
 $("personCount").textContent=count?count+"人":"条件に合う相手がいません。分類や検索語を変えてください。";
}
$("personSearch").addEventListener("input",filterPeople);
for(const tile of tiles){
 tile.tabIndex=0;tile.setAttribute('role','button');
 const input=tile.querySelector('input');input.tabIndex=-1;
 tile.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();input.click()}};
}
$('generate').addEventListener('click',e=>{
 if(!v('problem').trim()){
  e.stopImmediatePropagation();$('error').textContent='相談したいことをひと言書いてみましょう。';$('problem').focus()
 }
},true);
$('problem').addEventListener('input',()=>{$('error').textContent=''});
$('form').addEventListener('submit',e=>e.preventDefault());

$('people').addEventListener('click',e=>{if(e.target.name==='person')queueMicrotask(()=>openPage('edit'))});
function chip(group,label,act){
 const b=document.createElement('button');b.type='button';b.textContent=label;
 $(group).append(b);b.onclick=()=>{for(const x of $(group).children)x.setAttribute('aria-pressed',String(x===b));act()};return b
}
for(const [category,indices] of [['すべて',null],['物語・動物',[10,11,12,13,14,24]],['身近な人',[0,1,2,3,4,5,6,7,8]],['パートナー',[15,16,17,18,19,20,21,22]],['相談役',[9,23]]]){
 chip('filters',category,()=>{selectedGroup=indices;filterPeople()});
}
$('filters').firstChild.click();
for(const [label,trait,voice,reply] of recipeExamples)chip('recipes',label,()=>{for(const [id,value] of [['charTrait',trait],['charVoice',voice]]){$(id).value=value;$(id).dispatchEvent(new Event('input',{bubbles:true}))}$('sampleReplyText').textContent=reply;$('characterFit').textContent=label+'の作例'});
$('charVoice').addEventListener('input',()=>{if(isCustomSelected())updateSample('')});
for(const [i,label,line] of [
 [1,'親友','そっか、しんどかったね。今は反省会より、まず君の話を聞きたいな。'],
 [12,'知性派','一度の失敗と、君の価値は別の話だよ。何が起きたか、一緒に整理しよう。'],
 [13,'癒やし系','今日は心もくたくただね。あったかいものを飲みながら、少し休もうか。'],
 [8,'先輩','私にもそんな日があったよ。明日の朝、誰に何を伝えるかだけ決めておこうか。'],
 [24,'ことら','道に迷ったら、いったん地図を広げよう。今いちばん気になってるのはどこかな？']
]){
 const img=tiles[i].querySelector('img').cloneNode();img.alt='';
 const b=chip('compare',label,()=>{
  const p=document.createElement('p'),strong=document.createElement('strong');strong.textContent=label;p.append(strong,line);
  $('answer').replaceChildren(img.cloneNode(),p);$('talk').onclick=()=>{tiles[i].querySelector('input').click();queueMicrotask(()=>openPage('speak'))};
 });b.prepend(img);
}
$('compare').firstChild.click();
openPage('home');

})();