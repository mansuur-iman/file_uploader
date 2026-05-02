import { prisma } from "../lib/prisma.js";
import cloudinary from "../config/cloudinary.js";
import { v4 as uuidv4 } from "uuid";
import { getExpiryDate } from "../lib/expiry.js";

export const getFolders = async (req, res) => {
  const folders = await prisma.folder.findMany({
    where: {
      userId: req.user.id,
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  res.render("folders", {
    title: "Folders",
    folders,
  });
};

export const getFolder = async (req, res) => {
  const folder = await prisma.folder.findFirst({
    where: {
      id: req.params.id,
      userId: req.user.id,
    },
    include: {
      files: true,
    },
  });

  if (!folder) {
    return res.status(404).send("Folder not found");
  }

  res.render("folder", {
    title: "Folder",
    folder,
    query: req.query,
  });
};

export const createFolder = async (req, res) => {
  if (!req.body.folderName) {
    return res.redirect("/folders");
  }

  const folder = await prisma.folder.create({
    data: {
      folderName: req.body.folderName,
      userId: req.user.id,
    },
  });

  return res.redirect(`/folders/${folder.id}`);
};

export const updateFolder = async (req, res) => {
  await prisma.folder.updateMany({
    where: {
      id: req.params.id,
      userId: req.user.id,
    },
    data: {
      folderName: req.body.folderName,
    },
  });
  res.redirect("/folders");
};

export const deleteFolder = async (req, res) => {
  await prisma.folder.deleteMany({
    where: {
      id: req.params.id,
      userId: req.user.id,
    },
  });
  res.redirect("/folders");
};

export const uploadFile = async (req, res, next) => {
  try {
    const folderId = req.params.id;

    const streamUpload = (fileBuffer) => {
      return new Promise((ressolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
          { folder: "my-app" },
          (error, result) => {
            if (result) ressolve(result);
            else reject(error);
          },
        );

        stream.end(fileBuffer);
      });
    };

    const result = await streamUpload(req.file.buffer);

    await prisma.file.create({
      data: {
        filename: req.file.originalname,
        size: req.file.size,
        path: "cloud",
        url: result.secure_url,
        folderId: folderId,
        userId: req.user.id,
      },
    });

    res.redirect(`/folders/${req.params.id}`);
  } catch (err) {
    console.error(err);
    next(err);
  }
};

export const createShareLink = async (req, res, next) => {
  const { id } = req.params;
  const { expire } = req.body;

  try {
    const uniqueId = uuidv4();
    const expiryDate = getExpiryDate(expire);

    await prisma.sharelink.create({
      data: {
        folderId: id,
        expiresAt: expiryDate,
        url: uniqueId,
      },
    });

    res.redirect(`/folders/${id}?share=${uniqueId}`);
  } catch (err) {
    next(err);
  }
};

export const getSharedLink = async (req, res, next) => {
  const { token } = req.params;

  try {
    const sharedFolder = await prisma.sharelink.findFirst({
      where: { url: token },
    });

    if (!sharedFolder) {
      return res.status(404).json({ error: "invalid share link." });
    }

    if (new Date() > sharedFolder.expire) {
      return res.status(403).json({ error: "share link expired." });
    }

    const folder = await prisma.folder.findUnique({
      where: { id: sharedFolder.folderId },
      include: { files: true },
    });

    if (!folder) {
      return res.status(404).json({ error: "folder not found." });
    }

    res.render("shared-folder", {
      folder,
      title: "Shared Folder",
    });
  } catch (err) {
    next(err);
  }
};
