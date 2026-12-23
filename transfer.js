
/* 画像転送はブラウザ内のみで処理し、外部AIへの自動送信は行いません。 */
(()=>{'use strict';
 const byId=id=>document.getElementById(id);
 const status=byId('characterImageStatus');
 const copyButton=byId('copyCharacterImage');
 const saveButton=byId('downloadCharacterImage');
 function selectedPortrait(){return byId('characterPreview')?.querySelector('img.preview-portrait');}
 function updateTransferPreview(){
   const src=selectedPortrait();const target=byId('transferPortrait');
   if(!src||!src.getAttribute('src')){target.removeAttribute('src');return;}
   target.src=src.src;
   target.alt=src.alt||'選択中のキャラクター画像';
   const title=byId('characterPreview')?.querySelector('strong');
   byId('transferCharacterName').textContent=title?.textContent||'選択中のキャラ';
   status.textContent='';
 }
 async function portraitPng(){
   updateTransferPreview();
   const image=byId('transferPortrait');
   if(!image.src)throw Error('画像がありません。キャラを選び直してください。');
   // 元画像が別ファイルの場合も、現在表示中の画像をそのままPNGに変換する。
   const picture=new Image();picture.crossOrigin='anonymous';picture.src=image.src;
   await picture.decode();
   const canvas=document.createElement('canvas');
   canvas.width=picture.naturalWidth;canvas.height=picture.naturalHeight;
   if(!canvas.width||!canvas.height)throw Error('画像を読み込めませんでした。');
   const ctx=canvas.getContext('2d');if(!ctx)throw Error('画像処理を開始できませんでした。');
   ctx.drawImage(picture,0,0);
   return await new Promise((resolve,reject)=>canvas.toBlob(blob=>blob?resolve(blob):reject(Error('画像を変換できませんでした。')),'image/png'));
 }
 async function act(button,operation){
   button.disabled=true;status.textContent='画像を準備しています…';
   try{
     const blob=await portraitPng();
     if(operation==='copy'){
       if(!window.isSecureContext||!navigator.clipboard?.write||typeof ClipboardItem==='undefined')throw Error('このブラウザでは画像コピーを利用できません。「画像を保存」をお使いください。');
       await navigator.clipboard.write([new ClipboardItem({'image/png':blob})]);
       status.textContent='キャラ画像をコピーしました。AIのチャット入力欄で貼り付けてください。';
     }else{
       const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;
       a.download='ai-soudan-character.png';document.body.append(a);a.click();a.remove();
       setTimeout(()=>URL.revokeObjectURL(url),10000);
       status.textContent='キャラ画像を保存しました。AIのチャットに画像ファイルを添付してください。';
     }
   }catch(error){status.textContent=error?.message||'画像を処理できませんでした。画像ファイルが公開先にあるかご確認ください。';}
   finally{button.disabled=false;}
 }
 copyButton.addEventListener('click',()=>act(copyButton,'copy'));
 saveButton.addEventListener('click',()=>act(saveButton,'save'));
 byId('generate').addEventListener('click',()=>{if(!byId('result').classList.contains('hidden'))updateTransferPreview();});
 const preview=byId('characterPreview');
 if(preview)new MutationObserver(()=>{if(!byId('result').classList.contains('hidden'))updateTransferPreview();}).observe(preview,{childList:true,subtree:true,attributes:true,attributeFilter:['src']});
 updateTransferPreview();
})();
