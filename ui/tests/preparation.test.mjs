import {bindDetailNavigation,readPageParams} from '../native-state.js';
import {createSessionId} from '../src/shared/browser/session-id.js';
// BGMのシーク・取得待ちの取消、編成設定の復元、速度と表示比率の回帰。
import assert from 'node:assert/strict';
import {createAudioPreview} from '../src/shared/browser/audio-preview.js';
import {readSortiePreferences,toggleSortieItem,sortieEnemyLinksHtml,sortieItemsHtml} from '../sortie-view.js';
import {readFileSync} from 'node:fs';
import {selectBattleArtwork} from '../battle-support.js';
import {battleViewportWidth,phoneCanvasSize,phoneHudPoint,battlePlaybackRate} from '../battle-view.js';

const local={getItem:()=>JSON.stringify({formation:7,items:{speedup:true},speed:3})},session={getItem:()=>JSON.stringify({formation:1,speed:2})};
assert.equal(readSortiePreferences(local,session).formation,7);assert.equal(readSortiePreferences(local,session).speed,3);
assert.equal(readSortiePreferences({getItem(){throw Error('blocked');}},session).formation,1);
const items={};let speed=2;speed=toggleSortieItem(items,speed,'speedup');assert.equal(speed,2);assert.equal(items.speedup,true);speed=toggleSortieItem(items,speed,'speedup');assert.equal(speed,3);speed=toggleSortieItem(items,speed,'speedup');assert.equal(items.speedup,false);
const manifest=JSON.parse(readFileSync(new URL('../images/native-battle/manifest.json',import.meta.url),'utf8').replace(/^\uFEFF/,''));
const originalHashes={[manifest.soundSource.path]:manifest.soundSource.sha256};
for(const atlas of Object.values(manifest.atlases))for(const [path,source] of Object.entries(atlas.sources))originalHashes[path]=source.sha256;
assert.deepEqual(selectBattleArtwork(manifest,originalHashes).differences,[]);
const currentHashes={...originalHashes};
const updatedAtlases=['img100_ja','img015','img031_ja'];
for(const name of updatedAtlases)Object.assign(currentHashes,manifest.atlases[name].compatibleSources);
const currentArtwork=selectBattleArtwork(manifest,currentHashes);
assert.equal(currentArtwork.soundMatches,true);
assert.deepEqual(currentArtwork.differences,[]);
for(const name of updatedAtlases)assert.equal(currentArtwork.atlas.atlases[name].url,'/api/asset/'+manifest.atlases[name].image);
delete currentHashes['ImageData/img015.imgcut'];
const fallback=selectBattleArtwork(manifest,currentHashes);
assert.equal(fallback.atlas.atlases.img015.url,manifest.atlases.img015.url);
assert.ok(fallback.differences.some(({path,missing})=>path==='ImageData/img015.imgcut'&&missing));
for(const [on,speed,cut] of [[false,2,6],[true,2,0],[true,3,16]]){
 const rect=manifest.atlases.mapicon.rects[cut],markup=sortieItemsHtml(manifest,{speedup:on},speed).split('</button>')[0];
 const size=cut===16?41:36;
 assert.ok(markup.includes('width="'+size+'" height="'+size+'"'));
 assert.ok(markup.includes('viewBox="'+rect.join(' ')+'" overflow="hidden"'));
 assert.ok(markup.includes('aria-label="スピードアップ'));
 assert.doesNotMatch(markup,/>[^<]*スピードアップ/);
}
for(const [ratio,expected]of [['20:9',1422],['16:9',1138],['18:9',1280],['21:9',1493]]){assert.equal(battleViewportWidth(ratio,300,600),expected);assert.equal(battleViewportWidth(ratio,1600,600),expected);}
assert.equal(battleViewportWidth('auto',960,640),960);assert.equal(battleViewportWidth('unknown',960,640),1422);
assert.deepEqual(phoneCanvasSize(1422,{width:800,height:360},3),[2400,1080]);
assert.deepEqual(phoneCanvasSize(1920,{width:1920,height:640},3),[5760,1920]);
assert.deepEqual(phoneCanvasSize(1422,{width:800,height:360},1),[800,360]);
assert.deepEqual(phoneHudPoint({x:70,y:550},1422,{left:34,right:12},2),{x:36,y:550});
assert.deepEqual(phoneHudPoint({x:1280,y:550},1422,{left:34,right:12},2),{x:1292,y:550});
assert.deepEqual(phoneHudPoint({x:700,y:550},1422,{left:34,right:12},2),{x:700,y:550});
class AudioMock{
 constructor(){this.dataset={source:'/api/stage-audio/193'};this.paused=true;this.duration=NaN;this.currentTime=0;}
 load(){assert.ok(this.src.startsWith('blob:'));this.duration=120;this.onloadedmetadata?.();}
 play(){this.paused=false;this.onplay?.();return Promise.resolve();}
 pause(){this.paused=true;this.onpause?.();}
 removeAttribute(){delete this.src;}
}
const make=()=>{const audio=new AudioMock(),button={},seek=new EventTarget(),time={};seek.value='0';const player=createAudioPreview(audio,button,seek,time,()=>{});return {audio,button,seek,time,player};};
const originalFetch=globalThis.fetch;globalThis.fetch=async()=>({ok:true,blob:async()=>new Blob(['ogg'])});
try{
 const a=make();await a.player.toggle();assert.equal(a.audio.paused,false);assert.equal(a.seek.disabled,false);
 a.seek.dispatchEvent(new Event('pointerdown'));a.seek.value='75';a.seek.dispatchEvent(new Event('input'));assert.equal(a.audio.currentTime,90);
 a.audio.currentTime=1;a.audio.ontimeupdate();assert.equal(a.seek.value,'75');
 a.seek.dispatchEvent(new Event('change'));assert.equal(a.audio.currentTime,90);a.player.pause();assert.equal(a.audio.paused,true);a.player.dispose();assert.equal(a.audio.src,undefined);
 let finish;globalThis.fetch=()=>new Promise(resolve=>finish=resolve);const b=make(),waiting=b.player.toggle();b.player.dispose();finish({ok:true,blob:async()=>new Blob(['ogg'])});await waiting;assert.equal(b.audio.paused,true);assert.equal(b.audio.src,undefined);
}finally{globalThis.fetch=originalFetch;}
console.log('seek, cancellation, saved formation, speed cycle and aspect settings passed');

