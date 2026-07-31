const QRCode = require("qrcode");

async function generateQRCode(url) {
  return await QRCode.toDataURL(url, {
    errorCorrectionLevel: "H",
    width: 300,
    margin: 2,
  });
}

module.exports = {
  generateQRCode,
};