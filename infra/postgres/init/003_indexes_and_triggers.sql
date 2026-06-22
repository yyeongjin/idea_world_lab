SET search_path TO godot_rag, public;

CREATE OR REPLACE FUNCTION set_updated_at()
RETURNS trigger
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

CREATE OR REPLACE FUNCTION set_docs_chunks_search_tsv()
RETURNS trigger
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.search_tsv =
    setweight(to_tsvector('simple', coalesce(NEW.symbol, '')), 'A') ||
    setweight(to_tsvector('simple', coalesce(NEW.heading, '')), 'B') ||
    setweight(to_tsvector('simple', array_to_string(NEW.api_symbols, ' ')), 'A') ||
    setweight(to_tsvector('simple', coalesce(NEW.content, '')), 'C');
  RETURN NEW;
END;
$$;

CREATE OR REPLACE FUNCTION set_label_prototypes_search_tsv()
RETURNS trigger
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.search_tsv =
    setweight(to_tsvector('simple', coalesce(NEW.label, '')), 'A') ||
    setweight(to_tsvector('simple', coalesce(NEW.task_type, '')), 'B') ||
    setweight(to_tsvector('simple', coalesce(NEW.input_pattern, '')), 'A') ||
    setweight(to_tsvector('simple', coalesce(NEW.expected_finding, '')), 'C') ||
    setweight(to_tsvector('simple', coalesce(NEW.recommended_action, '')), 'C');
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS docs_chunks_set_updated_at ON docs_chunks;
CREATE TRIGGER docs_chunks_set_updated_at
BEFORE UPDATE ON docs_chunks
FOR EACH ROW EXECUTE FUNCTION set_updated_at();

DROP TRIGGER IF EXISTS api_mapping_set_updated_at ON api_mapping;
CREATE TRIGGER api_mapping_set_updated_at
BEFORE UPDATE ON api_mapping
FOR EACH ROW EXECUTE FUNCTION set_updated_at();

DROP TRIGGER IF EXISTS label_prototypes_set_updated_at ON label_prototypes;
CREATE TRIGGER label_prototypes_set_updated_at
BEFORE UPDATE ON label_prototypes
FOR EACH ROW EXECUTE FUNCTION set_updated_at();

DROP TRIGGER IF EXISTS docs_chunks_set_search_tsv ON docs_chunks;
CREATE TRIGGER docs_chunks_set_search_tsv
BEFORE INSERT OR UPDATE OF symbol, heading, api_symbols, content ON docs_chunks
FOR EACH ROW EXECUTE FUNCTION set_docs_chunks_search_tsv();

DROP TRIGGER IF EXISTS label_prototypes_set_search_tsv ON label_prototypes;
CREATE TRIGGER label_prototypes_set_search_tsv
BEFORE INSERT OR UPDATE OF label, task_type, input_pattern, expected_finding, recommended_action ON label_prototypes
FOR EACH ROW EXECUTE FUNCTION set_label_prototypes_search_tsv();

CREATE INDEX IF NOT EXISTS docs_chunks_search_tsv_idx ON docs_chunks USING gin(search_tsv);
CREATE INDEX IF NOT EXISTS docs_chunks_api_symbols_idx ON docs_chunks USING gin(api_symbols);
CREATE INDEX IF NOT EXISTS docs_chunks_doc_type_symbol_idx ON docs_chunks(doc_type, symbol);
CREATE INDEX IF NOT EXISTS docs_chunks_source_url_idx ON docs_chunks(source_url);
CREATE INDEX IF NOT EXISTS docs_chunks_source_file_idx ON docs_chunks(source_file);
CREATE INDEX IF NOT EXISTS docs_chunks_symbol_trgm_idx ON docs_chunks USING gin(symbol gin_trgm_ops);
CREATE INDEX IF NOT EXISTS docs_chunks_heading_trgm_idx ON docs_chunks USING gin(heading gin_trgm_ops);

CREATE INDEX IF NOT EXISTS api_mapping_source_api_idx ON api_mapping(source_api);
CREATE INDEX IF NOT EXISTS api_mapping_target_api_idx ON api_mapping(target_api);
CREATE INDEX IF NOT EXISTS api_mapping_match_terms_idx ON api_mapping USING gin(match_terms);
CREATE INDEX IF NOT EXISTS api_mapping_status_confidence_idx ON api_mapping(status, confidence);
CREATE INDEX IF NOT EXISTS api_mapping_source_api_trgm_idx ON api_mapping USING gin(source_api gin_trgm_ops);
CREATE INDEX IF NOT EXISTS api_mapping_target_api_trgm_idx ON api_mapping USING gin(target_api gin_trgm_ops);

CREATE INDEX IF NOT EXISTS label_prototypes_label_task_type_idx ON label_prototypes(label, task_type);
CREATE INDEX IF NOT EXISTS label_prototypes_search_tsv_idx ON label_prototypes USING gin(search_tsv);
CREATE INDEX IF NOT EXISTS label_prototypes_evidence_mapping_ids_idx ON label_prototypes USING gin(evidence_mapping_ids);
CREATE INDEX IF NOT EXISTS label_prototypes_evidence_chunk_ids_idx ON label_prototypes USING gin(evidence_chunk_ids);

CREATE INDEX IF NOT EXISTS ingest_reports_stage_level_idx ON ingest_reports(stage, level);
CREATE INDEX IF NOT EXISTS ingest_reports_source_file_idx ON ingest_reports(source_file);

