begin;

-- SECURITY DEFINER 함수는 Data API에 노출되는 public 스키마 밖에 둡니다.
create schema if not exists private;
revoke all on schema private from public, anon;
grant usage on schema private to authenticated;

create or replace function private.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.profiles
    where id = (select auth.uid()) and role = 'admin'
  );
$$;

revoke all on function private.is_admin() from public, anon, authenticated;
grant execute on function private.is_admin() to authenticated;

create or replace function private.sync_auth_user_profile()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (
    id, email, full_name, avatar_url, provider, last_sign_in_at
  )
  values (
    new.id,
    new.email,
    coalesce(
      new.raw_user_meta_data ->> 'full_name',
      new.raw_user_meta_data ->> 'name'
    ),
    coalesce(
      new.raw_user_meta_data ->> 'avatar_url',
      new.raw_user_meta_data ->> 'picture'
    ),
    new.raw_app_meta_data ->> 'provider',
    new.last_sign_in_at
  )
  on conflict (id) do update set
    email = excluded.email,
    full_name = excluded.full_name,
    avatar_url = excluded.avatar_url,
    provider = excluded.provider,
    last_sign_in_at = excluded.last_sign_in_at,
    updated_at = now();

  return new;
end;
$$;

revoke all on function private.sync_auth_user_profile()
  from public, anon, authenticated;

drop trigger if exists on_auth_user_profile_sync on auth.users;
create trigger on_auth_user_profile_sync
  after insert or update of
    email, raw_user_meta_data, raw_app_meta_data, last_sign_in_at
  on auth.users
  for each row execute function private.sync_auth_user_profile();

-- 관리자 정책이 public.is_admin() 대신 비공개 helper를 사용하도록 교체합니다.
drop policy if exists "profiles_admin_select_all" on public.profiles;
create policy "profiles_admin_select_all"
  on public.profiles for select to authenticated
  using ((select private.is_admin()));

drop policy if exists "profiles_admin_update_all" on public.profiles;
create policy "profiles_admin_update_all"
  on public.profiles for update to authenticated
  using ((select private.is_admin()))
  with check ((select private.is_admin()));

drop policy if exists "inquiries_admin_select_all"
  on public.support_inquiries;
create policy "inquiries_admin_select_all"
  on public.support_inquiries for select to authenticated
  using ((select private.is_admin()));

drop policy if exists "inquiries_admin_update_all"
  on public.support_inquiries;
create policy "inquiries_admin_update_all"
  on public.support_inquiries for update to authenticated
  using ((select private.is_admin()))
  with check ((select private.is_admin()));

drop policy if exists "inquiries_admin_delete_all"
  on public.support_inquiries;
create policy "inquiries_admin_delete_all"
  on public.support_inquiries for delete to authenticated
  using ((select private.is_admin()));

-- 더 이상 Data API에서 직접 호출하지 않는 공개 함수들을 제거합니다.
drop function if exists public.set_user_role(uuid, text);
drop function if exists public.is_admin();
drop function if exists public.sync_auth_user_profile();

-- public 스키마에 새로 생성되는 함수의 기본 실행 권한도 제한합니다.
alter default privileges in schema public
  revoke execute on functions from public, anon, authenticated;

commit;
