import dotenv from "dotenv";
dotenv.config();

import express from "express";
import type { Application } from "express";
import cors from "cors";
import homeRoutes from "./routes/HomeRoutes";

class App {
  public app: Application;
  constructor() {
    this.app = express();
    this.middlewares();
    this.routes();
  }

  private middlewares() {
    this.app.use(express.urlencoded({ extended: true }));
    this.app.use(express.json());
    this.app.use(cors({ origin: "*" }));
  }

  private routes() {
    this.app.use("/", homeRoutes);
  }
}

export default new App().app;
