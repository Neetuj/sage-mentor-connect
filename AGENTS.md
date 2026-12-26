# Project architecture

- Use the existing React/Vite single-page app and BrowserRouter for portal pages; this preserves the site’s existing navigation.
- Admin authorization comes from protected public.user_roles through is_admin, never profiles.role or editable metadata; application and hours access is enforced by database policies and validation triggers.
- Portal reads and writes use TanStack Query; private uploads use the Storage API with real byte progress and short-lived signed links for authorized viewing.
- No additional account-profile fields are required for the portals; volunteer names belong on hours submissions.
- Store team emails separately in admin-only team_member_contacts; use the invoker save_team_member RPC for atomic profile/contact edits so public team queries cannot expose emails.
