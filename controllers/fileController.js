import { prisma } from "../lib/prisma.js";

export const getFile = async (req, res) => {
  const file = await prisma.file.findFirst({
    where: {
      id: req.params.id,
      userId: req.user.id,
    },
  });

  if (!file) {
    return res.status(404).send("file not found.");
  }
  return res.render("file", {
    file,
  });
};

export const downloadFile = async (req, res) => {
  const file = await prisma.file.findFirst({
    where: {
      id: req.params.id,
      userId: req.user.id,
    },
  });
  if (!file) {
    return res.status(404).send("file not found.");
  }
  return res.redirect(file.url);
};

export const deleteFile = async (req, res) => {
  try {
    const { id } = req.params;

    const file = await prisma.file.findUnique({
      where: { id },
    });

    if (!file) {
      return res.status(404).send("File not found");
    }

    if (file.userId !== req.user.id) {
      return res.status(403).send("Forbidden");
    }

    await prisma.file.delete({
      where: { id },
    });

    return res.redirect("/folders");
  } catch (err) {
    console.error(err);
    return res.status(500).send("Server error");
  }
};
