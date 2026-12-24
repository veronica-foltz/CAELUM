let catalog=[];
export async function loadAtlas(){try{const r=await fetch('./constellations.json');if(!r.ok)throw Error(r.status);catalog=await r.json();return catalog.length>80}catch(e){console.warn(e);return false}}
export function drawAtlas(c,A,date,o,project,opt){
 const time=A.MakeTime(date),rot=A.Rotation_EQJ_EQD(date),rad=Math.PI/180;
 function point(lon,lat){const q=A.EquatorFromVector(A.RotateVector(rot,A.VectorFromSphere(new A.Spherical(lat,lon,1),time))),h=A.Horizon(date,o,q.ra,q.dec,'normal');return h.altitude>=0?project(h.azimuth,h.altitude):null}
 function line(coords,color){c.strokeStyle=color;c.beginPath();let prev=null;for(const [lon,lat] of coords){const p=point(lon,lat);if(p&&prev&&Math.hypot(p.x-prev.x,p.y-prev.y)<c.canvas.width*.8){c.moveTo(prev.x,prev.y);c.lineTo(p.x,p.y)}prev=p}c.stroke()}
 c.save();c.lineWidth=opt.ratio*.65;
 if(opt.grid){for(let lat=-60;lat<=60;lat+=30)line(Array.from({length:73},(_,i)=>[i*5,lat]),'rgba(120,170,200,.45)');for(let lon=0;lon<360;lon+=30)line(Array.from({length:37},(_,i)=>[lon,-90+i*5]),'rgba(120,170,200,.45)')}
 if(opt.ecliptic){const e=23.43928*rad;line(Array.from({length:181},(_,i)=>{const l=i*2*rad;return [Math.atan2(Math.sin(l)*Math.cos(e),Math.cos(l))/rad,Math.asin(Math.sin(l)*Math.sin(e))/rad]}),'rgba(230,175,85,.85)')}
 if(opt.lines)for(const entry of catalog){for(const path of entry.lines)line(path,'rgba(194,161,103,.65)');if(opt.names&&entry.lines[0]?.length){const p=point(...entry.lines[0][Math.floor(entry.lines[0].length/2)]);if(p){c.fillStyle='#c5aa78';c.font=11*opt.ratio+'px Georgia';c.fillText(entry.id,p.x+5,p.y+13)}}}c.restore();
}
