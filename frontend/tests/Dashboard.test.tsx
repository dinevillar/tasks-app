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
          { id: '1', name: 'Project Alpha', status: 'ACTIVE', description: 'Description A', tasks: [] },
          { id: '2', name: 'Project Beta', status: 'COMPLETED', description: 'Description B', tasks: [] },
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
          { id: 'a1', path: '/', views: 10, updatedAt: '2026-05-07' },
        ],
      },
    },
  },
];

describe('Dashboard Component', () => {
  it('renders loading state initially', () => {
    render(
      <MockedProvider mocks={[]} addTypename={false}>
        <BrowserRouter>
          <Dashboard />
        </BrowserRouter>
      </MockedProvider>
    );
    expect(screen.getByRole('status')).toBeDefined();
  });

  it('renders projects data after loading', async () => {
    render(
      <MockedProvider mocks={mocks} addTypename={false}>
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
