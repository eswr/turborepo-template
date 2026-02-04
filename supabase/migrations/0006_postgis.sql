do $$
 begin
   if to_regclass('supabase_migrations.schema_migrations') is not null then
     delete from supabase_migrations.schema_migrations where version = '0006';
   end if;
end $$;
 
begin;

do $$
begin
  begin
    create extension if not exists postgis;
  exception when insufficient_privilege then null;
  end;
end $$;

-- GiST index for radius search
create index if not exists places_geog_gist_idx on public.places using gist (geog);

-- helper query (security invoker; RLS already scopes rows)
create or replace function public.search_places_within_radius(
  p_lat double precision,
  p_lon double precision,
  p_radius_m double precision
)
returns setof public.places
language sql
stable
as $$
  select *
  from public.places
  where st_dwithin(
    geog,
    st_setsrid(st_makepoint(p_lon, p_lat), 4326)::geography,
    p_radius_m
  )
  order by st_distance(
    geog,
    st_setsrid(st_makepoint(p_lon, p_lat), 4326)::geography
  ) asc
$$;

commit;
