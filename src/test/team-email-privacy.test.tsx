import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import TeamMemberForm from '@/components/TeamMemberForm';
const mocks = vi.hoisted(() => ({ rpc: vi.fn() }));
vi.mock('@/integrations/supabase/client', () => ({ supabase: { rpc: mocks.rpc } }));
vi.mock('@/components/ui/image-upload', () => ({ ImageUpload: () => null }));
vi.mock('sonner', () => ({ toast: { success: vi.fn(), error: vi.fn() } }));
afterEach(cleanup);
it('saves an existing private email alongside admin profile edits without placing it in public fields', async () => {
  mocks.rpc.mockResolvedValue({ data: 'member-1', error: null });
  const saved = vi.fn();
  render(<TeamMemberForm onMemberAdded={saved} editingMember={{ id: 'member-1', name: 'Team Member', role: 'Tutor', location: 'Dallas', latitude: 32, longitude: -96, email: 'private@example.org' }} />);
  expect(screen.getByLabelText('Email (admins only)')).toHaveValue('private@example.org');
  fireEvent.click(screen.getByRole('button', { name: 'Update Member' }));
  await waitFor(() => expect(saved).toHaveBeenCalled());
  expect(mocks.rpc).toHaveBeenCalledWith('save_team_member', {
    member_id: 'member-1', contact_email: 'private@example.org',
    member_data: { name: 'Team Member', role: 'Tutor', location: 'Dallas', latitude: 32, longitude: -96, school: null, profile_image_url: null },
  });
});