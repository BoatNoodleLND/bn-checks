// Peak-hour positions for the daily plan (28 Dec 2026).
// Main and second tasks come from: Position Guide – Floor Station v2.0 (Academy, May 2024), adjusted for QR ordering at TRX,
// and the Kitchen Training Module BN/TRN-KIT01 v1.0 draft (stations). The manager can change any task on the page;
// the change is kept for the outlet. Edit this file to change the company default.
window.BN_ROLES = [
  { id: "mod", g: "Floor", ic: "🧑‍💼", n: "Manager on duty", main: "Stand where you see the whole floor. Move staff to where it is stuck. Handle complaints first (L.A.S.T.). Check food leaves the pass fast.", second: "Help seat guests or serve food when the queue is long." },
  { id: "host", g: "Floor", ic: "🙋", n: "Hostess", main: "Greet at the entrance. Manage the queue. Seat guests by number of pax. Give menu info at the door.", second: "Help reset tables and seat guests." },
  { id: "server", g: "Floor", ic: "📋", n: "Server", main: "Explain the menu and help guests order by QR. Visit tables. Offer 1 item (drink, dessert or add-on).", second: "Serve food. Clear empty plates." },
  { id: "runner", g: "Floor", ic: "🏃", n: "Runner", main: "Send food to the table and tick the order. Clear empty plates and bowls. Reset the table in 2 minutes. Refill cutlery.", second: "Pack delivery orders (Grab, Panda, Shopee)." },
  { id: "cashier", g: "Floor", ic: "💳", n: "Cashier", main: "Take payment (cash, card, e-wallet). Take-away orders.", second: "Pack delivery orders. Help reset tables near the counter." },
  { id: "nmaster", g: "Kitchen", ic: "🍜", n: "Noodle Master", main: "Read the orders and call them out. Check every bowl before it goes out. Smile at guests: you are the face of the outlet.", second: "Help cook when the line is long." },
  { id: "noodle", g: "Kitchen", ic: "🥢", n: "Noodle", main: "Cook noodle bowls to the SOP. Keep ready bowls (bean sprouts + garlic oil) full.", second: "Refill toppings and soup. Keep the station clean." },
  { id: "wok", g: "Kitchen", ic: "🔥", n: "Wok", main: "Cook wok orders to the SOP (Krapow, Kaw Pad, Pad Thai). Use the prep bowls.", second: "Refill prep bowls and rice." },
  { id: "side", g: "Kitchen", ic: "🥟", n: "Side", main: "Fry and plate side orders (Ayam Legend, wanton, spring roll).", second: "Help Wok or Noodle with plating." },
  { id: "pantry", g: "Kitchen", ic: "🧋", n: "Pantry", main: "Make drinks and desserts to the SOP. Send drinks first.", second: "Refill ice, glasses and syrup." },
  { id: "dish", g: "Kitchen", ic: "🧽", n: "Dishwasher", main: "Wash bowls, plates and cutlery. Bowls first at peak.", second: "Bring clean bowls and cutlery to the stations and floor." }
];
