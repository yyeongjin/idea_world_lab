CREATE SCHEMA IF NOT EXISTS godot_rag;

SET search_path TO godot_rag, public;

CREATE TABLE IF NOT EXISTS docs_chunks (
  id bigserial PRIMARY KEY,
  chunk_id text UNIQUE NOT NULL,
  doc_version text NOT NULL,
  source_url text NOT NULL,
  source_file text NOT NULL,
  source_sha256 text NOT NULL,
  doc_type text NOT NULL,
  symbol text,
  section_path jsonb NOT NULL,
  heading text,
  content text NOT NULL,
  code_blocks jsonb NOT NULL DEFAULT '[]'::jsonb,
  language_tags text[] NOT NULL DEFAULT '{}'::text[],
  godot_version_tags text[] NOT NULL DEFAULT '{}'::text[],
  api_symbols text[] NOT NULL DEFAULT '{}'::text[],
  token_count integer,
  metadata jsonb NOT NULL DEFAULT '{}'::jsonb,
  embedding vector,
  search_tsv tsvector,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS api_mapping (
  id bigserial PRIMARY KEY,
  mapping_id text UNIQUE NOT NULL,
  source_api text NOT NULL,
  target_api text,
  change_type text NOT NULL,
  godot_from text,
  godot_to text,
  confidence text NOT NULL,
  status text NOT NULL DEFAULT 'candidate',
  evidence_chunk_ids text[] NOT NULL DEFAULT '{}'::text[],
  match_terms text[] NOT NULL DEFAULT '{}'::text[],
  notes text,
  negative_patterns jsonb NOT NULL DEFAULT '[]'::jsonb,
  metadata jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT api_mapping_status_check CHECK (status IN ('candidate', 'approved', 'rejected')),
  CONSTRAINT api_mapping_confidence_check CHECK (confidence IN ('verified_from_docs', 'approved', 'candidate', 'manual_review_required'))
);

CREATE TABLE IF NOT EXISTS label_prototypes (
  id bigserial PRIMARY KEY,
  prototype_id text UNIQUE NOT NULL,
  label text NOT NULL,
  task_type text NOT NULL,
  input_pattern text NOT NULL,
  expected_finding text NOT NULL,
  recommended_action text,
  evidence_mapping_ids text[] NOT NULL DEFAULT '{}'::text[],
  evidence_chunk_ids text[] NOT NULL DEFAULT '{}'::text[],
  severity text NOT NULL,
  validator_rules jsonb NOT NULL DEFAULT '{}'::jsonb,
  metadata jsonb NOT NULL DEFAULT '{}'::jsonb,
  embedding vector,
  search_tsv tsvector,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT label_prototypes_severity_check CHECK (severity IN ('low', 'medium', 'high'))
);

CREATE TABLE IF NOT EXISTS ingest_reports (
  id bigserial PRIMARY KEY,
  report_id text UNIQUE NOT NULL,
  source_file text,
  stage text NOT NULL,
  level text NOT NULL,
  message text NOT NULL,
  details jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT ingest_reports_level_check CHECK (level IN ('info', 'warning', 'error'))
);

