revoke execute on function public.nw_handle_new_user() from public, anon, authenticated;
revoke execute on function public.rls_auto_enable() from public, anon, authenticated;
revoke execute on function public.nw_start_direct_conversation(uuid) from public, anon;
grant execute on function public.nw_start_direct_conversation(uuid) to authenticated;

