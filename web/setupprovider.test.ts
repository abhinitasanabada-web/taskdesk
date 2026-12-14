import assert from 'node:assert/strict';
import test from 'node:test';
import { setupHeading, setupProvider } from './setupprovider.ts';

const providers = [
  { id: 'digitalocean', name: 'DigitalOcean', kind: 'cloud' },
  { id: 'hetzner', name: 'Hetzner', kind: 'cloud' },
];
const tr = (key: string, { name }: { name: string }) => key.replace('{name}', name);

test('the watch heading uses the saved provider after the picker unmounts', () => {
  const resumed = setupProvider(providers, { pickedProvider: 'hetzner' });
  assert.ok(resumed);
  assert.equal(setupHeading(resumed, tr), 'The user data for Hetzner');
});

test('a new selection wins over saved state and older setups keep the default', () => {
  assert.equal(setupProvider(providers, { pickedProvider: 'hetzner' }, 'digitalocean'), providers[0]);
  assert.equal(setupProvider(providers, {}), providers[0]);
});
