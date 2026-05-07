import { prisma } from '../prisma.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'supersecretkey';

export const resolvers = {
  Query: {
    me: async (_: any, __: any, context: any) => {
      if (!context.user) return null;
      return prisma.user.findUnique({ where: { id: context.user.id } });
    },
    projects: async () => {
      return prisma.project.findMany({
        include: { tasks: true },
        orderBy: { createdAt: 'desc' }
      });
    },
    project: async (_: any, { id }: { id: string }) => {
      return prisma.project.findUnique({
        where: { id },
        include: { tasks: { include: { assignee: true, comments: { include: { user: true } } } } }
      });
    },
    tasks: async (_: any, { projectId }: { projectId: string }) => {
      return prisma.task.findMany({
        where: { projectId },
        include: { assignee: true },
        orderBy: { createdAt: 'desc' }
      });
    },
    task: async (_: any, { id }: { id: string }) => {
      return prisma.task.findUnique({
        where: { id },
        include: { project: true, assignee: true, comments: { include: { user: true } } }
      });
    },
    analytics: async () => {
      return prisma.pageAnalytics.findMany({
        orderBy: { views: 'desc' }
      });
    }
  },
  Mutation: {
    register: async (_: any, { email, password, name }: any) => {
      const existingUser = await prisma.user.findUnique({ where: { email } });
      if (existingUser) throw new Error('User already exists');

      const hashedPassword = await bcrypt.hash(password, 10);
      const user = await prisma.user.create({
        data: { email, password: hashedPassword, name }
      });

      const token = jwt.sign({ userId: user.id }, JWT_SECRET, { expiresIn: '1d' });
      return { token, user };
    },
    login: async (_: any, { email, password }: any) => {
      const user = await prisma.user.findUnique({ where: { email } });
      if (!user) throw new Error('Invalid credentials');

      const valid = await bcrypt.compare(password, user.password);
      if (!valid) throw new Error('Invalid credentials');

      const token = jwt.sign({ userId: user.id }, JWT_SECRET, { expiresIn: '1d' });
      return { token, user };
    },

    createProject: async (_: any, { name, description }: any, context: any) => {
      if (!context.user) throw new Error('Not authenticated');
      return prisma.project.create({
        data: { name, description },
        include: { tasks: true }
      });
    },
    updateProjectStatus: async (_: any, { id, status }: any, context: any) => {
      if (!context.user) throw new Error('Not authenticated');
      return prisma.project.update({
        where: { id },
        data: { status },
        include: { tasks: true }
      });
    },
    deleteProject: async (_: any, { id }: any, context: any) => {
      if (!context.user) throw new Error('Not authenticated');
      await prisma.project.delete({ where: { id } });
      return true;
    },

    createTask: async (_: any, { title, description, projectId, assigneeId }: any, context: any) => {
      if (!context.user) throw new Error('Not authenticated');
      return prisma.task.create({
        data: { title, description, projectId, assigneeId },
        include: { project: true, assignee: true }
      });
    },
    updateTaskStatus: async (_: any, { id, status }: any, context: any) => {
      if (!context.user) throw new Error('Not authenticated');
      return prisma.task.update({
        where: { id },
        data: { status },
        include: { project: true, assignee: true }
      });
    },
    assignTask: async (_: any, { id, assigneeId }: any, context: any) => {
      if (!context.user) throw new Error('Not authenticated');
      return prisma.task.update({
        where: { id },
        data: { assigneeId },
        include: { project: true, assignee: true }
      });
    },
    deleteTask: async (_: any, { id }: any, context: any) => {
      if (!context.user) throw new Error('Not authenticated');
      await prisma.task.delete({ where: { id } });
      return true;
    },
    updateTask: async (_: any, { id, title, description, status, assigneeId }: any, context: any) => {
      if (!context.user) throw new Error('Not authenticated');
      return prisma.task.update({
        where: { id },
        data: { title, description, status, assigneeId },
        include: { project: true, assignee: true, comments: { include: { user: true } } }
      });
    },
    addComment: async (_: any, { taskId, content }: any, context: any) => {
      if (!context.user) throw new Error('Not authenticated');
      return prisma.comment.create({
        data: {
          content,
          taskId,
          userId: context.user.id
        },
        include: { user: true }
      });
    },

    trackPageView: async (_: any, { path }: any) => {
      const existing = await prisma.pageAnalytics.findUnique({ where: { path } });
      if (existing) {
        return prisma.pageAnalytics.update({
          where: { path },
          data: { views: existing.views + 1 }
        });
      } else {
        return prisma.pageAnalytics.create({
          data: { path, views: 1 }
        });
      }
    }
  }
};
