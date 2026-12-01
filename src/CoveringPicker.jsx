import React from 'react';
import MaterialPicker from './MaterialPicker';
export default function CoveringPicker({materials,value,onChange,compact=false}){
 const type=value?.startsWith('porcelain-')?'porcelain':value?.startsWith('concrete-')?'concrete':'granite';
 const group=m=>m.id.startsWith('porcelain-')?'porcelain':m.id.startsWith('concrete-')?'concrete':'granite';
 return <div className="covering-picker"><label>Вид покрытия<select aria-label="Вид покрытия" value={type} onChange={e=>onChange(materials.find(m=>group(m)===e.target.value).id)}><option value="granite">Гранитная плитка</option><option value="concrete">Тротуарная плитка</option><option value="porcelain">Керамогранит</option></select></label><MaterialPicker includeOriginal={false} materials={materials.filter(m=>group(m)===type)} value={value} onChange={onChange} compact={compact}/>{type==='porcelain'&&<p className="control-help">Оттенки ориентировочные. Формат, поверхность и цвет согласуем по образцу.</p>}</div>;
}
