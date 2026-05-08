import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MockedProvider } from '@apollo/client/testing';
import { Dashboard } from '../src/pages/Dashboard';
import { GET_PROJECTS, GET_ANALYTICS } from '../src/graphql/queries';
import { BrowserRouter } from 'react-router-dom';

const mocks = [
  {
    request: {
      query: GET_PROJECTS,
    },
    result: {
      data: {
        projects: [
          {
            __typename: 'Project',
            id: '1',
            name: 'Project Alpha',
            status: 'ACTIVE',
            description: 'Description A',
            createdAt: '2026-05-07T00:00:00Z',
            tasks: [],
          },
          {
            __typename: 'Project',
            id: '2',
            name: 'Project Beta',
            status: 'COMPLETED',
            description: 'Description B',
            createdAt: '2026-05-08T00:00:00Z',
            tasks: [],
          },
        ],
      },
    },
  },
  {
    request: {
      query: GET_ANALYTICS,
    },
    result: {
      data: {
        analytics: [
          {
            __typename: 'Analytics',
            id: 'a1',
            path: '/',
            views: 10,
          },
        ],
      },
    },
  },
];

const loadingMocks = [
  {
    request: { query: GET_PROJECTS },
    delay: 1000000,
    result: { data: { projects: [] } },
  },
  {
    request: { query: GET_ANALYTICS },
    delay: 1000000,
    result: { data: { analytics: [] } },
  },
];

describe('Dashboard Component', () => {
  it('renders loading state initially', () => {
    render(
      <MockedProvider mocks={loadingMocks}>
        <BrowserRouter>
          <Dashboard />
        </BrowserRouter>
      </MockedProvider>
    );
    expect(screen.getByRole('status')).toBeDefined();
  });

  it('renders projects data after loading', async () => {
    render(
      <MockedProvider mocks={mocks}>
        <BrowserRouter>
          <Dashboard />
        </BrowserRouter>
      </MockedProvider>
    );

    const projectTitle = await screen.findByText('Project Alpha');
    expect(projectTitle).toBeDefined();
    expect(screen.getByText('Project Beta')).toBeDefined();
    expect(screen.getByText('Total Page Views')).toBeDefined();
  });
});
