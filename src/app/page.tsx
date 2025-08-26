import { DarkmodeToggle } from "@/components/common/darkmode-toggle";
import { Button } from "@/components/ui/button";
import Image from "next/image";

export default function Home() {
  return (
    <div>
      <Button className="bg-red-500 dark:bg-yellow-300">Chek it now</Button>
      <DarkmodeToggle />
    </div>
  );
}
