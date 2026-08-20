import {
  createPackage,
  findByCode,
  deleteByCode,
  updateByCode,
  updateByStatus,
} from "../service/packageServices.js";

async function createPack(req, res, next) {
  try {
    const { sender, receiver, address } = req.body;
    const result = await createPackage(sender, receiver, address);
    res.status(201).json(result);
  } catch (error) {
    console.log("не создали");
    next(error);
  }
}
async function getPack(req, res, next) {
  try {
    const trackingNum = req.params.trackingNumber;
    const result = await findByCode(trackingNum);
    res.status(200).json(result);
  } catch (error) {
    console.log("на получили посылку");
    next(error);
  }
}
async function deletePack(req, res, next) {
  try {
    const trackingNum = req.params.trackingNumber;
    const result = await deleteByCode(trackingNum);
    res.status(200).json(result);
  } catch (error) {
    console.log("Не удалил");
    next(error);
  }
}
async function updatePack(req, res, next) {
  try {
    const trackingNum = req.params.trackingNumber;
    const { sender, receiver, address } = req.body;
    const result = await updateByCode(trackingNum, sender, receiver, address);
    res.status(200).json(result);
  } catch (error) {
    console.log("Не изменил");
    next(error);
  }
}
async function updateStatus(req, res, next) {
  try {
    const trackingNum = req.params.trackingNumber;
    const newStatus = req.body.status;
    const result = await updateByStatus(trackingNum, newStatus);
    res.status(200).json(result);
  } catch (error) {
    console.log("не изменил");
    next(error);
  }
}
export { createPack, getPack, deletePack, updatePack, updateStatus };
