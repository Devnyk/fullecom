const Imagekit = require("imagekit");
const utils = require('../utils/utils')

const imagekit = new Imagekit({
  publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
  urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT,
});

async function uploadImage(file) {
  const response = await imagekit.upload({
    file: file.buffer,
    fileName: utils.createId(),
    folder: "halley",
  });
  // console.log(response);
  
  return response.url;
}

module.exports = { uploadImage };