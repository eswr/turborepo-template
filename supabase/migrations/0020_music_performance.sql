do $$
 begin
   if to_regclass('supabase_migrations.schema_migrations') is not null then
     delete from supabase_migrations.schema_migrations where version = '0020';
   end if;
end $$;
 
-- Performance optimization and analytics
-- Indexes, materialized views, and performance monitoring

-- Additional performance indexes
create index if not exists tracks_composite_play_idx on public.tracks(status, play_count desc, created_at desc);
create index if not exists tracks_bpm_key_idx on public.tracks(bpm, key_signature) where status = 'ready';
create index if not exists tracks_genre_play_idx on public.tracks using gin (genres) where play_count > 10;
create index if not exists albums_artist_release_idx on public.albums(artist_id, release_date desc);
create index if not exists listening_history_user_completion_idx on public.listening_history(user_id, completion_percentage desc, started_at desc);
create index if not exists listening_history_track_completion_idx on public.listening_history(track_id, completion_percentage desc, started_at desc);

-- Materialized views for expensive queries

-- Trending tracks materialized view
create materialized view public.mv_trending_tracks as
select 
  t.id,
  t.title,
  t.artist_id,
  a.name as artist_name,
  t.album_id,
  al.title as album_title,
  t.duration_seconds,
  t.bpm,
  t.genres,
  t.play_count,
  t.like_count,
  lh.recent_plays,
  lh.avg_completion_rate,
  lh.trend_score,
  lh.last_updated
from public.tracks t
join public.artists a on t.artist_id = a.id
join public.albums al on t.album_id = al.id
join (
  select 
    lh.track_id,
    count(*) as recent_plays,
    avg(lh.completion_percentage) as avg_completion_rate,
    max(lh.started_at) as last_updated,
    (count(*) * avg(lh.completion_percentage) / 100.0 + t.play_count / 1000.0) as trend_score
  from public.listening_history lh
  join public.tracks t on lh.track_id = t.id
  where lh.started_at > now() - interval '7 days'
  and lh.org_id = app.current_org_id()
  group by lh.track_id, t.play_count
  having count(*) >= 3
) lh on t.id = lh.track_id
where t.status = 'ready'
and t.play_count > 0;

create unique index if not exists mv_trending_tracks_id_idx on public.mv_trending_tracks(id);
create index if not exists mv_trending_tracks_score_idx on public.mv_trending_tracks(trend_score desc);

-- User listening profile materialized view
create materialized view public.mv_user_profiles as
select 
  u.id as user_id,
  p.display_name,
  up.stats,
  up.top_genres,
  up.top_artists,
  up.listening_personality,
  up.last_updated
from auth.users u
join public.profiles p on u.id = p.user_id
left join (
  select 
    lh.user_id,
    json_build_object(
      'total_plays', count(*),
      'unique_tracks', count(distinct lh.track_id),
      'total_time', sum(lh.duration_played_seconds),
      'avg_completion', avg(lh.completion_percentage),
      'favorite_time_of_day', extract(
        hour from (timestamp 'epoch' + avg(extract(epoch from lh.started_at)) * interval '1 second')
      )::int
    ) as stats,
    array_agg(distinct genre) as top_genres,
    array_agg(distinct artist_name) as top_artists,
    case 
      when avg(lh.completion_percentage) > 80 then 'completionist'
      when count(distinct lh.track_id) > 100 then 'explorer'
      when avg(lh.duration_played_seconds) > 180 then 'deep_listener'
      else 'casual'
    end as listening_personality,
    max(lh.started_at) as last_updated
  from public.listening_history lh
  join public.tracks t on lh.track_id = t.id
  join public.artists a on t.artist_id = a.id
  cross join lateral (
    select unnest(t.genres) as genre
  ) genres
  cross join lateral (
    select a.name as artist_name
  ) artist
  group by lh.user_id
) up on u.id = up.user_id;

create unique index if not exists mv_user_profiles_user_id_idx on public.mv_user_profiles(user_id);