// 一時枠は上の最小空き番号だけに手動で移り、既存設定を破壊しない。
const {addFormationMember,moveTrayMember}=await import('../formation-tray.js');
const slots=Array.from({length:10},(_,i)=>({unitId:i,level:60,orbs:[17]})),tray=Array(5).fill(null),member={unitId:50,level:31,orbs:[12]};
assert.deepEqual(addFormationMember(slots,tray,member),{group:'tray',index:0,changed:true});
slots[7]=null;slots[3]=null;assert.equal(tray[0],member);assert.equal(moveTrayMember(slots,tray,0),3);assert.equal(slots[3],member);assert.equal(tray[0],null);
assert.deepEqual(addFormationMember(slots,tray,{unitId:2}),{group:'slots',index:2,changed:false});assert.deepEqual(slots[2].orbs,[17]);
assert.equal(addFormationMember(slots,tray,{unitId:51}).index,7);
for(let mode=0;mode<=2;++mode){assert.equal(battlePlaybackRate(0,mode),1);assert.equal(battlePlaybackRate(20,mode)*(mode+1),20);}
console.log('formation tray and absolute playback rate passed');

assert.equal(createSessionId({getRandomValues:bytes=>bytes.fill(0)}),'00000000-0000-4000-8000-000000000000');

// custom schemeのoriginはnullになり得る。履歴の保存に無効なbaseを渡さない。
const oldLocation=globalThis.location,oldDocument=globalThis.document,oldSession=globalThis.sessionStorage;
const saved=new Map(),handlers=[];
globalThis.location=new URL('kbcs://localhost/pages/unit-search/');
globalThis.document={addEventListener:(name,handler)=>handlers.push(handler)};
globalThis.sessionStorage={setItem:(key,value)=>saved.set(key,value)};
bindDetailNavigation('unit-detail','/pages/unit-detail/',()=>new URLSearchParams('id=42'));
handlers[0]({target:{closest:()=>({href:'kbcs://localhost/pages/unit-detail/?id=42'})}});
assert.equal(saved.get('kbcs:view:unit-detail:42'),'id=42');
const spawn={enemy:61,health:200,attack:225};
const sortieEnemies=sortieEnemyLinksHtml({enemies:[61],spawns:[spawn,spawn,{...spawn,attack:250}]},{stars:[100,150]},2,{imageBase:'/api/asset/',enemies:[{id:61,name:'敵',icon:'enemy.png'}]});
const links=[...sortieEnemies.matchAll(/href="([^"]+)"/g)].map(([,href])=>href.replaceAll('&amp;','&'));
assert.equal(links.length,2);
const oldHistory=globalThis.history;
globalThis.history={replaceState(){}};
globalThis.location=new URL(links[0],'kbcs://localhost/');
globalThis.sessionStorage.getItem=()=>'?health=100&attack=100&nativeCrown=100&same=true';
const rates=readPageParams('enemy-detail');
assert.deepEqual(['health','attack','nativeCrown','same'].map(key=>rates.get(key)),['200','225','150','false']);
globalThis.history=oldHistory;
globalThis.location=oldLocation;globalThis.document=oldDocument;globalThis.sessionStorage=oldSession;

