// QA Report settings (food safety, pest, chemical and equipment issues). Edit this file to change the lists.
window.BN_QA = {
  // Area DC for each outlet: shown on reports. Empty = the outlet types the DC name once (remembered on the phone).
  DC: {
    // "TRX": "Nor Lisa", "Aeon Kota Bharu": "Nik Nurul", "Aeon Shah Alam": "Shafiq"
  },
  // Chemical / dishwasher supplier for each outlet: "Saraya" or "Ecolab". Empty = QA chooses when sending.
  CHEM: {},
  // The 6 areas on the daily pest report (same as the WhatsApp template)
  AREAS: ["Noodle station", "Beverage station", "Kitchen station", "Prep station", "Dishwasher area", "Floor / Deco"],
  PEST: ["Cockroach", "Rat", "Fly", "Ant", "Lizard", "Other"],
  EQUIP: ["Dishwasher", "Auto-dosing", "Chemical dispenser", "Hand soap / sanitizer dispenser", "Water filter", "Other"],
  FOOD: ["Temperature (chiller / freezer / food)", "Expired or spoiled food", "Foreign object in food", "Customer complaint (food safety)", "Staff hygiene", "Other"],
  // Who fixes it
  TEAM: { pest: ["Rentokil"], equip: ["Saraya", "Ecolab", "Maintenance", "P&O (water filter)"], food: ["Outlet", "Ops / DC", "QA"] },
  // Request line on the supplier report
  REQUEST: { pestLive: "Please treat within 24 hours.", pest: "Please check and treat at the next visit.", equip: "Please service within 48 hours.", food: "Please follow up and close with an after photo." },
  // Rentokil schedule: premises name in the Excel -> outlet name in bn-checks (only where the names differ)
  ALIAS: { "theexchangetrx": "TRX", "centralicity": "I-City", "mytown": "MyTown", "ioimallpuchong": "IOI Puchong", "setapaksentral": "Setapak Central", "sunwayputramall": "Sunway Putra", "aeonmallbandardatoonn": "Aeon Bandar Dato Onn", "ikanopowercentre": "Ikano Power Centre" },
  // Pop-up days for the pest treatment reminder
  REMIND_BEFORE: 3
};
