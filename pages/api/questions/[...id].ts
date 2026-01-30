import type { NextApiRequest, NextApiResponse } from "next";
import {
  commentsMockData,
  questionMockData,
} from "../../../constants/question.constant";

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  const { id } = req.query;
  const idString = Array.isArray(id) ? id.join("/") : id;

  if (req.method === "GET") {
    if (idString === "dwsQOX/what-would-you-choose-a-relationship-full-of") {
      res.status(200).json({
        ...questionMockData,
        comments: commentsMockData,
      });
    } else {
      res.status(404).json({ message: "Question not found" });
    }
  } else {
    res.status(405).json({ message: "Method not allowed" });
  }
}
