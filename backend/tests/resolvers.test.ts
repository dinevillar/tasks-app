import { jest, describe, it, expect } from '@jest/globals';
import { resolvers } from '../src/graphql/resolvers';
import { prisma } from '../src/prisma';

jest.mock('../src/prisma', () => ({
  prisma: {
    user: {
      findUnique: jest.fn(),
    },
    project: {
      findMany: jest.fn(),
    }
  }
}));

describe('GraphQL Resolvers', () => {
  it('projects query returns all projects', async () => {
    const mockProjects = [
      { id: '1', name: 'Test Project', status: 'ACTIVE' }
    ];
    (prisma.project.findMany as jest.Mock).mockResolvedValue(mockProjects);

    const result = await (resolvers.Query as any).projects();
    expect(result).toEqual(mockProjects);
    expect(prisma.project.findMany).toHaveBeenCalled();
  });

  it('me query returns current user from context', async () => {
    const mockUser = { id: 'u1', name: 'Admin' };
    const context = { user: mockUser };

    const result = await (resolvers.Query as any).me(null, null, context);
    expect(result).toEqual(mockUser);
  });
});
