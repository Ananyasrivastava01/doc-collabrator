import { DocumentController } from '../controllers/document.controller';
import { prisma } from '../index';

jest.mock('../index', () => ({
  prisma: {
    document: {
      findUnique: jest.fn(),
    },
    documentShare: {
      create: jest.fn(),
    }
  }
}));

describe('Document Controller - Sharing Logic', () => {
  let mockRequest: any;
  let mockResponse: any;

  beforeEach(() => {
    mockRequest = {
      params: { id: 'doc-123' },
      body: { targetUserId: 'user-bob', ownerId: 'user-alice' }
    };
    mockResponse = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn()
    };
    jest.clearAllMocks();
  });

  it('should deny sharing if the requesting user is not the document owner', async () => {
    // Mock the DB to pretend Charlie owns this document, not Alice
    (prisma.document.findUnique as jest.Mock).mockResolvedValue({
      id: 'doc-123',
      ownerId: 'user-charlie'
    });

    await DocumentController.share(mockRequest, mockResponse);

    expect(prisma.document.findUnique).toHaveBeenCalledWith({ where: { id: 'doc-123' } });
    expect(mockResponse.status).toHaveBeenCalledWith(403);
    expect(mockResponse.json).toHaveBeenCalledWith({ error: 'Only owner can share' });
    expect(prisma.documentShare.create).not.toHaveBeenCalled();
  });

  it('should successfully share if the requesting user is the owner', async () => {
    // Mock the DB to confirm Alice owns it
    (prisma.document.findUnique as jest.Mock).mockResolvedValue({
      id: 'doc-123',
      ownerId: 'user-alice'
    });

    (prisma.documentShare.create as jest.Mock).mockResolvedValue({
      id: 'share-999',
      documentId: 'doc-123',
      userId: 'user-bob'
    });

    await DocumentController.share(mockRequest, mockResponse);

    expect(mockResponse.status).not.toHaveBeenCalledWith(403);
    expect(prisma.documentShare.create).toHaveBeenCalledWith({
      data: { documentId: 'doc-123', userId: 'user-bob' }
    });
    expect(mockResponse.json).toHaveBeenCalledWith({
      id: 'share-999',
      documentId: 'doc-123',
      userId: 'user-bob'
    });
  });
});
