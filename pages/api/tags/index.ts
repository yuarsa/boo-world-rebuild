import type { NextApiRequest, NextApiResponse } from "next";
import { universesMockData } from "../../../constants/universe.constant";

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === "GET") {
    res.status(200).json(universesMockData);
  } else {
    res.status(405).json({ message: "Method not allowed" });
  }
}
