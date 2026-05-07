export const typeDefs = `#graphql
  type User {
    id: ID!
    email: String!
    name: String!
    createdAt: String!
    updatedAt: String!
  }

  type Project {
    id: ID!
    name: String!
    description: String
    status: String!
    tasks: [Task!]!
    createdAt: String!
    updatedAt: String!
  }

  type Task {
    id: ID!
    title: String!
    description: String
    status: String!
    project: Project!
    assignee: User
    comments: [Comment!]!
    createdAt: String!
    updatedAt: String!
  }

  type Comment {
    id: ID!
    content: String!
    user: User!
    createdAt: String!
  }

  type PageAnalytics {
    id: ID!
    path: String!
    views: Int!
    updatedAt: String!
  }

  type AuthPayload {
    token: String!
    user: User!
  }

  type Query {
    me: User
    projects: [Project!]!
    project(id: ID!): Project
    tasks(projectId: ID!): [Task!]!
    task(id: ID!): Task
    analytics: [PageAnalytics!]!
  }

  type Mutation {
    register(email: String!, password: String!, name: String!): AuthPayload!
    login(email: String!, password: String!): AuthPayload!
    
    createProject(name: String!, description: String): Project!
    updateProjectStatus(id: ID!, status: String!): Project!
    deleteProject(id: ID!): Boolean!
    
    createTask(title: String!, description: String, projectId: ID!, assigneeId: ID): Task!
    updateTaskStatus(id: ID!, status: String!): Task!
    updateTask(id: ID!, title: String, description: String, status: String, assigneeId: ID): Task!
    assignTask(id: ID!, assigneeId: ID!): Task!
    deleteTask(id: ID!): Boolean!

    addComment(taskId: ID!, content: String!): Comment!
    
    trackPageView(path: String!): PageAnalytics!
  }
`;
