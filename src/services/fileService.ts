import AWS from 'aws-sdk';
import multer from 'multer';
import multerS3 from 'multer-s3';

AWS.config.update({ region: 'us-east-1' });
const s3 = new AWS.S3();

export const fileService = {
  upload: multer({
    storage: multerS3({
      s3,
      bucket: 'your-s3-bucket-name',
      acl: 'public-read',
      metadata: (req, file, cb) => {
        cb(null, { fieldName: file.fieldname });
      },
      key: (req, file, cb) => {
        cb(null, Date.now().toString() + '-' + file.originalname);
      }
    })
  })
};