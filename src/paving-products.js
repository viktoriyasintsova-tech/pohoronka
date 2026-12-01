import paving from './paving-catalog.json';
export const porcelainMaterials=[
 {id:'porcelain-gray',name:'Керамогранит · серый',kind:'Керамогранит',hex:'#999993'},
 {id:'porcelain-graphite',name:'Керамогранит · графит',kind:'Керамогранит',hex:'#484b4a'},
 {id:'porcelain-beige',name:'Керамогранит · бежевый',kind:'Керамогранит',hex:'#b9aa91'},
 {id:'porcelain-ivory',name:'Керамогранит · светлый',kind:'Керамогранит',hex:'#ddd8ca'}
];
const porcelain={id:'porcelain-selection',name:'Керамогранит',category:'paving',stone:'Керамогранит',pavingType:'porcelain',tileForm:'rectangle',price:null,defaultMaterial:'porcelain-gray',variants:[{id:'porcelain-custom',dimensions:[],price:null,specs:[{label:'Формат и толщина',value:'По согласованию'},{label:'Оттенок и поверхность',value:'По образцу перед заказом'},{label:'Единица расчёта',value:'м²'}]}]};
export const pavingProducts=[...paving,porcelain];
export const pavingFamily={id:'paving-selection',name:'Плитка для благоустройства',category:'paving',stone:'Гранит, бетон и керамогранит',source:'paving',collection:'standard',pavingType:'selection',defaultMaterial:'g603',price:null,image:paving[2].image,variants:paving.flatMap(p=>p.variants)};
export function resolvePaving(item,materialId,variantId){
 if(!item.pavingType)return item;
 if(materialId?.startsWith('porcelain-'))return porcelain;
 const concrete=materialId?.startsWith('concrete-');
 if(concrete)return paving.find(p=>p.pavingType==='concrete'&&p.variants.some(v=>v.id===variantId))||paving.find(p=>p.pavingType==='concrete');
 return paving.find(p=>p.defaultMaterial===materialId)||paving.find(p=>p.id===item.id)||paving[2];
}
