begin;

-- 회원 프로필
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text unique,
  full_name text,
  avatar_url text,
  provider text,
  role text not null default 'member' check (role in ('member', 'admin')),
  last_sign_in_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

comment on table public.profiles is 'Supabase Auth 사용자와 연결된 APIZOA 회원 프로필';
comment on column public.profiles.role is 'member 또는 admin';

-- 고객 지원 문의
create table if not exists public.support_inquiries (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles (id) on delete set null,
  type text not null check (
    type in ('inquiry', 'registration', 'report', 'revision')
  ),
  email text not null,
  title text not null check (char_length(title) between 2 and 100),
  site text,
  content text not null check (char_length(content) between 10 and 5000),
  privacy_accepted_at timestamptz not null default now(),
  status text not null default 'in_progress' check (
    status in ('pending', 'in_progress', 'resolved', 'closed')
  ),
  admin_note text,
  response text,
  responded_at timestamptz,
  responded_by uuid references public.profiles (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

comment on table public.support_inquiries is '문의사항, 등록문의, 불편신고, 수정요청';

create index if not exists profiles_role_idx on public.profiles (role);
create index if not exists support_inquiries_user_id_idx
  on public.support_inquiries (user_id);
create index if not exists support_inquiries_status_created_at_idx
  on public.support_inquiries (status, created_at desc);
create index if not exists support_inquiries_type_created_at_idx
  on public.support_inquiries (type, created_at desc);

-- updated_at 자동 갱신
create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists profiles_set_updated_at on public.profiles;
create trigger profiles_set_updated_at
  before update on public.profiles
  for each row execute function public.set_updated_at();

drop trigger if exists support_inquiries_set_updated_at
  on public.support_inquiries;
create trigger support_inquiries_set_updated_at
  before update on public.support_inquiries
  for each row execute function public.set_updated_at();

-- auth.users의 회원 정보를 public.profiles에 동기화
create or replace function public.sync_auth_user_profile()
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

drop trigger if exists on_auth_user_profile_sync on auth.users;
create trigger on_auth_user_profile_sync
  after insert or update of
    email, raw_user_meta_data, raw_app_meta_data, last_sign_in_at
  on auth.users
  for each row execute function public.sync_auth_user_profile();

-- 기존 Auth 회원도 프로필 테이블에 반영
insert into public.profiles (
  id, email, full_name, avatar_url, provider, last_sign_in_at, created_at
)
select
  id,
  email,
  coalesce(raw_user_meta_data ->> 'full_name', raw_user_meta_data ->> 'name'),
  coalesce(raw_user_meta_data ->> 'avatar_url', raw_user_meta_data ->> 'picture'),
  raw_app_meta_data ->> 'provider',
  last_sign_in_at,
  created_at
from auth.users
on conflict (id) do update set
  email = excluded.email,
  full_name = excluded.full_name,
  avatar_url = excluded.avatar_url,
  provider = excluded.provider,
  last_sign_in_at = excluded.last_sign_in_at,
  updated_at = now();

-- RLS 정책에서 재귀 없이 관리자 여부 확인
create or replace function public.is_admin()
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

revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to authenticated;

-- 관리자가 회원 역할을 변경할 때 사용하는 안전한 RPC
create or replace function public.set_user_role(
  target_user_id uuid,
  new_role text
)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if not public.is_admin() then
    raise exception '관리자 권한이 필요합니다.';
  end if;

  if new_role not in ('member', 'admin') then
    raise exception '올바르지 않은 회원 역할입니다.';
  end if;

  update public.profiles
  set role = new_role
  where id = target_user_id;
end;
$$;

revoke all on function public.set_user_role(uuid, text) from public;
grant execute on function public.set_user_role(uuid, text) to authenticated;

alter table public.profiles enable row level security;
alter table public.support_inquiries enable row level security;

-- 기본 테이블 권한을 명시적으로 제한
revoke all on public.profiles from anon, authenticated;
grant select on public.profiles to authenticated;
grant update (full_name, avatar_url) on public.profiles to authenticated;
grant select, insert, update, delete on public.profiles to service_role;

revoke all on public.support_inquiries from anon, authenticated;
grant insert on public.support_inquiries to anon, authenticated;
grant select, update, delete on public.support_inquiries to authenticated;
grant select, insert, update, delete on public.support_inquiries to service_role;

drop policy if exists "profiles_select_own" on public.profiles;
create policy "profiles_select_own"
  on public.profiles for select to authenticated
  using ((select auth.uid()) = id);

drop policy if exists "profiles_update_own" on public.profiles;
create policy "profiles_update_own"
  on public.profiles for update to authenticated
  using ((select auth.uid()) = id)
  with check ((select auth.uid()) = id);

drop policy if exists "profiles_admin_select_all" on public.profiles;
create policy "profiles_admin_select_all"
  on public.profiles for select to authenticated
  using ((select public.is_admin()));

drop policy if exists "profiles_admin_update_all" on public.profiles;
create policy "profiles_admin_update_all"
  on public.profiles for update to authenticated
  using ((select public.is_admin()))
  with check ((select public.is_admin()));

drop policy if exists "inquiries_insert" on public.support_inquiries;
create policy "inquiries_insert"
  on public.support_inquiries for insert to anon, authenticated
  with check (user_id is null or user_id = (select auth.uid()));

drop policy if exists "inquiries_select_own" on public.support_inquiries;
create policy "inquiries_select_own"
  on public.support_inquiries for select to authenticated
  using (user_id = (select auth.uid()));

drop policy if exists "inquiries_admin_select_all" on public.support_inquiries;
create policy "inquiries_admin_select_all"
  on public.support_inquiries for select to authenticated
  using ((select public.is_admin()));

drop policy if exists "inquiries_admin_update_all" on public.support_inquiries;
create policy "inquiries_admin_update_all"
  on public.support_inquiries for update to authenticated
  using ((select public.is_admin()))
  with check ((select public.is_admin()));

drop policy if exists "inquiries_admin_delete_all" on public.support_inquiries;
create policy "inquiries_admin_delete_all"
  on public.support_inquiries for delete to authenticated
  using ((select public.is_admin()));

-- 최초 관리자는 SQL Editor에서 이메일을 지정해 한 번 실행하세요.
-- update public.profiles set role = 'admin' where email = 'admin@example.com';

commit;
