// Explicit visual sequence: plain singles, decorated singles, families, sculpture.
const plain=new Set([2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,21,23,24,26,32,47,48,52,53,54,62,63,64,65,66]);
const sculpture=new Set(['ermis-69','ermis-71','ermis-72']);
const architectural=new Set(['ermis-110','ermis-123','ermis-125','ermis-126']);
export function monumentGroup(item){
 if(sculpture.has(item.id)||(item.sourceType==='elit'&&!architectural.has(item.id))||item.id.startsWith('user-carved-')||item.id==='user-chapel-doves')return 3;
 if(item.audience==='family')return 2;
 if(item.source==='ermis')return plain.has(Number(item.id.replace('ermis-','')))?0:1;
 return item.form==='straight'?0:1;
}
export function compareMonuments(a,b){return monumentGroup(a)-monumentGroup(b)||Number(b.form==='straight')-Number(a.form==='straight')}
export function blackDefault(item){
 if(item.category!=='monuments')return item;
 const black=item.materialOptions?.find(m=>m.id==='ermis-k06')||item.materialOptions?.find(m=>['ermis-k13','ermis-k22','ermis-k23','ermis-k24','ermis-k25'].includes(m.id));
 return {...item,defaultMaterial:black?.id||'shanxi',...(black?{image:black.previewImage,previewImage:black.previewImage}:{})};
}
