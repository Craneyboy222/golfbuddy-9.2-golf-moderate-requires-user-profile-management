export const successResponse = (res, data, message = 'Success') => {
  res.status(200).json({ message, data });
};

export const errorResponse = (res, error, status = 500) => {
  res.status(status).json({ message: 'Error', error });
};
