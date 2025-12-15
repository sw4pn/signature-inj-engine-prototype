import { Request, Response } from "express";
/**
 * Send uniform response
 */

const sendResponse = (
  req: Request,
  res: Response,
  statusCode: number,
  successCode: boolean,
  message: string,
  data: object = {}
) => {
  const obj = {
    success: successCode,
    message: message,
    ...data,
  };

  return res.status(statusCode).json(obj);
};

export default sendResponse;
