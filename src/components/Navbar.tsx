import Logo from "./ui/logo";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub } from "@fortawesome/free-brands-svg-icons";
import { Button } from "./ui/button";

export default function Navbar() {
  return (
    <header className="absolute inset-x-0 top-0 z-50">
      <div className="flex w-full md:px-12 md:py-6 max-md:p-5 items-center">
        <div className="flex">
          <Logo />
        </div>
        <div className="grid justify-items-end w-full">
          <a href="https://github.com/baidys/react-pocketbase-blog">
            <Button className="cursor-pointer">
              <FontAwesomeIcon icon={faGithub} />
              Github repo
            </Button>
          </a>
        </div>
      </div>
    </header>
  );
}
