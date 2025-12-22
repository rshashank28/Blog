import jsonwebtoken from "jsonwebtoken";
export const generateToken = (payload, secret, options) => {
  return jsonwebtoken.sign(payload, secret, options);
};
