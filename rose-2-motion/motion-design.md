# Rose / Lumen — motion direction

A warm, dimensional glass object with luminous liquid silk moving inside it. The silhouette stays circular and calm; motion comes from layered internal refraction rather than scaling a flat gradient or emitting particles. Narrow copper and pearlescent ribbons travel through an eighteen-sample volume. A dark transmitted core, cool studio reflection, warm lower caustic and fine polished rim separate foreground, interior and surface. The default copper `#d77952` preserves Rose's warmth and reads against the saved cream shell.

Only the character-stage media is replaced. The renderer does not style the outer shell, call/chat buttons, typography or layout. It adds no network requests, microphone access, audio processing or provider calls.

## Integration

Load `motion-orb.css`, then `motion-orb.js` as a normal script:

```js
const orb = new RoseMotionOrb(document.getElementById('motion-orb'), {
  color: '#d77952', state: 'idle', speed: 1, amplitude: 0.65
});
orb.setState('listening'); // idle | listening | thinking | speaking
orb.setColor('#568ab0');
orb.setOptions({ speed: 0.8, amplitude: 0.5 });
console.log(orb.getStatus());
orb.destroy();
```

The container is 176 × 176 CSS pixels; the visible glass diameter is approximately 165 px. Inside `.character-stage`, it is centered and translated upward by 12 px. It remains transparent around the sphere.

- **Idle:** slow, unhurried internal drift.
- **Listening:** slightly more awake, brighter material and increased fluid pace.
- **Thinking:** faster domain circulation and a more articulated interior.
- **Speaking:** flowing energy with a restrained organic modulation; never a bouncing equalizer.

States ease over about a third of a second. These are available animation states, not evidence of a real conversation. Demo buttons must be labelled as previews. A future live provider may call the same state API from actual connection/speech events.

`speed` is clamped to 0–3; zero freezes rendering. `amplitude` is clamped to 0–1 and controls activity contrast. `getStatus()` reports the renderer, selected state/color, reduced-motion preference, paused state, rendered-frame count and backing-buffer dimensions. It does not claim actual microphone or assistant status.

## Rendering and verification

Dependency-free WebGL 1, eighteen volume samples, nominal 30 fps, backing DPR capped at two. The renderer pauses when out of view, when the document is hidden, at speed zero, or with reduced motion. Reduced motion renders a static pose. No WebGL produces a static CSS glass sphere and exposes `renderer: 'css-fallback'`.

Local Chrome verification: WebGL compiled with no GL errors; at device DPR 3 the backing buffer remained 352 × 352 for the 176 px element. Observed 36 draws in 1.2 seconds. All four states and color change worked. Speed zero, reduced motion and offscreen visibility stopped animation; destroy removed the canvas. Zero page errors and external requests. Physical iPhone GPU performance is not verified. The CSS fallback preserves the glass appearance but not volumetric motion.

`orb-review.html` is an isolated motion review, not the production Rose shell. `orb-review-v2.png` records the approved visual direction.

## Multicolor extension

Three independently selected colors now flow across the volume and refracted body at the same time. The existing lighting, silhouette and state motion are retained. `setPalette(colors)` validates exactly three hex colors; `setColorMode("single"|"multicolor")` switches material treatment. Multicolor has a corresponding static CSS fallback and still respects reduced motion.

## Additional animation treatments

Four optional styles extend liquid flow without changing the shell: Breathe (slow volumetric expansion and illumination), Orbit (rotating interior/reflection), Ripple (radial wave interference and restrained surface light) and Vortex (depth-dependent twist). A four-component shader blend eases between styles; state energy and palette remain independent. Reduced motion selects a static composition instead of running those transitions.
