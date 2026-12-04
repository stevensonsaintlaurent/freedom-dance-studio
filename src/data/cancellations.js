// src/data/cancellations.js
// Add dates here in YYYY-MM-DD format.
// Schedule and Booking use this same array.

export const cancellations = [
  {
    date: "2026-12-05",
    title: "BachaZouk Weekender – Regular Classes Cancelled",
    reason:
      "All regular classes are cancelled on Saturday, December 5, 2026, due to our special BachaZouk Weekender at Freedom Dance Studio. We invite everyone to join us for an exciting weekend of workshops with our guest artists. Your membership is unaffected. Thank you for your understanding and continued support!",
  },
];

export const getCancellation = (date) =>
  cancellations.find((item) => item.date === date);
