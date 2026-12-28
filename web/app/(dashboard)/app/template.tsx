/** Each dashboard page fades in. Opacity only: a transform here would unpin the fixed bars of the pages inside. */
export default function DashboardTemplate({ children }: { children: React.ReactNode }) {
  return <div className="fade-in">{children}</div>;
}
