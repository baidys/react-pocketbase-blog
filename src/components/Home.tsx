import { usePosts } from "@/hooks/usePosts";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Button } from "./ui/button";
import Spinner from "./ui/spinner";
import { Link } from "react-router-dom";
import Navbar from "./Navbar";
import ErrorElement from "./ErrorElement";

export default function Home() {
  const { loading, postslist, error } = usePosts();

  if (loading) {
    return (
      <div className="flex justify-center w-full h-screen">
        <div className="content-center">
          <Spinner />
        </div>
      </div>
    );
  } else if (postslist?.items) {
    return (
      <>
        <Navbar />
        <div className="h-screen content-center w-full">
          <div className="text-center px-4">
            <h1 className="scroll-m-20 text-4xl font-extrabold tracking-tight text-balance">
              Simple blog with React and PocketBase
            </h1>
            <p className="mt-8 leading-7 [&:not(:first-child)]:mt-6 lg:px-[30%]">
              Effortless content management with React frontend & PocketBase
              backend. Open-source & welcoming contributions, ⭐ Star, fork, or
              help build the next feature!
            </p>
          </div>
        </div>

        <div className="content-center">
          <div className="flex justify-center w-full">
            <div className="grid grid-cols-3 gap-4 max-xl:grid-cols-2 max-md:grid-cols-1 md:px-12 max-md:px-4 md:mb-12 max-md:mb-4 w-full">
              {postslist.items.map((post) => (
                <Card key={post.id}>
                  <CardHeader>
                    <CardTitle className="break-all">{post.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="">
                    <CardDescription className="break-all">{post.description}</CardDescription>
                  </CardContent>
                  <CardFooter className="h-full items-end">
                    <Link to={`/post/${post.id}`}>
                      <Button className="cursor-pointer">Read article</Button>
                    </Link>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </>
    );
  } else if (error) {
    return <ErrorElement errorProps={error} />;
  } else {
    <ErrorElement errorProps={null} />;
  }
}
