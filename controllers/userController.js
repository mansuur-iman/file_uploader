import { prisma } from "../lib/prisma.js";
import bcrypt from "bcryptjs";
import { body, validationResult } from "express-validator";
import passport from "../config/passport.js";

const validateSignup = [
  body("first_name")
    .trim()
    .notEmpty()
    .withMessage("first name is required.")
    .isAlpha()
    .withMessage("first name must contain only letters.")
    .isLength({ max: 50 })
    .withMessage("first name must be between 0 and 50 characters long."),
  body("last_name")
    .trim()
    .notEmpty()
    .withMessage("last name is required.")
    .isAlpha()
    .withMessage("last name must contain only letters.")
    .isLength({ max: 50 })
    .withMessage("last name must be between 0 and 50 characters long."),
  body("username").trim().notEmpty().withMessage("username is required."),
  body("email")
    .trim()
    .notEmpty()
    .withMessage("email is required.")
    .isEmail()
    .withMessage("invalid email"),
  body("password")
    .trim()
    .notEmpty()
    .withMessage("password is required.")
    .isLength({ min: 8, max: 12 })
    .withMessage("password must be between 12 and 20 characters long."),
  body("confirm_password").custom((value, { req }) => {
    if (value !== req.body.password) {
      throw new Error("password do not match.");
    }
    return true;
  }),
];

const validateLogin = [
  body("username").trim().notEmpty().withMessage("username is required."),
  body("password").trim().notEmpty().withMessage("password is required."),
];

export const getSignupForm = (req, res) => {
  try {
    return res.render("register", {
      title: "Create an account",
      errors: [],
    });
  } catch (err) {
    console.error(err);
  }
};

export const saveSignup = [
  ...validateSignup,
  async (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.render("register", {
        title: "Create an account",
        errors: errors.array(),
      });
    }
    try {
      const { first_name, last_name, username, email, password } = req.body;
      const userExists = await prisma.user.findUnique({
        where: { username },
      });
      if (userExists) {
        return res.status(400).send("user already exists.");
      }

      const hashedPassword = await bcrypt.hash(password, 10);
      await prisma.user.create({
        data: {
          first_name,
          last_name,
          username,
          email,
          password: hashedPassword,
        },
      });
      res.redirect("/users/login");
    } catch (err) {
      console.error(err);
      next(err);
    }
  },
];

export const showLoginForm = (req, res) => {
  try {
    return res.render("login", {
      title: "Welcome Back.",
      errors: [],
    });
  } catch (err) {
    console.error(err);
  }
};

export const saveUser = [
  ...validateLogin,
  async (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.render("login", {
        title: "Welcome Back.",
        errors: errors.array(),
      });
    }
    passport.authenticate("local", (err, user, info) => {
      if (err) return next(err);
      if (!user) {
        return res.render("login", {
          title: "Welcome Back.",
          errors: [{ msg: info.message }],
        });
      }
      req.logIn(user, (err) => {
        if (err) return next(err);
        return res.redirect("/folders");
      });
    })(req, res, next);
  },
];
