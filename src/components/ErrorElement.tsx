import { Link, useLocation, useRouteError } from "react-router-dom";
import Navbar from "./Navbar";

import { Button } from "./ui/button";

export default function ErrorElement({
  errorProps,
}: {
  errorProps: Error | null;
}) {
  const error = useRouteError() as {
    toString: () => string;
    status: number;
    error: { toString: () => string };
  };

  return (
    <>
      <Navbar />
      <div className="h-screen content-center w-full">
        <div className="text-center px-4">
          <h1 className="scroll-m-20 text-4xl font-extrabold tracking-tight text-balance">
            {error?.status
              ? `Error : ${error.status}`
              : "An error has occurred"}
          </h1>
          <p className="mt-8 leading-7 [&:not(:first-child)]:mt-6 lg:px-[30%]">
            {errorProps
              ? errorProps.toString()
              : error?.error?.toString()
              ? error.error.toString()
              : error?.toString()}
          </p>
          {useLocation().pathname !== "/" ? (
            <Button className="cursor-pointer mt-8">
              <Link to="/">Go to home page</Link>
            </Button>
          ) : (
            void 0
          )}
        </div>
      </div>
    </>
  );
}
