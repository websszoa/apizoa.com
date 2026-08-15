begin;

alter table public.support_inquiries
  alter column status set default 'in_progress';

update public.support_inquiries
set status = 'in_progress'
where status = 'pending';

commit;
