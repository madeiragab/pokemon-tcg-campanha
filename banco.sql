-- Contas, baralhos e salas do jogo. Roda uma vez no Supabase (SQL Editor ou migração).

-- Perfil: apelido e os baralhos da pessoa, no mesmo texto que o jogo exporta.
create table public.perfis (
  id uuid primary key references auth.users on delete cascade,
  apelido text not null default 'Jogador' check (char_length(apelido) between 2 and 20),
  baralhos text not null default '' check (char_length(baralhos) <= 400000)
);
alter table public.perfis enable row level security;
revoke all on public.perfis from anon, authenticated;
grant select, update (apelido, baralhos) on public.perfis to authenticated;
create policy "ler o próprio perfil" on public.perfis for select to authenticated using (id = (select auth.uid()));
create policy "mudar o próprio perfil" on public.perfis for update to authenticated using (id = (select auth.uid())) with check (id = (select auth.uid()));

create function public.novo_perfil() returns trigger language plpgsql security definer set search_path = '' as $$
declare nome text := left(trim(coalesce(new.raw_user_meta_data ->> 'apelido', '')), 20);
begin
  insert into public.perfis (id, apelido) values (new.id, case when char_length(nome) < 2 then 'Jogador' else nome end);
  return new;
end $$;
revoke execute on function public.novo_perfil() from public, anon, authenticated;
create trigger criar_perfil after insert on auth.users for each row execute function public.novo_perfil();

-- Sala: duas pessoas, cada uma marca "pronto" com o baralho; quando as duas marcam, nasce uma partida com semente nova.
create table public.salas (
  codigo text primary key,
  versao text not null,
  criada timestamptz not null default now(),
  dono uuid not null references auth.users on delete cascade,
  convidado uuid references auth.users on delete set null,
  dono_nome text not null,
  convidado_nome text,
  dono_baralho jsonb check (pg_column_size(dono_baralho) < 20000),
  convidado_baralho jsonb check (pg_column_size(convidado_baralho) < 20000),
  partida int not null default 0,
  semente int,
  jogo jsonb
);
create index salas_dono on public.salas (dono);
create index salas_convidado on public.salas (convidado);
alter table public.salas enable row level security;
revoke all on public.salas from anon, authenticated;
grant select on public.salas to authenticated;
create policy "ver a própria sala" on public.salas for select to authenticated using ((select auth.uid()) in (dono, convidado));

-- Jogadas: uma linha por ação, numerada. n negativo é desistência.
create table public.jogadas (
  sala text not null references public.salas on delete cascade,
  partida int not null,
  n int not null,
  lado smallint not null,
  acao jsonb not null check (pg_column_size(acao) < 4000),
  primary key (sala, partida, n)
);
alter table public.jogadas enable row level security;
revoke all on public.jogadas from anon, authenticated;
grant select, insert on public.jogadas to authenticated;
create policy "ver as jogadas da sala" on public.jogadas for select to authenticated using (
  exists (select 1 from public.salas s where s.codigo = sala and (select auth.uid()) in (s.dono, s.convidado)));
create policy "jogar pelo próprio lado" on public.jogadas for insert to authenticated with check (
  exists (select 1 from public.salas s where s.codigo = sala and s.partida = jogadas.partida
    and lado = case (select auth.uid()) when s.dono then 0 when s.convidado then 1 end));

create function public.criar_sala(p_versao text) returns text language plpgsql security definer set search_path = '' as $$
declare eu uuid := auth.uid(); novo text;
begin
  if eu is null then raise exception 'Entre na sua conta.'; end if;
  delete from public.salas where dono = eu or criada < now() - interval '2 days';
  loop
    select string_agg(substr('ABCDEFGHJKMNPQRSTUVWXYZ23456789', 1 + floor(random() * 31)::int, 1), '') into novo from generate_series(1, 5);
    begin
      insert into public.salas (codigo, versao, dono, dono_nome) values (novo, left(p_versao, 20), eu, (select apelido from public.perfis where id = eu));
      return novo;
    exception when unique_violation then null;
    end;
  end loop;
end $$;

create function public.entrar_sala(p_codigo text, p_versao text) returns text language plpgsql security definer set search_path = '' as $$
declare eu uuid := auth.uid(); s public.salas;
begin
  if eu is null then raise exception 'Entre na sua conta.'; end if;
  select * into s from public.salas where codigo = upper(trim(p_codigo)) for update;
  if not found then raise exception 'Sala não encontrada. Confira o código.'; end if;
  if eu = s.dono or eu = s.convidado then return s.codigo; end if;
  if s.convidado is not null then raise exception 'Essa sala já está cheia.'; end if;
  if s.versao <> p_versao then raise exception 'Vocês estão em versões diferentes do jogo. Atualizem a página os dois e criem outra sala.'; end if;
  update public.salas set convidado = eu, convidado_nome = (select apelido from public.perfis where id = eu), jogo = null where codigo = s.codigo;
  return s.codigo;
end $$;

create function public.marcar_pronto(p_codigo text, p_baralho jsonb) returns void language plpgsql security definer set search_path = '' as $$
declare eu uuid := auth.uid(); s public.salas;
begin
  select * into s from public.salas where codigo = p_codigo and eu in (dono, convidado) for update;
  if not found then raise exception 'Essa sala não existe mais.'; end if;
  if eu = s.dono then s.dono_baralho := p_baralho; else s.convidado_baralho := p_baralho; end if;
  if s.dono_baralho is not null and s.convidado_baralho is not null then
    delete from public.jogadas where sala = s.codigo;
    update public.salas set partida = partida + 1, semente = 1 + floor(random() * 2147483000)::int,
      jogo = jsonb_build_array(s.dono_baralho, s.convidado_baralho), dono_baralho = null, convidado_baralho = null where codigo = s.codigo;
  else
    update public.salas set dono_baralho = s.dono_baralho, convidado_baralho = s.convidado_baralho where codigo = s.codigo;
  end if;
end $$;

-- Quem criou fecha a sala; quem entrou só libera o lugar.
create function public.sair_sala(p_codigo text) returns void language plpgsql security definer set search_path = '' as $$
begin
  delete from public.salas where codigo = p_codigo and dono = auth.uid();
  update public.salas set convidado = null, convidado_nome = null, convidado_baralho = null where codigo = p_codigo and convidado = auth.uid();
end $$;

revoke execute on function public.criar_sala(text), public.entrar_sala(text, text), public.marcar_pronto(text, jsonb), public.sair_sala(text) from public, anon;
grant execute on function public.criar_sala(text), public.entrar_sala(text, text), public.marcar_pronto(text, jsonb), public.sair_sala(text) to authenticated;

-- Foto do jogador: JPEG pequeno, já reduzido pelo jogo, guardado como texto.
alter table public.perfis add column foto text not null default '' check (foto = '' or (char_length(foto) <= 40000 and foto ~ '^data:image/jpeg;base64,[A-Za-z0-9+/=]+$'));
grant update (foto) on public.perfis to authenticated;

-- Campanha na conta. rev sobe a cada gravação: se outro aparelho gravou antes, o jogo junta os dois em vez de apagar.
alter table public.perfis
  add column campanha text not null default '' check (char_length(campanha) <= 400000),
  add column rev int not null default 0;
grant update (campanha, rev) on public.perfis to authenticated;
