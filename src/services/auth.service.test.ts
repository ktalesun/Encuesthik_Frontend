import { beforeEach, describe, expect, it, vi } from 'vitest';

// Se simula el cliente HTTP: la prueba no necesita un backend levantado.
vi.mock('../api/axios', () => ({
	default: { post: vi.fn() },
}));

import apiClient from '../api/axios';
import authService from './auth.service';

const post = apiClient.post as unknown as ReturnType<typeof vi.fn>;

describe('AuthService', () => {
	beforeEach(() => {
		localStorage.clear();
		vi.clearAllMocks();
	});

	it('login guarda el token y el usuario en localStorage', async () => {
		const usuario = { id: 'u-1', nombre: 'Ana' };
		post.mockResolvedValue({ data: { access_token: 'abc', usuario } });

		await authService.login({ email: 'ana@empresa.com', password: 'x' });

		expect(post).toHaveBeenCalledWith('/auth/login', {
			email: 'ana@empresa.com',
			password: 'x',
		});
		expect(localStorage.getItem('token')).toBe('abc');
		expect(authService.getCurrentUser()).toEqual(usuario);
		expect(authService.isAuthenticated()).toBe(true);
	});

	it('logout elimina la sesión guardada', () => {
		localStorage.setItem('token', 'abc');
		localStorage.setItem('usuario', '{}');

		authService.logout();

		expect(authService.getToken()).toBeNull();
		expect(authService.getCurrentUser()).toBeNull();
		expect(authService.isAuthenticated()).toBe(false);
	});

	it('no guarda nada si la respuesta no trae token', async () => {
		post.mockResolvedValue({ data: {} });

		await authService.login({ email: 'ana@empresa.com', password: 'x' });

		expect(localStorage.getItem('token')).toBeNull();
	});
});
