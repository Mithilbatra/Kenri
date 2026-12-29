import { workspaceKey } from "../lib/cloud-programs";
import { HomeContent } from "./home-content";

export default function HomePage() {
  return (
    <main id="main">
      <HomeContent showWorkspace={Boolean(workspaceKey)} />
    </main>
  );
}
