"use client";
import { Button } from "@/components/ui/button";
import { usePathname, useRouter } from "next/navigation";

const NotFound = ({ searchValue }: { searchValue?: string }) => {
  const router = useRouter();
  const currentPath = usePathname();
  const checkSearchParam = currentPath?.includes("search") ? "" : "/search";

  const listSuggestion = ["osu", "minecraft", "event"];

  return (
    <div className="max-w-7xl mx-auto px-8 py-4">
      <div className="my-8">
        <h1 className="font-bold text-h3">
          Search result for{" "}
          <span className="text-primary-200">{searchValue}</span>
        </h1>
        <div className="grid place-items-center my-52">
          <h1 className="text-h4 font-bold mb-4">Here comes nothing</h1>
          <p className="text-b2">
            There’s no result for{" "}
            <span className="font-bold">{searchValue}</span>. Try to search
            these instead:
          </p>
          <div className="flex gap-2 mt-4">
            {listSuggestion.map((suggestion, _) => (
              <Button
                key={_}
                onClick={() =>
                  router.push(
                    `${currentPath}${checkSearchParam}?q=%23${suggestion}`,
                  )
                }
                variant="outline"
              >
                #{suggestion}
              </Button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
