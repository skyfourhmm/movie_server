import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import http from "http";
import { env } from "./src/configs/environment.js";
import { CONECT_DATA, GET_DATA, CLOSE_DATA } from "./src/configs/mongodb.js";
import exitHook from "async-exit-hook";
import routes from "./src/routes/index.js";
import { corsOptions } from "./src/configs/corsOptions.js";

const START = () => {
  const app = express();

  app.use(cors());
  app.use(express.json());
  app.use(express.urlencoded({ extended: false }));
  app.use(cookieParser());
  app.use(cors(corsOptions));

  app.use("/api/v1", routes);

  const port = env.PORT || 5000;
  const server = http.createServer(app);

  server.listen(port, env.APP_HOST, () => {
    console.log(`I am running at ${env.APP_HOST}:${port}/`);
  });

  exitHook(() => {
    CLOSE_DATA();
  });
};

START();

// CONECT_DATA()
//   .then(() => {
//     console.log("Connected successfully to server");
//   })
//   .then(() => START())
//   .catch((error) => {
//     console.error("Error connecting to server: ", error);
//     process.exit(0);
//   });

// mongoose
//   .connect(env.MONGODB_URL)
//   .then(() => {
//     console.log("Mongodb connected");
//     server.listen(port, () => {
//       console.log(`Server is listening on port ${port}`);
//     });
//   })
//   .catch((err) => {
//     console.log({ err });
//     process.exit(1);
//   });
