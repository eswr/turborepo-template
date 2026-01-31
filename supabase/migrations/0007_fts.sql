begin;

-- FTS index
create index if not exists docs_search_tsv_gin_idx on public.docs using gin (search_tsv);

-- query function
create or replace function public.search_docs(p_query text)
returns table(id uuid, title text, rank real)
language sql
stable
as $$
  select d.id, d.title,
         ts_rank(d.search_tsv, plainto_tsquery('simple', p_query)) as rank
  from public.docs d
  where d.search_tsv @@ plainto_tsquery('simple', p_query)
  order by rank desc
$$;

commit;
