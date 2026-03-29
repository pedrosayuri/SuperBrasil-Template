import { Button } from "@/app/components/ui/button";
import { useSdkContext } from "@/sdk/hooks/use-sdk-provider";

export function SdkModeToggle() {
  const { mode, setMode, bridgeAvailable } = useSdkContext();

  const nextMode = mode === "mock" ? "bridge" : "mock";
  const disabled = nextMode === "bridge" && !bridgeAvailable;

  return (
    <Button
      variant="secondary"
      disabled={disabled}
      onClick={() => setMode(nextMode)}
      title={disabled ? "Bridge indisponível neste ambiente." : "Alternar modo do SDK"}
    >
      {mode === "mock" ? "Ativar SDK ON" : "Ativar SDK OFF"}
    </Button>
  );
}