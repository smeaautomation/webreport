import { useState } from "react";
import { AppShell } from "./components/AppShell.jsx";
import { loadDashboardData, resetDashboardData, saveDashboardData } from "./data/dashboardData.js";
import { BoardView } from "./views/BoardView.jsx";
import { DetailView } from "./views/DetailView.jsx";
import { EditView } from "./views/EditView.jsx";
import { LoginView } from "./views/LoginView.jsx";
import { ReportView } from "./views/ReportView.jsx";

const EDIT_SESSION_KEY = "project-web-dashboard:editor-authenticated";

function hasEditorSession() {
  return globalThis.sessionStorage?.getItem(EDIT_SESSION_KEY) === "true";
}

function initialView() {
  const value = globalThis.location?.hash.replace("#/", "");
  const requestedView = ["board", "detail", "report", "login", "edit"].includes(value) ? value : "board";
  if (requestedView === "edit" && !hasEditorSession()) return "login";
  if (requestedView === "login" && hasEditorSession()) return "edit";
  return requestedView;
}

export function App() {
  const [data, setData] = useState(() => loadDashboardData());
  const [activeChannel, setActiveChannel] = useState("internal");
  const [editorAuthenticated, setEditorAuthenticated] = useState(hasEditorSession);
  const [view, setView] = useState(initialView);
  const channel = data.channels[activeChannel];

  function changeView(nextView) {
    const resolvedView = nextView === "edit" && !editorAuthenticated ? "login" : nextView;
    setView(resolvedView);
    if (globalThis.location) globalThis.location.hash = `#/${resolvedView}`;
  }

  function authenticateEditor(username, password) {
    if (username !== "smea" || password !== "smea2026") return false;
    globalThis.sessionStorage?.setItem(EDIT_SESSION_KEY, "true");
    setEditorAuthenticated(true);
    setView("edit");
    if (globalThis.location) globalThis.location.hash = "#/edit";
    return true;
  }

  function saveEdits(nextData) {
    setData(saveDashboardData(globalThis.localStorage, nextData));
    changeView("board");
  }

  function resetEdits() {
    setData(resetDashboardData(globalThis.localStorage));
    changeView("board");
  }

  return (
    <AppShell
      data={data}
      activeChannel={activeChannel}
      onChannelChange={setActiveChannel}
      view={view}
      onViewChange={changeView}
      onEdit={() => changeView(editorAuthenticated ? "edit" : "login")}
    >
      {view === "board" && <BoardView channel={channel} lastUpdated={data.lastUpdated} />}
      {view === "detail" && <DetailView channel={channel} lastUpdated={data.lastUpdated} />}
      {view === "report" && <ReportView data={data} activeChannel={activeChannel} />}
      {view === "login" && (
        <LoginView onLogin={authenticateEditor} onCancel={() => changeView("board")} />
      )}
      {view === "edit" && (
        <EditView
          data={data}
          activeChannel={activeChannel}
          onSave={saveEdits}
          onCancel={() => changeView("board")}
          onReset={resetEdits}
        />
      )}
    </AppShell>
  );
}
