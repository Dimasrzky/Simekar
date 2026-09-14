export function MorphingSquare({ message = "Loading..." }: { message?: string }) {
  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center gap-4">
      <div className="h-16 w-16 animate-morph-square bg-primary-600" />
      <p className="text-sm text-primary-700">{message}</p>
    </div>
  );
}
