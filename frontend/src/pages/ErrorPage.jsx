import { useRouteError } from "react-router-dom";
import MainNav from "../components/MainNavigation";
import PageContent from "../components/PageContent";

export default function ErrorPage() {
  const error = useRouteError();
  let title = "An Error Occured";
  let message = "Something went wrong";
  if (error.status === 500) {
    message = JSON.parse(error.data).message;
  }
  if (error.status === 404) {
    title = "Not Found";
    message = "Please Try Again";
  }
  return (
    <>
      <MainNav />
      <main>
        <PageContent title={title}>
          <p>{message}</p>
        </PageContent>
      </main>
    </>
  );
}
