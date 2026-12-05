(()=>{'use strict';const NS='http://www.w3.org/2000/svg',valid=c=>/^#[a-f\d]{6}$/i.test(c),states=['idle','listening','thinking','speaking'],styles=['flow','breathe','orbit','ripple','vortex','wave','flower','twin'];
class RoseCircleCluster{
 constructor(host,options={}){this.host=host;this.options={state:'idle',animation:'flow',color:'#687eef',palette:['#9475ee','#38cbd4','#f28aa4'],colorMode:'multicolor',speed:1,count:61,...options};this.dead=false;this.time=0;this.last=0;this.reduced=matchMedia('(prefers-reduced-motion: reduce)');host.classList.add('rose-circle-cluster');this.svg=document.createElementNS(NS,'svg');this.svg.setAttribute('viewBox','-100 -94 200 188');this.svg.setAttribute('aria-hidden','true');host.replaceChildren(this.svg);this.dots=[];
 this.setCount(this.options.count);this.tick=this.tick.bind(this);this.frame=requestAnimationFrame(this.tick)}
 setCount(count){if(![19,37,61,91].includes(count))throw Error('Choose 19, 37, 61 or 91 circles');if(this.dots.length===count)return;this.options.count=count;this.svg.replaceChildren();this.dots=[];const rings=({19:2,37:3,61:4,91:5})[count],spacing=136/(2*rings);for(let q=-rings;q<=rings;q++)for(let k=Math.max(-rings,-q-rings);k<=Math.min(rings,-q+rings);k++){const i=this.dots.length,c=document.createElementNS(NS,'circle');this.svg.append(c);this.dots.push({c,x:(q+k/2)*spacing,y:k*spacing*.866,r:spacing*(.23+(i%4)*.018),phase:i*2.39996})}this.host.setAttribute('aria-label',`Cluster of ${count} animated circles`);this.paint();this.draw(this.time)}

 paint(){this.dots.forEach(({c},i)=>c.setAttribute('fill',this.options.colorMode==='single'?this.options.color:this.options.palette[i%3]));this.host.dataset.state=this.options.state;this.host.dataset.animation=this.options.animation}
 draw(t){const o=this.options,energy={idle:.35,listening:.65,thinking:.5,speaking:1}[o.state];this.dots.forEach((d,i)=>{let{x,y,r,phase:p}=d;switch(o.animation){case 'flow':x+=Math.sin(t*.75+p)*5*energy;y+=Math.cos(t*.65+p)*7*energy;break;case 'breathe':{const k=1+Math.sin(t*1.4)*.065;x*=k;y*=k;break}case 'orbit':{const ring=Math.hypot(x,y),angle=Math.atan2(y,x)+t*(i%2?.22:-.22);x=Math.cos(angle)*ring;y=Math.sin(angle)*ring;break}case 'ripple':{const k=1+Math.sin(t*1.8-Math.hypot(x,y)*.045)*.12;x*=k;y*=k;break}case 'vortex':{const rad=8+Math.sqrt(i/(this.dots.length-1))*64,angle=p+t*.4;x=Math.cos(angle)*rad;y=Math.sin(angle)*rad;break}
 case 'wave':{const cols=Math.ceil(Math.sqrt(this.dots.length*1.6)),rows=Math.ceil(this.dots.length/cols),col=i%cols,row=Math.floor(i/cols);x=(col-(cols-1)/2)*145/cols;y=(row-(rows-1)/2)*100/rows+Math.sin(t*1.8+col*.6)*12;break}
 case 'flower':{const angle=p+t*.15,rad=Math.sqrt((i+.5)/this.dots.length)*(52+20*Math.cos(5*angle));x=Math.cos(angle)*rad;y=Math.sin(angle)*rad;break}
 case 'twin':{const side=i%2?1:-1,rad=Math.sqrt((Math.floor(i/2)+.5)/Math.ceil(this.dots.length/2))*30,angle=p+t*side*.45;x=side*40+Math.cos(angle)*rad;y=Math.sin(angle)*rad+Math.sin(t*.7)*side*14;break}}

 const pulse=1+Math.sin(t*(o.state==='speaking'?4:1.5)+p)*energy*.18;cset(d.c,{cx:x.toFixed(2),cy:y.toFixed(2),r:(r*pulse).toFixed(2),opacity:(.72+.22*(1+Math.sin(t+p))/2).toFixed(2)});})}
 tick(now){if(this.dead)return;if(!document.hidden&&this.host.getBoundingClientRect().width){if(!this.reduced.matches)this.time+=Math.min((now-(this.last||now))/1000,.05)*this.options.speed;this.draw(this.time)}this.last=now;this.frame=requestAnimationFrame(this.tick)}
 setState(v){if(!states.includes(v))throw Error('Unknown state');this.options.state=v;this.paint()}
 setAnimation(v){if(!styles.includes(v))throw Error('Unknown animation');this.options.animation=v;this.paint();this.draw(this.time)}
 setColor(v){if(!valid(v))throw Error('Invalid color');this.options.color=v;this.paint()}
 setPalette(v){if(!Array.isArray(v)||v.length!==3||!v.every(valid))throw Error('Palette needs three hex colors');this.options.palette=[...v];this.paint()}
 setColorMode(v){if(!['single','multicolor'].includes(v))throw Error('Unknown color mode');this.options.colorMode=v;this.paint()}
 setOptions(v){if(Number.isFinite(v.speed))this.options.speed=Math.max(.35,Math.min(1.8,v.speed))}
 getStatus(){return {...this.options,palette:[...this.options.palette],reducedMotion:this.reduced.matches,circles:this.dots.length}}
 destroy(){this.dead=true;cancelAnimationFrame(this.frame);this.host.replaceChildren()}
}function cset(c,attrs){for(const[k,v]of Object.entries(attrs))c.setAttribute(k,v)}window.RoseCircleCluster=RoseCircleCluster;})();
