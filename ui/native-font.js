// 旧経路のCanvasとCSSで配布フォントを優先する。
const roboto='KBCS Roboto',noto='KBCS Noto CJK JP',notoBold='KBCS Noto CJK JP Bold';
export const battleTextWeight=700;
export const nativeFont=size=>`400 ${size}px "${roboto}", "${noto}", sans-serif`;
export const battleFont=size=>`${battleTextWeight} ${size}px "${roboto}", "${notoBold}", "${noto}", sans-serif`;

export function loadNativeFonts(weight=400){
 const samples=[[roboto,'A'],[weight===battleTextWeight?notoBold:noto,'\u3042']];
 const fonts=globalThis.document?.fonts;
 if(!fonts)return Promise.resolve(samples.map(([family])=>({family,status:'unavailable'})));
 return Promise.all(samples.map(async ([family,sample])=>{
  try{
   const faces=await fonts.load(`${weight} 16px "${family}"`,sample);
   const loaded=faces.some(face=>face.status==='loaded'&&face.family.replace(/^["']|["']$/g,'')===family);
   return {family,status:loaded?'loaded':'missing'};
  }catch(error){return {family,status:'error',message:String(error?.message??error)};}
 }));
}
