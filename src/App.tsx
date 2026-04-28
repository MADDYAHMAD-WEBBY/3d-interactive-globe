/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Globe3DDemo from './components/3d-globe-demo';

export default function App() {
  return (
    <div className="min-h-screen bg-neutral-950 text-white">
      <header className="border-b border-neutral-800 p-4 text-center">
        <h1 className="text-2xl font-bold tracking-tight">Interactive 3D Earth</h1>
        <p className="mt-1 text-sm text-neutral-400">Drag to rotate • Click markers</p>
      </header>
      <main className="flex min-h-[calc(100vh-100px)] items-center justify-center p-4">
        <div className="h-[600px] w-full max-w-4xl overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-900/50 shadow-2xl backdrop-blur-sm">
          <Globe3DDemo />
        </div>
      </main>
    </div>
  );
}
