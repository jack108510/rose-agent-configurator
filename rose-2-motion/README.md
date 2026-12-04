# Rose 2.0 — motion-designed orb option

A separate visual orb option inside the saved Rose 2.0 shell. The original copper-sphere page, fox agent and saved reusable shell are preserved.

`rose-2.0.css` and `rose-2.0.js` are unchanged copies of the saved shell. Only the media inside its character stage changes. The orb renderer, its palette and animation states are independent of the call/chat controls.

The preview controls demonstrate idle, listening, thinking and speaking motion. They do not access the microphone, send messages or claim that a real call is connected. Voice and chat adapters are not attached to this appearance preview.

The reusable renderer is `motion-orb.js`, with stage-only styles in `motion-orb.css`. Construct `new RoseMotionOrb(container,{color,state})`; call `setState('idle'|'listening'|'thinking'|'speaking')`, `setColor('#rrggbb')`, and `destroy()` on teardown. Real agent events can drive those states later. The standalone `orb-review.html`, if present, is for design review only.
