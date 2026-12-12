export function Panel() {
  return (
    <div className="pointer-events-none absolute inset-0 flex justify-end p-3">
      <div className="pointer-events-auto flex w-[260px] flex-col gap-2">
        <div className="panel p-4 flex flex-col gap-1">
          <h1 className="font-display text-lg text-primary">VOXEL WORLD</h1>
          <p className="text-xs text-muted-foreground">Version 1</p>
        </div>
      </div>
    </div>
  );
}
