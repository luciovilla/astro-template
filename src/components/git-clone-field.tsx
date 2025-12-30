import { Check, Copy } from "lucide-react";

import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group";
import { useCopyToClipboard } from "@/hooks/use-copy-to-clipboard";

export function GitCloneField() {
  const [isCopied, copyText] = useCopyToClipboard();

  return (
    <div className="w-full max-w-xs">
      <InputGroup>
        <InputGroupInput
          placeholder="git clone https://github.com/luciovilla/astro-template.git"
          readOnly
        />
        <InputGroupAddon align="inline-end">
          <InputGroupButton
            aria-label="Copy"
            onClick={() =>
              copyText(
                "git clone https://github.com/luciovilla/astro-template.git",
              )
            }
            size="icon-xs"
            title="Copy"
          >
            {isCopied ? <Check /> : <Copy />}
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
    </div>
  );
}
