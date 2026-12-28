// Peak-hour positions for the daily plan (28 Dec 2026).
// Main and second tasks come from: Position Guide – Floor Station v2.0 (Academy, May 2024), adjusted for QR ordering at TRX,
// and the Kitchen Training Module BN/TRN-KIT01 v1.0 draft (stations). The manager can change any task on the page;
// the change is kept for the outlet. Edit this file to change the company default.
// Manager, Assistant Manager and Team Leader tasks are a proposal (not in the Position Guide).
window.BN_ROLES = [
  { id: "mod", g: "Manager", n: "Manager", main: "Watch the floor. Fix where it is stuck. Handle complaints.", second: "Help seat or serve." },
  { id: "asm", g: "Manager", n: "Assistant Manager", main: "Watch the kitchen pass. Food out on time.", second: "Cover the station that is behind." },
  { id: "tl", g: "Manager", n: "Team Leader", main: "Lead the floor team. Move staff to busy tables.", second: "Help Runner or Server." },
  { id: "host", g: "Floor", n: "Hostess", main: "Greet. Manage the queue. Seat guests.", second: "Reset tables." },
  { id: "server", g: "Floor", n: "Server", main: "Help QR order. Visit tables. Sell 1 item.", second: "Serve food. Clear plates." },
  { id: "runner", g: "Floor", n: "Runner", main: "Send food. Clear plates. Reset table in 2 min.", second: "Pack delivery orders." },
  { id: "cashier", g: "Floor", n: "Cashier", main: "Payment. Take-away orders.", second: "Pack delivery orders." },
  { id: "nmaster", g: "Kitchen", n: "Noodle Master", main: "Call the orders. Check every bowl.", second: "Help cook." },
  { id: "noodle", g: "Kitchen", n: "Noodle", main: "Cook bowls to SOP. Keep ready bowls full.", second: "Refill toppings and soup." },
  { id: "wok", g: "Kitchen", n: "Wok", main: "Cook wok orders to SOP.", second: "Refill prep bowls and rice." },
  { id: "side", g: "Kitchen", n: "Side", main: "Fry and plate sides.", second: "Help Wok or Noodle." },
  { id: "pantry", g: "Kitchen", n: "Pantry", main: "Drinks first, then desserts.", second: "Refill ice and glasses." },
  { id: "prep", g: "Kitchen", n: "Prep", main: "Prep items on the prep list. Ready before peak.", second: "Refill stations during peak." },
  { id: "dish", g: "Kitchen", n: "Dishwasher", main: "Bowls first, then plates and cutlery.", second: "Bring clean bowls and cutlery out." }
];
