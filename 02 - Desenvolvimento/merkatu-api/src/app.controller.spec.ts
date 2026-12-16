import { AppController } from './app.controller.js';

describe('AppController', () => {
  it('reports the API health', () => {
    expect(new AppController().check()).toEqual({ status: 'ok' });
  });
});
