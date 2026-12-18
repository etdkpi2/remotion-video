// node scripts/uji-transisi.mjs sesudah npm install
import fs from 'node:fs';
import assert from 'node:assert/strict';
import ts from 'typescript';
const source=fs.readFileSync(new URL('../src/components/pilihan.ts',import.meta.url),'utf8');
const {outputText}=ts.transpileModule(source,{compilerOptions:{module:ts.ModuleKind.ESNext,target:ts.ScriptTarget.ES2020}});
const {rencanakan}=await import('data:text/javascript;base64,'+Buffer.from(outputText).toString('base64'));
const efek=new Set();
for(let i=0;i<100;i++){
  const tujuan=Array(5).fill(['fokus','konteks','tenang','grafis','lokasi','lokasi']).flat();
  const seed='uji-'+i;
  const hasil=rencanakan(seed,tujuan);
  assert.deepEqual(hasil,rencanakan(seed,tujuan));
  assert.equal(hasil.length,tujuan.length);
  hasil.forEach((e,j)=>{assert.notEqual(e,hasil[j-1]);efek.add(e);});
}
assert.equal(efek.size,8);
assert.deepEqual(rencanakan('TD0',['konteks','grafis']),['zoomOut','angkat']);
console.log('Lulus • 100 seed, 3000 pilihan, 8 efek, tanpa pengulangan berurutan.');
