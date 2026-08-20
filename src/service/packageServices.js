import { findErr } from "../middleWare/helper.js";
import Package from "../models/packages.js";
import { generateTrackNum } from "./generateTrackingNumber.js";

async function createPackage(sender, receiver, address) {
  let trackingNumber = generateTrackNum();
  while (await Package.exists({ trackingNumber })) {
    trackingNumber = generateTrackNum();
  }
  return await Package.create({
    trackingNumber,
    sender,
    receiver,
    address,
    status: "created",
  });
}
async function findByCode(trackingNumber) {
  const result = await Package.findOne({ trackingNumber });
  if (!result) {
    findErr(404, "Package not found!");
  }
}
async function deleteByCode(trackingNumber) {
  return await Package.findOneAndDelete({ trackingNumber });
}
async function updateByCode(trackingNumber, sender, receiver, address) {
  const result = await Package.findOneAndUpdate(
    { trackingNumber },
    { sender, receiver, address },
    { returnDocument: "after" },
  );
  if (!result) {
    findErr(404, "Package not found or unknown tracking number!");
  }
}
async function updateByStatus(trackingNumber, status) {
  return await Package.findOneAndUpdate(
    { trackingNumber },
    { status },
    { returnDocument: "after" },
  );
}
export {
  createPackage,
  findByCode,
  deleteByCode,
  updateByCode,
  updateByStatus,
};
