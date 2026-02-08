import { redirect, useRouteLoaderData } from "react-router-dom";
import EventItem from "../components/EventItem";
export default function EventDetailPage() {
  const data = useRouteLoaderData("event-detail");
  const event = data.event;
  return (
    <>
      <EventItem event={event} />
    </>
  );
}
export async function loader({ request, params }) {
  const response = await fetch("http://localhost:8080/events/" + params.id);

  if (!response.ok) {
    throw new Response(JSON.stringify({ message: "Could not load event." }), {
      status: 500,
    });
  } else return response;
}
export async function action({ request, params }) {
  const response = await fetch("http://localhost:8080/events/" + params.id, {
    method: request.method,
  });
  if (!response.ok) {
    throw new Response(JSON.stringify({ message: "Could not load event." }), {
      status: 500,
    });
  }
  return redirect("/events");
}
