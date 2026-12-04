/* Optional surface styling for the saved Rose 2.0 shell. Geometry is unchanged. */
(()=>{'use strict';
const hex=value=>typeof value==='string'&&/^#[a-f0-9]{6}$/i.test(value),rgb=value=>value.slice(1).match(/../g).map(v=>parseInt(v,16));
const clamp=(value,min,max,fallback)=>Number.isFinite(Number(value))?Math.max(min,Math.min(max,Number(value))):fallback;
const luminance=values=>values.map(v=>{v/=255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4}).reduce((n,v,i)=>n+v*[.2126,.7152,.0722][i],0);
class RoseShellAppearance{
 constructor(shell,options={}){this.shell=shell;this.options={finish:'original',color:'#f5e9d6',opacity:100,blur:0,sheen:0,backdrop:'plain',backdropColor:'#f6f5f2'};this.set(options);}
 set(next={}){const o={...this.options};if(['original','solid','frosted','liquid','clear'].includes(next.finish))o.finish=next.finish;if(hex(next.color))o.color=next.color;if(hex(next.backdropColor))o.backdropColor=next.backdropColor;if(['plain','soft','lines'].includes(next.backdrop))o.backdrop=next.backdrop;for(const [key,min,max]of[['opacity',5,100],['blur',0,40],['sheen',0,100]])if(Object.hasOwn(next,key))o[key]=clamp(next[key],min,max,o[key]);this.options=o;
 const tint=rgb(o.color),behind=rgb(o.backdropColor),alpha=o.finish==='original'||o.finish==='solid'?1:o.opacity/100;
 this.shell.dataset.finish=o.finish;this.shell.style.setProperty('--shell-tint',o.color);this.shell.style.setProperty('--shell-tint-rgb',tint.join(' '));this.shell.style.setProperty('--shell-opacity',alpha);this.shell.style.setProperty('--shell-blur',(o.finish==='original'||o.finish==='solid'?0:o.blur)+'px');this.shell.style.setProperty('--shell-sheen',o.sheen/100);
 const composite=tint.map((v,i)=>v*alpha+behind[i]*(1-alpha));this.shell.classList.toggle('dark-surface',o.finish!=='original'&&luminance(composite)<.32);
 document.body.dataset.backdrop=o.backdrop;document.body.style.setProperty('--preview-bg',o.backdropColor);document.body.classList.toggle('dark-backdrop',luminance(behind)<.25);return this;
 }
 getOptions(){return{...this.options};}
}
window.RoseShellAppearance=RoseShellAppearance;
})();