// 円単位の価格を桁落ちさせず、編集と準備で同じ値引き済み結果を描く。
const {createFormationView}=await import('../formation-view.js');
const {resolveFormationMember}=await import('../formation-model.js');
const {stageDeployment}=await import('../battle-support.js');
const artwork=JSON.parse(readFileSync(new URL('../images/native-formation/manifest.json',import.meta.url),'utf8').replace(/^\uFEFF/,''));
const unit={id:45,rarity:1,orbSlots:0,forms:[{index:0,name:'a',icon:'a.png',cost:300},{index:1,name:'b',icon:'b.png',cost:600}],talents:[]};
const stored={unitId:45,form:2,level:50,plus:0,talents:{},orbs:[]},document={slots:[stored,...Array(9).fill(null)],cannon:{id:0}},db={units:[unit],imageBase:'/api/asset/'};
assert.equal(resolveFormationMember(unit,stored).form,1);assert.equal(stored.form,2);
const paint=createFormationView(db,artwork),deployment={slots:Array.from({length:10},()=>({cost:4500,reasons:0}))};
for(const preview of [false,true])assert.equal((paint(document,{deployment,preview}).match(/native-formation\/img023_ja.png/g)||[]).length,5);
const fetchBefore=globalThis.fetch;
globalThis.fetch=async(path,options)=>{const input=JSON.parse(options.body);assert.equal(input.costs[0].raw,600);assert.equal(input.costs[0].reduction,100);return {ok:true,json:async()=>({costs:[750,...Array(9).fill(0)],checks:[0,0]})};};
try{
 unit.talents=[{index:0,effect:{key:'cost'},values:[[100,0,0,0]]}];unit.forms.push({index:2,name:'c',icon:'c.png',cost:600});stored.talents={0:1};
 const costs=await stageDeployment(db,null,null,null,document);assert.equal(costs.slots[0].cost,750);
}finally{globalThis.fetch=fetchBefore;}
const {swapTrayMember}=await import('../formation-tray.js');
const pending=tray[0]={unitId:99,level:33,talents:{2:7},orbs:[5]},previous=slots[1];
assert.equal(swapTrayMember(slots,tray,0,1),true);assert.equal(slots[1],pending);assert.equal(tray[0],previous);
assert.equal(swapTrayMember(slots,tray,0,-1),false);
for(const mode of [0,1,2])assert.ok(Math.abs(battlePlaybackRate(.1,mode)*(mode+1)-.1)<1e-10);
console.log('price units, discounts, unavailable forms, tray swap and slow playback passed');

// 合計Lv60境界と、空の一時枠への逆方向の移動も個別設定を保持する。
const advanced={...unit,rarity:4,forms:[...unit.forms,{index:3}],talents:[{index:1,limit:1}]};
const advancedMember={...stored,form:3,level:59,plus:1,talents:{1:10}};
assert.equal(resolveFormationMember(advanced,advancedMember).form,3);
assert.equal(resolveFormationMember(advanced,advancedMember).talents[1],10);
assert.equal(resolveFormationMember(advanced,{...advancedMember,plus:0}).form,2);
assert.equal(resolveFormationMember(advanced,{...advancedMember,plus:0}).talents[1],0);
const reverseSlots=[pending,null],reverseTray=[null,previous];
assert.equal(swapTrayMember(reverseSlots,reverseTray,0,0),true);
assert.equal(reverseSlots[0],null);assert.equal(reverseTray[0],pending);
assert.equal(swapTrayMember(reverseSlots,reverseTray,1,1),true);
assert.equal(reverseSlots[1],previous);assert.equal(reverseTray[1],null);
assert.equal(swapTrayMember(reverseSlots,reverseTray,-1,0),false);
console.log('total level unlock and bidirectional tray transfers passed');

