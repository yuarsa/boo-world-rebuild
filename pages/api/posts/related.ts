import type { NextApiRequest, NextApiResponse } from "next";
import { relatedPostsMockData } from "../../../constants/post.constant";

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === "GET") {
    res.status(200).json(relatedPostsMockData);
  } else {
    res.status(405).json({ message: "Method not allowed" });
  }
}
