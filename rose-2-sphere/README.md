# Rose 2.0 with the original Rose sphere

A plain GitHub Pages website with the saved Rose 2.0 shell and its unchanged call/chat controls. Only the character-stage content is replaced. The sphere uses the original copper Rose reference image and the exact CSS crop from the existing Rose appearance stylesheet; nothing is newly generated.

The base `rose-2.0.css` and `rose-2.0.js` are copied unchanged from the saved Rose 2.0 package. The sphere implementation is isolated in `sphere.css` and `widget.html`. Chat switches into the existing text-only shell. Voice/chat adapters are not connected; no paid call or reply is started by opening the page. The call button reports that the saved interface is not connected, and message sending remains disabled until an actual provider is attached.

The saved Fox/Rose 2.0 package and existing live fox are unchanged. `design.json` records the preserved shell and original reference-image hashes.
