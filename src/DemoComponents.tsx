import { ArrowRight } from "lucide-react";

import { AvatarDemo } from "@/components/avatar-demo";
import { BadgeDemo } from "@/components/badge-demo";
import { ButtonDemo } from "@/components/button-demo";
import { CardDemo } from "@/components/card-demo";
import { DialogDemo } from "@/components/dialog-demo";
import { DropdownMenuDemo } from "@/components/dropdown-menu-demo";
import { GitCloneField } from "@/components/git-clone-field";
import { InputGroupDemo } from "@/components/input-group-demo";
import { PopoverDemo } from "@/components/popover-demo";
import { SheetDemo } from "@/components/sheet-demo";
import { SonnerDemo } from "@/components/sonner-demo";
import { Badge } from "@/components/ui/badge";

export const DemoComponents = () => {
  return (
    <main className="p-8">
      <section className="pt-6 pb-32 md:pt-10 lg:pb-40 lg:pt-24">
        <div className="max-w-5xl flex flex-col items-center gap-4 text-center mx-auto">
          <Badge asChild className="border-none" variant="outline">
            <a href="https://github.com/luciovilla/astro-template.git">
              Github
              <ArrowRight />
            </a>
          </Badge>
          <h1 className="text-primary leading-tighter text-4xl font-semibold tracking-tight text-balance lg:leading-[1.1] lg:font-semibold md:text-5xl xl:text-6xl xl:tracking-tight max-w-4xl">
            A modern Astro starter
          </h1>
          <p className="text-foreground max-w-3xl text-base text-balance sm:text-lg">
            A fast and minimal Astro template using shadcn/ui components,
            Tailwind CSS v4, and Biome for a modern front-end workflow. Open
            source.
          </p>
          <GitCloneField />
        </div>
      </section>
      <section className="flex flex-col w-full max-w-7xl mx-auto pb-32">
        <div className="container flex items-center justify-center py-4 text-muted-foreground w-full mx-auto">
          Sample components
        </div>
        <div className="mx-auto grid gap-8 py-1 md:grid-cols-2 lg:grid-cols-3 xl:gap-6 2xl:gap-8">
          <div className="flex flex-col gap-6 *:[div]:w-full *:[div]:max-w-full">
            <CardDemo />
          </div>
          <div className="flex flex-col gap-6 *:[div]:w-full *:[div]:max-w-full">
            <InputGroupDemo />
            <div className="flex flex-wrap gap-2">
              <SheetDemo />
              <PopoverDemo />
              <DropdownMenuDemo />
              <SonnerDemo />
              <DialogDemo />
            </div>
          </div>
          <div className="flex flex-col gap-6 *:[div]:w-full *:[div]:max-w-full md:col-span-2 lg:col-span-1">
            <div className="flex gap-6 lg:flex-col flex-wrap">
              <ButtonDemo />
              <AvatarDemo />
              <BadgeDemo />
            </div>
          </div>
        </div>
      </section>

      <section className="flex flex-col w-full max-w-4xl mx-auto pb-32">
        <div className="container flex items-center sm:justify-center py-4 text-muted-foreground w-full mx-auto">
          Features
        </div>
        <div className="sm:mx-auto grid gap-8 py-1 sm:grid-cols-2 lg:grid-cols-4 xl:gap-6 2xl:gap-8">
          <div className="w-full lg:max-w-md">
            <div className="font-semibold">Astro v5</div>
            <div className="text-muted-foreground text-sm">
              Fast, static and SEO ready sites
            </div>
          </div>
          <div className="w-full lg:max-w-md">
            <div className="font-semibold">Tailwind CSS v4</div>
            <div className="text-sm text-muted-foreground">
              Rapidly design websites
            </div>
          </div>
          <div className="w-full lg:max-w-md">
            <div className="font-semibold">shadcn/ui</div>
            <div className="text-muted-foreground text-sm">
              Ready to use UI components
            </div>
          </div>
          <div className="w-full lg:max-w-md">
            <div className="font-semibold">Biome</div>
            <div className="text-muted-foreground text-sm">
              Fast linting & formatting
            </div>
          </div>
        </div>
      </section>

      <section className="flex justify-center w-full max-w-4xl mx-auto pb-12">
        <div className="text-muted-foreground w-full px-1 text-center text-xs leading-loose sm:text-sm">
          Built by{" "}
          <a
            className="underline underline-offset-2"
            href="https://twitter.com/shadcn"
            rel="noreferrer"
            target="_blank"
          >
            Lucio Villa
          </a>
          . Source code available on{" "}
          <a
            className="underline underline-offset-2"
            href="https://github.com/luciovilla/astro-template"
            rel="noreferrer"
            target="_blank"
          >
            GitHub
          </a>
          .
        </div>
      </section>
    </main>
  );
};