// 原本19要素の番号表と追加の20画像。21以降も文字フォントへ戻さない。
for(const [index,cut]of [[1,44],[10,53],[11,113],[16,125],[17,126],[18,138],[19,140],[20,141]]){
 assert.ok(paint(document,{index}).includes('viewBox="'+artwork.atlases.img029_ja.rects[cut].join(' ')+'"'));
}
for(const index of [21,100,1234])assert.ok(!paint(document,{index}).includes('>'+index+'</text>'));
assert.ok(!paint(document,{preview:true}).includes('data-action="cannon"'));

// 共用ジェスチャーは浮遊画像をbodyへ出し、取消で個別設定ごと戻す。準備では枠外でも削除しない。
const {createFormationReorder}=await import('../formation-reorder.js');
const beforeWindow=globalThis.window,beforeInterval=globalThis.setInterval;
let tick,overlay=null,selected=-1,commits=0;
const events={},capture=new Set(),a={unitId:1,level:59,plus:1,orbs:[17]},b={unitId:2,level:40,orbs:[]};
const editing={...document,slots:[a,b,...Array(8).fill(null)]};
const surface={addEventListener:(name,callback)=>events[name]=callback,querySelector:()=>({getBoundingClientRect:()=>({left:0,top:0,width:1188,height:278})}),setPointerCapture:id=>capture.add(id),hasPointerCapture:id=>capture.has(id),releasePointerCapture:id=>capture.delete(id)};
globalThis.window={addEventListener(){},document:{createElement:()=>({style:{},setAttribute(){},remove(){overlay=null;}}),body:{append:value=>overlay=value}}};
globalThis.setInterval=callback=>{tick=callback;};
try{
 let reorder;
 reorder=createFormationReorder(surface,{getDocument:()=>editing,getDeployment:()=>deployment,paint,allowRemove:false,onSelect:slot=>selected=slot,onDraw:()=>reorder.renderFloating(),onCommit:()=>++commits});
 const pointer=(type,slot,x,y)=>events[type]({target:{closest:()=>({dataset:{slot}})},button:0,pointerId:7,clientX:x,clientY:y});
 pointer('pointerdown',0,320,120);for(let i=0;i<4;++i)tick();assert.equal(overlay,null);
 tick();assert.ok(overlay);assert.equal(reorder.view.hiddenSlot,0);assert.equal(overlay.style.left,'290px');
 pointer('pointermove',0,470,120);tick();assert.equal(selected,1);assert.deepEqual(editing.slots.slice(0,2),[b,a]);
 events.pointercancel();assert.equal(overlay,null);assert.equal(reorder.active,false);assert.equal(editing.slots[0],a);assert.equal(commits,0);
 pointer('pointerdown',0,320,120);for(let i=0;i<5;++i)tick();pointer('pointermove',0,470,120);tick();pointer('pointerup',0,470,120);
 assert.equal(commits,1);assert.equal(editing.slots[1],a);for(let i=0;i<12;++i)tick();assert.equal(overlay,null);
 pointer('pointerdown',1,470,120);for(let i=0;i<5;++i)tick();pointer('pointermove',1,470,500);tick();pointer('pointerup',1,470,500);for(let i=0;i<16;++i)tick();
 assert.equal(editing.slots[1],a);assert.equal(commits,1);assert.equal(overlay,null);
}finally{globalThis.window=beforeWindow;globalThis.setInterval=beforeInterval;}
console.log('native slot number sprites, global drag overlay, reorder cancellation and preparation drops passed');

