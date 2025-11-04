// Next.js API route support: https://nextjs.org/docs/api-routes/introduction
import type { NextApiRequest, NextApiResponse } from "next";

type ResponseData = {
  message: string
}
/**
 * API Routes do not specify CORS headers, meaning they are same-origin only by default. 
 * You can customize such behavior by wrapping the request handler with the CORS request helpers.
 * @param req 
 * @param res 
 */

export default function handler(
  req: NextApiRequest,
  res: NextApiResponse<ResponseData>,
) {

  console.log('Api accepted.')
  res.status(200).json({ message: 'Hello from Next.js!' })
}

/**
 * Every API Route can export a config object to change the default configuration, which is the following:
 */

// export const config = {
//   api: {
//     bodyParser: {
//       sizeLimit: '1mb',
//     },
//   },
//   // Specifies the maximum allowed duration for this function to execute (in seconds)
//   maxDuration: 5,
// }

/**
 * bodyParser is automatically enabled. 
 * If you want to consume the body as a Stream or with raw-body, you can set this to false. 
 * 
 */