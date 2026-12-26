-- artonline v18: "Obrisi razgovor" sakriva privatni razgovor samo za tebe.
-- Pokreni jednom u SQL Editoru (poslije v16), PRIJE novog app.js.
alter table public.conv_members add column if not exists cleared_at timestamptz;

create or replace function public.delete_dm(c public.convs.id%type) returns void
language plpgsql security definer set search_path = public as $$
declare other uuid;
begin
  if not exists (select 1 from conv_members m join convs v on v.id = m.conv_id
                 where m.conv_id = c and m.user_id = auth.uid() and v.kind = 'dm') then
    raise exception 'not_allowed';
  end if;
  select user_id into other from conv_members where conv_id = c and user_id <> auth.uid();

  update conv_members set cleared_at = now(), last_read = now(),
    -- ako niste prijatelji, nova poruka se vraca kao zahtjev
    pending = pending or (other is not null and not are_friends(auth.uid(), other))
  where conv_id = c and user_id = auth.uid();

  -- brisi sve: povlacis svoj neprihvaceni zahtjev, ili su oboje obrisali
  if exists (select 1 from conv_members where conv_id = c and user_id = other and pending and cleared_at is null)
     or not exists (select 1 from conv_members m join convs v on v.id = m.conv_id
                    where m.conv_id = c and (m.cleared_at is null or m.cleared_at < v.last_at)) then
    delete from messages where conv_id = c;
    delete from conv_members where conv_id = c;
    delete from convs where id = c;
  end if;
end $$;
revoke execute on function public.delete_dm from public, anon;
grant execute on function public.delete_dm to authenticated;

-- popravka postojecih "?" razgovora: vrati osobu koja je obrisala (nadje se po porukama)
insert into public.conv_members (conv_id, user_id, last_read, cleared_at)
select distinct m.conv_id, m.sender, now(), now()
from public.messages m
join public.convs v on v.id = m.conv_id and v.kind = 'dm'
where not exists (select 1 from public.conv_members x
                  where x.conv_id = m.conv_id and x.user_id = m.sender)
  and (select count(*) from public.conv_members x where x.conv_id = m.conv_id) = 1;

select 'v18 OK' as rezultat;
