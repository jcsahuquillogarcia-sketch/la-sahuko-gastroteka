(function(){const C={},M={},D={},seen=new WeakMap();
window.dash={colors:['var(--c0)','var(--c1)'],
calc(i,o){C[i]=o},
data(i){if(RAW[i])return{status:'ok',data:RAW[i]};if(!(i in M)){const o=C[i];if(!o)return{status:'missing',data:[]};M[i]=o.fn(...o.inputs.map(k=>dash.data(k).data))}return{status:'ok',data:M[i]}},
draw(n,f){if(f)D[n]=f;const run=()=>document.querySelectorAll('[data-draw="'+n+'"]').forEach(e=>{try{D[n](e)}catch(err){console.error(n,err)}if(!seen.has(e)){seen.set(e,e.clientWidth);new ResizeObserver(()=>{const w=e.clientWidth;if(w!==seen.get(e)){seen.set(e,w);try{D[n](e)}catch(err){console.error(n,err)}}}).observe(e)}});f?setTimeout(run):run()},
onData(f){setTimeout(f)},params(){return{}},setParams(){},setLink(){}};})();