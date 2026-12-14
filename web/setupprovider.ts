// The picker and the watch page must use the same provider for both the heading and the text to copy.
export function setupProvider<T extends { id: string }>(providers: T[], model: { pickedProvider?: string } | null, picked?: string): T | undefined {
  return providers.find((p) => p.id === (picked ?? model?.pickedProvider ?? 'digitalocean')) ?? providers[0];
}

export function setupHeading(p: { kind: string; name: string }, tr: (key: string, vars: { name: string }) => string) {
  return p.kind === 'line' ? tr('The line for {name}', { name: p.name }) : p.kind === 'bash' ? tr('The script for {name}', { name: p.name }) : tr('The user data for {name}', { name: p.name });
}
