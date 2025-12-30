import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export function AvatarDemo() {
  return (
    <div className="w-full lg:max-w-md rounded-lg border p-6">
      <div className="flex flex-col items-center gap-4 text-center">
        <div className="font-medium tracking-tight">Avatar</div>
        <div className="flex flex-row flex-wrap items-center gap-12">
          <Avatar>
            <AvatarImage
              alt="@shadcn"
              src="https://github.com/luciovilla.png"
            />
            <AvatarFallback>LV</AvatarFallback>
          </Avatar>

          <div className="*:data-[slot=avatar]:ring-background flex -space-x-2 *:data-[slot=avatar]:ring-2 *:data-[slot=avatar]:grayscale">
            <Avatar>
              <AvatarImage
                alt="@luciovilla"
                src="https://github.com/luciovilla.png"
              />
              <AvatarFallback>LV</AvatarFallback>
            </Avatar>
            <Avatar>
              <AvatarImage
                alt="@luciovilla"
                src="https://github.com/luciovilla.png"
              />
              <AvatarFallback>LV</AvatarFallback>
            </Avatar>
            <Avatar>
              <AvatarImage
                alt="@luciovilla"
                src="https://github.com/luciovilla.png"
              />
              <AvatarFallback>EV</AvatarFallback>
            </Avatar>
          </div>
        </div>
      </div>
    </div>
  );
}
