alter table public.site_settings add column if not exists flash_enabled boolean default true;
alter table public.site_settings add column if not exists flash_text text default 'Happy New Year!';
alter table public.site_settings add column if not exists flash_subtext text default 'Wishing you a musical year ahead';
alter table public.site_settings add column if not exists flash_font_size int default 68;
alter table public.site_settings add column if not exists flash_seconds int default 3;
update public.site_settings set flash_enabled=true, flash_text='Happy New Year!', flash_subtext='Wishing you a musical year ahead', flash_font_size=68, flash_seconds=3 where id=1;
