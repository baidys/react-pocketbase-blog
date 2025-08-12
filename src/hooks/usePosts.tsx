const API_BASE_URL = 'http://localhost:8090' // CHANGE VALUE !!!
// CHANGE VALUE !!!!
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

interface propsType {
  children: React.ReactNode;
}

type postType = {
  page: number;
  perPage: number;
  totalPages: number;
  totalItems: number;
  items: [
    {
      [key: string]: string;
    }
  ];
};

interface contextType {
  loading: boolean;
  postslist?: postType;
  error?: Error | null;
}

export const postsContext = createContext<contextType>({ loading: true });

export function PostsContextProvider({ children }: propsType) {
  const [postslist, setPostslist] = useState({});
  const [error, setError] = useState<null | Error>(null);
  const [loading, setLoading] = useState(true);

  const fetchPosts = useCallback(() => {
    fetch(`${API_BASE_URL}/api/collections/posts/records`)
      .then((res) => {
        if (res.status === 200) {
          res
            .json()
            .then((res) => setPostslist(res))
            .catch((err) => setError(err));
        } else {
          res
            .json()
            .then((err) => setError(new Error(err.message)))
            .catch((err) => setError(err));
        }
      })
      .catch((err) => setError(err))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    fetchPosts();
  }, []);

  return (
    <postsContext.Provider
      value={{
        loading: loading,
        postslist: postslist as postType,
        error: error,
      }}
    >
      {children}
    </postsContext.Provider>
  );
}

export const usePosts = () => useContext(postsContext);
