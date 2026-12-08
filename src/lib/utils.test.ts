import { describe, expect, it } from 'vitest';
import { cn } from './utils';

describe('cn', () => {
	it('une varias clases en una sola cadena', () => {
		expect(cn('p-2', 'text-sm')).toBe('p-2 text-sm');
	});

	it('ignora valores falsos y aplica clases condicionales', () => {
		const activo = false;
		expect(cn('p-2', activo && 'hidden', undefined, 'font-bold')).toBe(
			'p-2 font-bold'
		);
	});

	it('resuelve conflictos de Tailwind dejando la última clase', () => {
		expect(cn('p-2', 'p-4')).toBe('p-4');
	});
});
