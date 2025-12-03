import { Request, Response } from "express";

class CartController {
  viewCart(req: Request, res: Response) {
    return res.status(200).json([]);
  }
}

export default new CartController();