// 1段時だけ下段のキーを表示中5枠へ対応させ、編成番号との対応を保持する。
const {defaultBattleKeys,battleKeyAction,normalizeBattleKeys}=await import('../keyboard.js');
assert.deepEqual(battleKeyAction('KeyD',defaultBattleKeys,{rows:2,page:0}),{target:0});
assert.deepEqual(battleKeyAction('KeyM',defaultBattleKeys,{rows:2,page:0}),{target:9});
assert.equal(battleKeyAction('KeyD',defaultBattleKeys,{rows:1,page:0}),null);
assert.deepEqual(battleKeyAction('KeyC',defaultBattleKeys,{rows:1,page:0}),{target:0});
assert.deepEqual(battleKeyAction('KeyM',defaultBattleKeys,{rows:1,page:1}),{target:9});
assert.deepEqual(battleKeyAction('Space',defaultBattleKeys,{rows:1,page:0}),{control:4});
assert.equal(battleKeyAction('Space',defaultBattleKeys,{rows:2,page:0}),null);
assert.equal(normalizeBattleKeys({wallet:'invalid'}).wallet,'KeyX');
assert.equal(normalizeBattleKeys({wallet:''}).wallet,'');

// 固定所持金の既定・上書き・0円と、不正値を検査する。
const {sortieFixedMoney}=await import('../sortie-view.js');
const fixedMap={rules:[{id:0,parameters:[25000]}]};
assert.equal(sortieFixedMoney({rules:[]}),null);assert.equal(sortieFixedMoney(fixedMap),25000);assert.equal(sortieFixedMoney(fixedMap,0),0);assert.equal(sortieFixedMoney(fixedMap,10000000),10000000);
for(const value of [-1,1.5,NaN,10000001])assert.throws(()=>sortieFixedMoney(fixedMap,value));
const {sceneGestureView,sceneKeyboardView}=await import('../src/features/stages/scene-controls.js');
const camera={center:3000,zoom:1,minimum:.5,maximum:1,viewport_width:1000};
assert.equal(sceneKeyboardView(camera,'cameraLeft').center,2900);assert.equal(sceneKeyboardView(camera,'cameraRight').center,3100);assert.equal(sceneKeyboardView(camera,'cameraIn').zoom,1);
assert.equal(sceneKeyboardView({...camera,zoom:.5},'cameraOut').zoom,.5);
const wideBattle={center:1000,width:2000,zoom:.49,minimum:.49,maximum:.8803,cameraWidth:960,viewport_width:1422};
assert.equal(sceneGestureView(wideBattle,{x:600,distance:2},{x:1300,distance:1},{left:0,width:1422}).center,480/.49);
assert.equal(sceneGestureView(wideBattle,{x:1300,distance:2},{x:600,distance:1},{left:0,width:1422}).center,480/.49+40.8);
// 自動セットで移る既存キャラのLv・本能・玉はそのまま保持する。
const {applyComboPlan,activeFormationCombos}=await import('../formation-combos.js');
const comboMember={unitId:45,form:2,level:59,plus:1,talents:{0:5},orbs:[12]};
const comboDatabase={units:[unit],combos:[{id:0,members:[{id:45,form:2}]}]};
const applied=applyComboPlan(comboDatabase,[comboMember,...Array(9).fill(null)],{slots:[-1,45,...Array(8).fill(-1)]});
assert.deepEqual(applied[1],comboMember);assert.notEqual(applied[1],comboMember);assert.equal(activeFormationCombos(comboDatabase,applied).length,1);
console.log('fixed money, camera keys and preserved combo member settings passed');

// OSのリピート回数ではなく経過秒で等速移動し、ホイールの連続入力も合算する。
const {createSceneMotion}=await import('../src/features/stages/scene-controls.js');
function pan(steps){const motion=createSceneMotion();motion.key('cameraRight',true);let view={...camera,width:8000};for(let i=0;i<steps;++i)view={...view,...motion.step(view,1/steps)};motion.key('cameraRight',false);assert.equal(motion.step(view,1/60),null);return view;}
assert.ok(Math.abs(pan(60).center-pan(30).center)<1e-8);assert.ok(Math.abs(pan(60).center-3600)<1e-8);
const motion=createSceneMotion(),rect={left:0,width:1000};let smooth={...camera,zoom:.5,maximum:2,width:8000};
motion.zoom(smooth,{zoom:.6},750,rect);motion.zoom(smooth,{zoom:.6},750,rect);
const anchor=smooth.center+250/smooth.zoom;
for(let i=0;i<12;++i)smooth={...smooth,...motion.step(smooth,.01)};
assert.ok(Math.abs(smooth.zoom-.72)<1e-8);assert.ok(Math.abs(smooth.center+250/smooth.zoom-anchor)<1e-8);
motion.key('cameraLeft',true);motion.clear();assert.equal(motion.step(smooth,.05),null);
console.log('constant camera speed, accumulated wheel zoom and cursor anchor passed');
