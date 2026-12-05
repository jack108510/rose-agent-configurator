(()=>{'use strict';const NS='http://www.w3.org/2000/svg',valid=c=>/^#[a-f\d]{6}$/i.test(c),states=['idle','listening','thinking','speaking'],styles=['flow','breathe','orbit','ripple','vortex'];
class RoseCircleCluster{
 constructor(host,options={}){this.host=host;this.options={state:'idle',animation:'flow',color:'#687eef',palette:['#9475ee','#38cbd4','#f28aa4'],colorMode:'multicolor',speed:1,...options};this.dead=false;this.time=0;this.last=0;this.reduced=matchMedia('(prefers-reduced-motion: reduce)');host.classList.add('rose-circle-cluster');host.setAttribute('aria-label','Cluster of nineteen animated circles');this.svg=document.createElementNS(NS,'svg');this.svg.setAttribute('viewBox','-100 -94 200 188');this.svg.setAttribute('aria-hidden','true');host.replaceChildren(this.svg);this.dots=[];
 // Staggered circles form an open, asymmetric constellation rather than a solid ball.
 const rows=[[-47,[-32,0,32]],[-18,[-48,-16,16,48]],[12,[-64,-32,0,32,64]],[42,[-48,-16,16,48]],[70,[-32,0,32]]];
 for(const[y,xs]of rows)for(const x of xs){let i=this.dots.length,c=document.createElementNS(NS,'circle');this.svg.append(c);this.dots.push({c,x,y:y-10,r:8+(i*7%5),phase:i*2.39996})}this.paint();this.draw(0);this.tick=this.tick.bind(this);this.frame=requestAnimationFrame(this.tick)}
 paint(){this.dots.forEach(({c},i)=>c.setAttribute('fill',this.options.colorMode==='single'?this.options.color:this.options.palette[i%3]));this.host.dataset.state=this.options.state;this.host.dataset.animation=this.options.animation}
 draw(t){const o=this.options,energy={idle:.35,listening:.65,thinking:.5,speaking:1}[o.state];this.dots.forEach((d,i)=>{let{x,y,r,phase:p}=d;const a=p+t*.35;switch(o.animation){case 'flow':x+=Math.sin(t*.75+p)*5*energy;y+=Math.cos(t*.65+p)*7*energy;break;case 'breathe':{const k=1+Math.sin(t*1.4)*.065;x*=k;y*=k;break}case 'orbit':{const ring=i<7?32:64,angle=i/(i<7?7:12)*Math.PI*2+t*(i<7?.35:-.22);x=Math.cos(angle)*ring;y=Math.sin(angle)*ring;break}case 'ripple':{const k=1+Math.sin(t*1.8-Math.hypot(x,y)*.045)*.12;x*=k;y*=k;break}case 'vortex':{const rad=18+Math.sqrt(i)*14,angle=p+t*.4;x=Math.cos(angle)*rad;y=Math.sin(angle)*rad;break}}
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
