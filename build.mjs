#!/usr/bin/env node
// build.mjs — computa el hash SHA-256 de EDITOR_PASS i l'injecta al HTML
import { createHash } from 'crypto';
import { readFileSync, writeFileSync, mkdirSync } from 'fs';
import { config } from 'dotenv';

config(); // carrega .env si existeix

const pass = process.env.EDITOR_PASS;
if (!pass) {
  console.error('Error: falta EDITOR_PASS a .env o a les variables d\'entorn');
  process.exit(1);
}

const hash = createHash('sha256').update(pass, 'utf8').digest('hex');
const src  = readFileSync('index.html', 'utf8');

if (!src.includes('%%EDITOR_HASH%%')) {
  console.error('Error: no trobo %%EDITOR_HASH%% a index.html');
  process.exit(1);
}

const out = src.replace('%%EDITOR_HASH%%', hash);
mkdirSync('dist', { recursive: true });
writeFileSync('dist/index.html', out, 'utf8');
console.log('✓ dist/index.html generat (hash: ' + hash.slice(0,12) + '…)');
