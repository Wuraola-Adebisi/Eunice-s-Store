import { redirect } from "next/navigation";

/** The email previews now live inside the admin sidebar. */
export default function EmailPreviewRedirect() {
  redirect("/admin#emails");
}
