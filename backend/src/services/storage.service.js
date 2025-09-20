// services/uploadImage.js
const cloudinary =  require('../utils/cloudinary.js');
const fs = require('fs');

const uploadToCloudinary = async (localFilePath) => {
  try {
    console.log(localFilePath)
    if (!localFilePath) return null;

    // Upload the file
    const result = await cloudinary.uploader.upload(localFilePath, {
      resource_type: 'video',
    });

    // Remove the local file after upload (optional)
    fs.unlinkSync(localFilePath);

    return result;
  } catch (error) {
    fs.unlinkSync(localFilePath); // Cleanup if error occurs
    throw error;
  }
};

module.exports=uploadToCloudinary;
