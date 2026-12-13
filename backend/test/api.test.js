
const request = require('supertest');
const app = require('../server');

describe('Recipe API Tests', () => {
  let createdRecipeId;

  const sampleRecipe = {
    name: 'Jest Test Recipe',
    ingredients: 'Flour, sugar, eggs',
    instructions: 'Mix ingredients and bake.',
    cookTime: '30 minutes'
  };

  test('GET /api/health should return healthy status', async () => {
    const response = await request(app).get('/api/health');

    expect(response.statusCode).toBe(200);
    expect(response.body.status).toBe('healthy');
    expect(response.body.timestamp).toBeDefined();
  });

  test('GET /api/recipes should return an array', async () => {
    const response = await request(app).get('/api/recipes');

    expect(response.statusCode).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
  });

  test('POST /api/recipes should create a recipe', async () => {
    const response = await request(app)
      .post('/api/recipes')
      .send(sampleRecipe);

    expect(response.statusCode).toBe(201);
    expect(response.body.name).toBe(sampleRecipe.name);

    createdRecipeId = response.body.id;
    expect(createdRecipeId).toBeDefined();
  });

  test('POST /api/recipes should reject missing fields', async () => {
    const response = await request(app)
      .post('/api/recipes')
      .send({ name: 'Incomplete Recipe' });

    expect(response.statusCode).toBe(400);
    expect(response.body.error).toBe('All fields are required');
  });

  test('GET /api/recipes/:id should return a recipe', async () => {
    const response = await request(app)
      .get(`/api/recipes/${createdRecipeId}`);

    expect(response.statusCode).toBe(200);
    expect(response.body.name).toBe(sampleRecipe.name);
  });

  test('GET /api/recipes/:id should return 404 for missing recipe', async () => {
    const response = await request(app)
      .get('/api/recipes/999999999');

    expect(response.statusCode).toBe(404);
    expect(response.body.error).toBe('Recipe not found');
  });

  test('DELETE /api/recipes/:id should delete a recipe', async () => {
    const response = await request(app)
      .delete(`/api/recipes/${createdRecipeId}`);

    expect(response.statusCode).toBe(200);
    expect(response.body.message).toBe('Recipe deleted successfully');
  });

  test('DELETE /api/recipes/:id should return 404 for missing recipe', async () => {
    const response = await request(app)
      .delete('/api/recipes/999999999');

    expect(response.statusCode).toBe(404);
  });
});
