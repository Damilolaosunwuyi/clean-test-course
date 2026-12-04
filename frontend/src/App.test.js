import { act, render, screen } from '@testing-library/react';
import axios from 'axios';
import App from './App';
import { BrowserRouter } from 'react-router-dom';

test('renders the welcome page', async () => {
  const mockGet = jest.spyOn(axios, 'get').mockResolvedValue({
    data: { status: 'success', data: [] },
  });

  try {
    await act(async () => {
      render(<App />, { wrapper: BrowserRouter });
    });
    expect(screen.getByText(/Welcome/i)).toBeInTheDocument();
  } finally {
    mockGet.mockRestore();
  }
});
