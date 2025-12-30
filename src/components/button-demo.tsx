import { Button } from "@/components/ui/button";

export function ButtonDemo() {
  return (
    <div className="w-full lg:max-w-md rounded-lg border p-6">
      <div className="flex flex-col items-center gap-4 text-center">
        <div className="font-medium tracking-tight">Button</div>
        <div className="flex flex-col items-start gap-2 sm:flex-row">
          <Button size="sm">Default</Button>
          <Button size="sm" variant="outline">
            Outline
          </Button>
          <Button size="sm" variant="secondary">
            Secondary
          </Button>
        </div>
      </div>
    </div>
  );
}