-- Artist performance materialized view
create materialized view public.mv_artist_performance as
select 
  a.id,
  a.name,
  ap.stats,
  ap.popularity_trend,
  ap.top_tracks,
  ap.fan_demographics,
  ap.last_updated
from public.artists a
left join (
  select 
    t.artist_id,
    json_build_object(
      'total_tracks', count(*),
      'total_plays', sum(t.play_count),
      'total_likes', sum(t.like_count),
      'avg_track_duration', avg(t.duration_seconds),
      'avg_bpm', avg(t.bpm)
    ) as stats,
    case 
      when sum(t.play_count) > lag(sum(t.play_count), 1, 0) over (order by max(t.created_at)) then 'rising'
      when sum(t.play_count) < lag(sum(t.play_count), 1, 0) over (order by max(t.created_at)) then 'declining'
      else 'stable'
    end as popularity_trend,
    array_agg(
      json_build_object(
        'track_id', t.id,
        'title', t.title,
        'play_count', t.play_count
      ) order by t.play_count desc
    ) filter (where t.play_count > 0) as top_tracks,
    json_build_object(
      'age_distribution', '18-24', -- placeholder - would need user age data
      'geographic_distribution', 'US,UK,CA' -- placeholder - would need geo data
    ) as fan_demographics,
    max(t.updated_at) as last_updated
  from public.tracks t
  where t.status = 'ready'
  group by t.artist_id
) ap on a.id = ap.artist_id;

create unique index if not exists mv_artist_performance_id_idx on public.mv_artist_performance(id);

-- Refresh materialized views function
create or replace function public.refresh_analytics_views()
returns void language plpgsql as $$
begin
  refresh materialized view concurrently public.mv_trending_tracks;
  refresh materialized view concurrently public.mv_user_profiles;
  refresh materialized view concurrently public.mv_artist_performance;
end;
$$;

-- Performance monitoring tables
create table if not exists public.performance_metrics (
  id uuid primary key default gen_random_uuid(),
  metric_name text not null,
  metric_value numeric not null,
  metric_unit text not null,
  dimensions jsonb not null default '{}'::jsonb,
  recorded_at timestamptz not null default now(),
  test_run_id text not null
);
create index if not exists performance_metrics_name_time_idx on public.performance_metrics(metric_name, recorded_at desc);
create index if not exists performance_metrics_dimensions_idx on public.performance_metrics using gin (dimensions);

-- Slow query logging
create or replace function public.log_slow_queries()
returns trigger language plpgsql as $$
begin
  if statement_duration > 1000 then -- log queries taking more than 1 second
    insert into public.performance_metrics (
      metric_name, metric_value, metric_unit, dimensions, test_run_id
    ) values (
      'slow_query_duration',
      statement_duration,
      'milliseconds',
      jsonb_build_object(
        'query', current_query(),
        'user', current_user,
        'table', tg_table_name
      ),
      'jukebox'
    );
  end if;
  return null;
end;
$$;

-- Analytics aggregation functions
create or replace function public.get_hourly_listening_stats(p_hours int default 24)
returns table (
  hour timestamp,
  unique_users bigint,
  total_plays bigint,
  avg_completion numeric,
  top_genre text,
  total_listen_time bigint
) language sql as $$
select 
  date_trunc('hour', lh.started_at) as hour,
  count(distinct lh.user_id) as unique_users,
  count(*) as total_plays,
  avg(lh.completion_percentage) as avg_completion,
  mode() within group (order by genre) as top_genre,
  sum(lh.duration_played_seconds) as total_listen_time
from public.listening_history lh
join public.tracks t on lh.track_id = t.id
cross join lateral (
  select unnest(t.genres) as genre
  limit 1
) genres
where lh.started_at > now() - interval '1 hour' * p_hours
group by date_trunc('hour', lh.started_at)
order by hour desc;
$$;

