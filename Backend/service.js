const QRCode = require('qrcode');

exports.formatData = (data) => {
  return JSON.stringify(
    {
      name: data.name,
      hobby: data.hobby,
      email: data.email,
      skills: data.skills
    },
    null,
    2 // makes JSON readable when scanned
  );
};

exports.generateQRCode = async (qrCodeText) => {
	const options = {
		errorCorrectionLevel: 'M',
		type: 'image/png',
		margin: 1
	};

	const qrCodeBuffer = await QRCode.toBuffer(qrCodeText, options);
	return qrCodeBuffer;
};