import { usePosts } from "@/hooks/usePosts";
import { useEffect, useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import Spinner from "./ui/spinner";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeftLong } from "@fortawesome/free-solid-svg-icons";
import ErrorElement from "./ErrorElement";

export default function PostPage() {
  const { id } = useParams();
  const { loading, postslist, error } = usePosts();

  const post = useMemo(() => {
    if (!loading && postslist?.items) {
      const requestedPost = postslist.items.filter((item) => item.id === id)
      if (requestedPost.length === 1) {
        return requestedPost[0]
      }
    }
    return "loading";
  }, [postslist]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (loading || post === "loading") {
    return (
      <div className="flex justify-center w-full h-screen">
        <div className="content-center">
          <Spinner />
        </div>
      </div>
    );
  } else if (error) {
    return <ErrorElement errorProps={error} />;
  } else if (post) {
    return (
      <div className="h-screen content-center">
        <div className="flex justify-center">
          <div className="w-3xl grid col-1 gap-2 lg:py-12 max-lg:p-6">
            <Link to="/">
              <p className="cursor-pointer hover:underline">
                <FontAwesomeIcon icon={faArrowLeftLong} /> Go back
              </p>
            </Link>
            <h1 className="scroll-m-20 text-4xl font-extrabold tracking-tight text-balance break-all">
              {post.title}
            </h1>
            <p className="text-muted-foreground text-xl">
              {Dateformat2string(post.updated)}
            </p>
            <div dangerouslySetInnerHTML={{ __html: post.content }} className="break-all" />
          </div>
        </div>
      </div>
    );
  }
  return (
    <ErrorElement errorProps={new Error(`No article matches id : "${id}"`)} />
  );
}

function Dateformat2string(param: string): string {
  const date = new Date(param);
  const monthsOfYear = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];
  const monthName = monthsOfYear[date.getUTCMonth()];
  const dayOfMonth = date.getUTCDate();
  const year = date.getUTCFullYear();

  return monthName + " " + dayOfMonth + ", " + year;
}
