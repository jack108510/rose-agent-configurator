# Rose assisted setup — interactive preview

This folder adapts the current partner client builder and client handover screens for GitHub Pages. It uses the existing Rose widget and synthetic sample data stored in this browser.

Start at `index.html`: choose the sample partner → prepare the sample agent → save draft or publish → open the sample website → generate the sample client link → continue with supplied sample credentials → simulate verification with 123456 → edit the same agent in its Workground → publish changes to the sample website.

The adapter in `demo.js` intercepts every fetch and never sends form data to a backend. Sample credentials are supplied; enter no real credentials or customer information. This is not authentication or a real installation, and links work only in the same browser. Calendar/CRM controls are demonstrations. Voice is disabled. Reset clears the sample state.

Production login, expiring handover, email verification, tool authorization and website delivery require the separately implemented Node backend. Those private backend files are not published here.