create or replace function public.get_genre_popularity(p_days int default 30)
returns table (
  genre text,
  play_count bigint,
  unique_users bigint,
  avg_completion_rate numeric,
  growth_rate numeric
) language sql as $$
with genre_stats as (
  select 
    genre,
    count(*) as play_count,
    count(distinct lh.user_id) as unique_users,
    avg(lh.completion_percentage) as avg_completion_rate
  from public.listening_history lh
  join public.tracks t on lh.track_id = t.id
  cross join lateral unnest(t.genres) as genre
  where lh.started_at > now() - interval '1 day' * p_days
  group by genre
),
previous_stats as (
  select 
    genre,
    count(*) as play_count
  from public.listening_history lh
  join public.tracks t on lh.track_id = t.id
  cross join lateral unnest(t.genres) as genre
  where lh.started_at between now() - interval '1 day' * (p_days * 2) and now() - interval '1 day' * p_days
  group by genre
)
select 
  gs.genre,
  gs.play_count,
  gs.unique_users,
  gs.avg_completion_rate,
  case 
    when ps.play_count > 0 then (gs.play_count::numeric - ps.play_count::numeric) / ps.play_count::numeric * 100
    else 0
  end as growth_rate
from genre_stats gs
left join previous_stats ps on gs.genre = ps.genre
order by gs.play_count desc;
$$;

create or replace function public.get_user_retention_metrics()
returns table (
  cohort_date date,
  cohort_size bigint,
  day_1_retention numeric,
  day_7_retention numeric,
  day_30_retention numeric
) language sql as $$
with user_cohorts as (
  select 
    date(lh.started_at) as cohort_date,
    lh.user_id,
    min(lh.started_at) as first_listen
  from public.listening_history lh
  group by date(lh.started_at), lh.user_id
),
retention_data as (
  select 
    cohort_date,
    count(distinct uc.user_id) as cohort_size,
    count(distinct case when lh2.started_at >= first_listen + interval '1 day' then uc.user_id end) * 100.0 / count(distinct uc.user_id) as day_1_retention,
    count(distinct case when lh2.started_at >= first_listen + interval '7 days' then uc.user_id end) * 100.0 / count(distinct uc.user_id) as day_7_retention,
    count(distinct case when lh2.started_at >= first_listen + interval '30 days' then uc.user_id end) * 100.0 / count(distinct uc.user_id) as day_30_retention
  from user_cohorts uc
  left join public.listening_history lh2 on uc.user_id = lh2.user_id
  group by cohort_date
)
select * from retention_data
where cohort_date >= now() - interval '90 days'
order by cohort_date desc;
$$;

-- Database optimization functions
create or replace function public.analyze_table_stats()
returns table (
  table_name text,
  row_count bigint,
  table_size_mb numeric,
  index_size_mb numeric,
  last_vacuum timestamptz,
  last_analyze timestamptz
) language sql as $$
select 
  schemaname || '.' || relname as table_name,
  n_tup_ins - n_tup_del as row_count,
  round(pg_total_relation_size(schemaname||'.'||relname) / 1024.0 / 1024.0, 2) as table_size_mb,
  round(pg_indexes_size(schemaname||'.'||relname) / 1024.0 / 1024.0, 2) as index_size_mb,
  last_vacuum,
  last_analyze
from pg_stat_user_tables
where schemaname = 'public'
and relname in (
  'tracks', 'albums', 'artists', 'playlists', 'listening_history',
  'user_likes', 'comments', 'player_sessions', 'listening_parties'
);
$$;

create or replace function public.optimize_database()
returns text language plpgsql as $$
declare
  v_result text := 'Database optimization completed:';
begin
  -- Analyze key tables
  execute 'analyze public.tracks';
  execute 'analyze public.listening_history';
  execute 'analyze public.user_likes';
  execute 'analyze public.player_sessions';
  
  -- Refresh materialized views
  perform public.refresh_analytics_views();
  
  -- Update table statistics
  v_result := v_result || ' Analyzed tables, refreshed views.';
  
  return v_result;
end;
$$;

commit;
