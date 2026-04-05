import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export const createAttachment = async (
  req: Request,
  res: Response
): Promise<void> => {
  const { fileName, taskId, uploadedById } = req.body;
  const fileURL = req.file ? (req.file as any).path : null;

  if (!fileURL) {
    res.status(400).json({ message: "No file uploaded" });
    return;
  }

  try {
    const newAttachment = await prisma.attachment.create({
      data: {
        fileURL,
        fileName: fileName || (req.file as any).originalname,
        taskId: parseInt(taskId),
        uploadedById: parseInt(uploadedById),
      },
    });
    res.status(201).json(newAttachment);
  } catch (error: any) {
    res
      .status(500)
      .json({ message: `Error creating attachment: ${error.message}` });
  }
};
