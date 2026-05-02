import "dotenv/config";
import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";
import session from "express-session";
import passport from "passport";
import { PrismaSessionStore } from "@quixo3/prisma-session-store";
import { prisma } from "./lib/prisma.js";
import userRoute from "./routes/userRouter.js";
import folderRoute from "./routes/folderRouter.js";
import fileRouter from "./routes/fileRouter.js";
import { shareRoute } from "./routes/shareRoute.js";

const app = express();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.static("public"));
app.use(express.urlencoded({ extended: true }));


const storage = new PrismaSessionStore(prisma, {
  checkPeriod: 2 * 60 * 1000,
  dbRecordIdIsSessionId: true,
  dbRecordIdFunction: undefined,
});

app.use(
  session({
    cookie: {
      maxAge: 1000 * 60 * 60 * 24,
    },
    secret: process.env.SECRET,
    resave: false,
    saveUninitialized: false,
    store: storage,
  }),
);

app.use(passport.initialize());
app.use(passport.session());

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use((req, res, next) => {
  res.locals.currentUser = req.user;
  next();
});

app.get("/", (req, res) => {
  if (req.isAuthenticated && req.isAuthenticated()) {
    return res.redirect("/folders");
  }

  return res.redirect("/users/login");
});

app.use("/users", userRoute);
app.use("/folders", folderRoute);
app.use("/files", fileRouter);
app.use("/share", shareRoute);

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).send("server error.");
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`running server on port:${PORT}`);
});


