import { render, screen, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import { describe, test, expect, beforeEach, vi } from 'vitest';
import axios from 'axios';
import { UserProfile } from './UserProfile';

vi.mock('axios');
const mockedAxios = axios as unknown as { get: ReturnType<typeof vi.fn> };

describe('UserProfile', () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    test('Loading is correctly', () => {
        mockedAxios.get = vi.fn(() => new Promise(() => {}));

        render(<UserProfile />);

        expect(screen.getByText('Loading...')).toBeInTheDocument();
    });

    test('Data user is correctly', async () => {
        const mockUser = {
            name: 'Test User',
            email: 'test@example.com',
        };

        mockedAxios.get = vi.fn().mockResolvedValueOnce({ data: mockUser });

        render(<UserProfile />);

        await waitFor(() => {
            expect(screen.getByText(`Name: ${mockUser.name}`)).toBeInTheDocument();
        });

        expect(screen.getByText(`Email: ${mockUser.email}`)).toBeInTheDocument();
    });

    test('If request is invalid, error is correctly', async () => {
        const errorMessage = 'Data retrieval error';
        mockedAxios.get = vi.fn().mockRejectedValueOnce(new Error(errorMessage));

        render(<UserProfile />);

        await waitFor(() => {
            expect(screen.getByText(errorMessage)).toBeInTheDocument();
        });
    });
});
