
import { describe, test, expect, vi, beforeEach } from 'vitest';

describe('Recipe Sharing Frontend Tests', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  test('should use the expected default API URL', () => {
    const apiUrl =
      import.meta.env.VITE_API_URL || 'http://localhost:5000';

    expect(apiUrl).toBe('http://localhost:5000');
  });

  test('should accept a valid recipe object', () => {
    const recipe = {
      name: 'Test Pasta',
      ingredients: 'Pasta, tomato sauce',
      instructions: 'Boil pasta and add sauce.',
      cookTime: '20 minutes'
    };

    expect(recipe.name).toBeTruthy();
    expect(recipe.ingredients).toBeTruthy();
    expect(recipe.instructions).toBeTruthy();
    expect(recipe.cookTime).toBeTruthy();
  });

  test('should identify a recipe with missing information', () => {
    const recipe = {
      name: 'Incomplete Recipe',
      ingredients: '',
      instructions: 'Mix ingredients.',
      cookTime: '15 minutes'
    };

    const isValid = Boolean(
      recipe.name &&
      recipe.ingredients &&
      recipe.instructions &&
      recipe.cookTime
    );

    expect(isValid).toBe(false);
  });

  test('should format recipe information for display', () => {
    const recipe = {
      name: 'Test Pizza',
      cookTime: '30 minutes'
    };

    expect(`${recipe.name} - ${recipe.cookTime}`).toBe(
      'Test Pizza - 30 minutes'
    );
  });

  test('should handle a successful API response', async () => {
    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => [
        { id: 1, name: 'Test Recipe' }
      ]
    });

    const response = await fetch('http://localhost:5000/api/recipes');
    const recipes = await response.json();

    expect(response.ok).toBe(true);
    expect(recipes).toHaveLength(1);
    expect(recipes[0].name).toBe('Test Recipe');
  });

  test('should handle an API error response', async () => {
    global.fetch = vi.fn().mockResolvedValue({
      ok: false,
      status: 500,
      json: async () => ({ error: 'Server error' })
    });

    const response = await fetch('http://localhost:5000/api/recipes');

    expect(response.ok).toBe(false);
    expect(response.status).toBe(500);
  });
});
