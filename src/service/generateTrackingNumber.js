export function generateTrackNum() {
  let trackingNumber = Math.floor(Math.random() * 100000000)
    .toString()
    .padStart(8, "0");
  return trackingNumber;
}
