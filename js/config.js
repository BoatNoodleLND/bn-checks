// Boat Noodle Checks · settings
// PCs: open the pages from the shared OneDrive folder and click "Connect shared folder" (choose "data").
// Phones: need a web service link here (see README.md, step 3). Empty = phones keep results on the phone only.
window.BN_CONFIG = {
  API_URL: "https://script.google.com/macros/s/AKfycbyZz0arD3q35Ptwqbvvw6xY6BjBS74AM8CKSv6ZrMLKqwDjfR9tTzjNmqBnSamkgR5t/exec",
  OUTLETS: ["Aeon AU2", "Aeon Bandar Dato Onn", "Aeon Bandaraya Melaka", "Aeon Bukit Tinggi", "Aeon Kota Bharu", "Aeon Nilai", "Aeon Shah Alam", "Aman Central", "Berjaya Times Square", "East Coast Mall", "I-City", "Ikano Power Centre", "IOI City Mall", "IOI Puchong", "Ipoh Parade", "Mahkota Parade", "Mayang Mall", "Melawati Mall", "MyTown", "Nu Sentral", "One Utama", "Queensbay Mall", "Setapak Central", "Setia City Mall", "Sunway Carnival", "Sunway Putra", "Sunway Pyramid", "The Gardens", "TRX"],  // the 29 Boat Noodle COCO outlets (Nibong Tebal taken out 28 Dec 2026)
  BRIEFING_DAILY: ["TRX"],  // outlets that log the daily briefing (at least 1 a day, photo) in the Plan page (trial from 28 Dec 2026)
  PEST_WALK_DAILY: ["TRX"],  // outlets that do the Pest Walk every day (trial from 28 Dec 2026); other outlets: weekly
  PEST_WALK_DAILY_ALL_FROM: "2027-01-01",  // from this day, ALL outlets do the Pest Walk every day
  VERSION: "v1.1 · 7 Dec 2026 · L&D (Wan)"
};
