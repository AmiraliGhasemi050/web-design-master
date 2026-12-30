// Static luminance calculation for comparable theme token pairs.
// Does not inspect rendered CSS, opacity, state variants or all text.
import fs from "node:fs";
function luminance(hex) {
  let s = hex.replace("#","");
  if (s.length === 3) s = [...s].map(c=>c+c).join("");
  const c = s.match(/../g).map(x=>parseInt(x,16)/255)
    .map(x=>x<=0.04045? x/12.92:((x+0.055)/1.055)**2.4);
  return 0.2126*c[0]+0.7152*c[1]+0.0722*c[2];
}
for(const mode of ["baseline","with-skill"]){
  const html=fs.readFileSync(new URL("./"+mode+"/index.html",import.meta.url),"utf8");
  const root=html.match(/:root\s*\{([\s\S]*?)\}/)[1];
  const tokens=Object.fromEntries([...root.matchAll(/--([\w-]+):\s*(#[\da-f]{3,6})\s*;/gi)].map(m=>[m[1],m[2]]));
  const pairs=[["ink","surface"],["muted","surface"],["muted",mode==="baseline"?"bg":"canvas"],
    ...["waiting","arrived","booked","visiting","done","cancelled"].filter(k=>k in tokens).map(k=>[k,k+"-bg"])];
  const results=pairs.map(([a,b])=>{
    const la=luminance(tokens[a]),lb=luminance(tokens[b]);
    const ratio=(Math.max(la,lb)+0.05)/(Math.min(la,lb)+0.05);
    return {foreground:a,background:b,ratio:ratio.toFixed(2),meetsNormalText:ratio>=4.5};
  });
  console.log(mode);console.table(results);
}
