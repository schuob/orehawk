import { App } from './client/app';

const root = document.getElementById('game');
if (!root) throw new Error('missing #game');
new App(root);
