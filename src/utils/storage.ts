import AWS from 'aws-sdk';
import { logger } from './logging';

AWS.config.update({ region: 'us-west-2' });

const s3 = new AWS.S3();

const uploadFile = async (bucketName: string, key: string, body: Buffer): Promise<string> => {
  try {
    const params = {
      Bucket: bucketName,
      Key: key,
      Body: body
    };
    const data = await s3.upload(params).promise();
    return data.Location;
  } catch (error) {
    logger.error('Error uploading file to S3', error);
    throw error;
  }
};

export { uploadFile };