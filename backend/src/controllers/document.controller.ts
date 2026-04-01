import { Request, Response } from 'express';
import { prisma } from '../index';
import fs from 'fs';

export const DocumentController = {
  create: async (req: Request, res: Response) => {
    try {
      const { title, content, ownerId } = req.body;
      if (!ownerId) return res.status(400).json({ error: 'ownerId is required' });

      const doc = await prisma.document.create({
        data: { title, content, ownerId },
      });
      res.json(doc);
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: 'Failed to create document' });
    }
  },

  findAll: async (req: Request, res: Response) => {
    try {
      const { userId } = req.query;
      if (!userId) return res.status(400).json({ error: 'userId query param required' });

      const ownedDocs = await prisma.document.findMany({
        where: { ownerId: String(userId) },
        orderBy: { updatedAt: 'desc' }
      });

      const sharedDocs = await prisma.documentShare.findMany({
        where: { userId: String(userId) },
        include: { document: true },
        orderBy: { document: { updatedAt: 'desc' } }
      });

      res.json({
        owned: ownedDocs,
        shared: sharedDocs.map((s: any) => s.document)
      });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: 'Failed to fetch documents' });
    }
  },

  findOne: async (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      const { userId } = req.query;

      const doc = await prisma.document.findUnique({
        where: { id },
        include: { sharedWith: true, owner: true }
      });

      if (!doc) return res.status(404).json({ error: 'Document not found' });

      // Check access
      if (doc.ownerId !== userId && !doc.sharedWith.some((s: any) => s.userId === userId)) {
        return res.status(403).json({ error: 'Access denied' });
      }

      res.json(doc);
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: 'Failed to fetch document' });
    }
  },

  update: async (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      const { title, content, userId } = req.body;

      const docInfo = await prisma.document.findUnique({
        where: { id },
        include: { sharedWith: true }
      });

      if (!docInfo) return res.status(404).json({ error: 'Not found' });

      if (docInfo.ownerId !== userId && !docInfo.sharedWith.some((s: any) => s.userId === userId)) {
        return res.status(403).json({ error: 'Access denied' });
      }

      const doc = await prisma.document.update({
        where: { id },
        data: {
          ...(title !== undefined && { title }),
          ...(content !== undefined && { content }),
        }
      });
      res.json(doc);
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: 'Failed to update document' });
    }
  },

  share: async (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      const { targetUserId, ownerId } = req.body;

      const doc = await prisma.document.findUnique({ where: { id } });
      if (!doc || doc.ownerId !== ownerId) {
        return res.status(403).json({ error: 'Only owner can share' });
      }

      const share = await prisma.documentShare.create({
        data: { documentId: id, userId: targetUserId }
      });
      res.json(share);
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: 'Failed to share document' });
    }
  },

  uploadFile: async (req: Request, res: Response) => {
    try {
      const { ownerId } = req.body;
      const file = req.file;
      
      if (!ownerId || !file) {
        return res.status(400).json({ error: 'ownerId and file are required' });
      }

      const fileContent = fs.readFileSync(file.path, 'utf8');
      
      // Basic translation of text/markdown to HTML for the rich text editor
      // We will just wrap it directly, real markdown parsing stretch goal
      const title = file.originalname;
      const htmlContent = fileContent.split('\n').map(line => `<p>${line}</p>`).join('');

      const doc = await prisma.document.create({
        data: {
          title,
          content: htmlContent,
          ownerId
        }
      });

      fs.unlinkSync(file.path); // cleanup
      res.json(doc);
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: 'Failed to upload document' });
    }
  }
};
