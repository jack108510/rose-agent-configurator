# Rose 2.0 — motion-designed orb option

A separate visual orb option inside the saved Rose 2.0 shell. The original copper-sphere page, fox agent and saved reusable shell are preserved.

`rose-2.0.css` and `rose-2.0.js` are unchanged copies of the saved shell. The character media and optional surface finishes are configured independently of the saved layout. The orb renderer, its palette and animation states are independent of the call/chat controls.

The preview controls demonstrate idle, listening, thinking and speaking motion. They do not access the microphone, send messages or claim that a real call is connected. Voice and chat adapters are not attached to this appearance preview.

The reusable renderer is `motion-orb.js`, with stage-only styles in `motion-orb.css`. Construct `new RoseMotionOrb(container,{color,state})`; call `setState('idle'|'listening'|'thinking'|'speaking')`, `setColor('#rrggbb')`, and `destroy()` on teardown. Real agent events can drive those states later. The standalone `orb-review.html`, if present, is for design review only.

## Multicolor option

Switch between single-color and multicolor. The multicolor shader blends three spatially distributed colors through the moving inner volume and glass body, so multiple colors are visible at once. Four presets and three individual color pickers are included. The CSS fallback also displays the selected palette.

Use `orb.setPalette(["#9475ee", "#38cbd4", "#f28aa4"])` then `orb.setColorMode("multicolor")`. Use `orb.setColorMode("single")` to return to the existing `setColor()` behavior. Constructor options accept `palette` and `colorMode`. The renderer defaults to single-color for compatibility; this page opens in Aurora multicolor.

## Additional motion styles

Choose Liquid flow, Breathe, Orbit, Ripple or Vortex independently of the idle/listening/thinking/speaking state. Breathe gently expands the sphere and light; Orbit rolls its inner volume and studio reflection; Ripple sends concentric waves through the light field; Vortex twists the volume into a spiral. Style transitions blend smoothly. The preview speed slider ranges from 0.35× to 1.8×, and reduced-motion preferences stop continuous animation.

Use `orb.setAnimation("flow"|"breathe"|"orbit"|"ripple"|"vortex")`; constructor options accept `animation`. The existing `setOptions({speed})` controls pacing. WebGL is required for these new motion treatments; the non-WebGL fallback remains a static dimensional orb.

## Background and glass controls

The optional `shell-appearance.css`/`shell-appearance.js` layer adds background tint, opacity, blur and sheen without editing the saved shell CSS, dimensions, rounded geometry or control layout. Choose Original Rose, Solid, Frosted glass, Liquid glass or Clear glass. Plain, soft-color and patterned backdrop previews make transparency and actual CSS backdrop blur visible inside the iframe. Original Rose restores the initial appearance exactly. Dark surfaces switch to lighter text and controls.

Use `new RoseShellAppearance(companionElement)` and `.set({finish,color,opacity,blur,sheen,backdrop,backdropColor})`; inspect `.getOptions()`. Opacity and sheen are percentages; blur is 0–40px. This is CSS glass styling, not physical optical refraction. The iframe backdrop is an appearance preview rather than a claim that cross-origin content behind an iframe is blurred.

## Microphone mute

The microphone button is always visible in the existing left slot beside the call button. It toggles the next-call mute preference without requesting microphone permission. The icon and accessible label reflect muted/unmuted state. During a connected call it awaits the adapter’s actual `setMuted(boolean)` result before updating. Errors leave the prior state intact. The preference survives hang-up and view switches.

`onCall` receives `muted`; adapters must apply it while acquiring their microphone stream, before transmitting audio, and return `setMuted(boolean)` for in-call control. The shell also applies the preference on adapter handoff. A requested muted call is stopped if its adapter cannot support muting. `Rose2.setMicrophoneMuted(boolean)`, `Rose2.getMicrophoneMuted()` and the `rose2:mutechange` event are available. This saved UI alone never accesses a microphone or starts provider calls.
