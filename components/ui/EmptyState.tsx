import { Convergence } from "./Convergence";
import { Button } from "./Button";

export function EmptyState({
  title,
  body,
  action,
}: {
  title: string;
  body: string;
  action?: { label: string; onClick: () => void };
}) {
  return (
    <div className="flex flex-col items-center text-center py-13">
      <Convergence size={140} className="mb-6 opacity-70" />
      <h4 className="font-display text-md text-text-hi mb-2">{title}</h4>
      <p className="text-sm text-text-lo max-w-[38ch] mb-6">{body}</p>
      {action && (
        <Button variant="secondary" size="sm" onClick={action.onClick}>
          {action.label}
        </Button>
      )}
    </div>
  );
}
