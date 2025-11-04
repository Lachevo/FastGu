import { redirect } from "next/navigation";

export default function ProjectsRedirect() {
  // Redirect old /projects route to /services
  redirect("/services");
}

