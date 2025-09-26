import type { Request, Response } from "express";

class HomeController {
  index(req: Request, res: Response) {
    res.json("index");
  }
}

export default new HomeController();
