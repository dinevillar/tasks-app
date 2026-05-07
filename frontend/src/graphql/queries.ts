import { gql } from '@apollo/client';

export const LOGIN_MUTATION = gql`
  mutation Login($email: String!, $password: String!) {
    login(email: $email, password: $password) {
      token
      user {
        id
        email
        name
      }
    }
  }
`;

export const REGISTER_MUTATION = gql`
  mutation Register($email: String!, $password: String!, $name: String!) {
    register(email: $email, password: $password, name: $name) {
      token
      user {
        id
        email
        name
      }
    }
  }
`;

export const GET_PROJECTS = gql`
  query GetProjects {
    projects {
      id
      name
      description
      status
      createdAt
      tasks {
        id
        status
      }
    }
  }
`;

export const GET_PROJECT = gql`
  query GetProject($id: ID!) {
    project(id: $id) {
      id
      name
      description
      status
      tasks {
        id
        title
        status
        assignee {
          id
          name
        }
      }
    }
  }
`;

export const CREATE_PROJECT = gql`
  mutation CreateProject($name: String!, $description: String) {
    createProject(name: $name, description: $description) {
      id
      name
      status
    }
  }
`;

export const CREATE_TASK = gql`
  mutation CreateTask($title: String!, $projectId: ID!, $description: String) {
    createTask(title: $title, projectId: $projectId, description: $description) {
      id
      title
      status
    }
  }
`;

export const UPDATE_TASK_STATUS = gql`
  mutation UpdateTaskStatus($id: ID!, $status: String!) {
    updateTaskStatus(id: $id, status: $status) {
      id
      status
    }
  }
`;

export const GET_TASK = gql`
  query GetTask($id: ID!) {
    task(id: $id) {
      id
      title
      description
      status
      project {
        id
        name
      }
      assignee {
        id
        name
      }
      comments {
        id
        content
        createdAt
        user {
          id
          name
        }
      }
    }
  }
`;

export const ADD_COMMENT = gql`
  mutation AddComment($taskId: ID!, $content: String!) {
    addComment(taskId: $taskId, content: $content) {
      id
      content
      createdAt
      user {
        id
        name
      }
    }
  }
`;

export const UPDATE_TASK = gql`
  mutation UpdateTask($id: ID!, $title: String, $description: String, $status: String, $assigneeId: ID) {
    updateTask(id: $id, title: $title, description: $description, status: $status, assigneeId: $assigneeId) {
      id
      title
      description
      status
    }
  }
`;

export const GET_ANALYTICS = gql`
  query GetAnalytics {
    analytics {
      id
      path
      views
    }
  }
`;

export const TRACK_PAGE_VIEW = gql`
  mutation TrackPageView($path: String!) {
    trackPageView(path: $path) {
      id
      path
      views
    }
  }
`;
