SET search_path TO godot_rag, public;

ALTER TABLE docs_chunks
  ADD COLUMN IF NOT EXISTS embedding_model text;

ALTER TABLE api_mapping
  ADD COLUMN IF NOT EXISTS embedding vector,
  ADD COLUMN IF NOT EXISTS embedding_model text,
  ADD COLUMN IF NOT EXISTS search_tsv tsvector;

ALTER TABLE label_prototypes
  ADD COLUMN IF NOT EXISTS embedding_model text;

CREATE OR REPLACE FUNCTION set_api_mapping_search_tsv()
RETURNS trigger
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.search_tsv =
    setweight(to_tsvector('simple', coalesce(NEW.source_api, '')), 'A') ||
    setweight(to_tsvector('simple', coalesce(NEW.target_api, '')), 'A') ||
    setweight(to_tsvector('simple', array_to_string(NEW.match_terms, ' ')), 'A') ||
    setweight(to_tsvector('simple', coalesce(NEW.change_type, '')), 'B') ||
    setweight(to_tsvector('simple', coalesce(NEW.notes, '')), 'C');
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS api_mapping_set_search_tsv ON api_mapping;
CREATE TRIGGER api_mapping_set_search_tsv
BEFORE INSERT OR UPDATE OF source_api, target_api, match_terms, change_type, notes ON api_mapping
FOR EACH ROW EXECUTE FUNCTION set_api_mapping_search_tsv();

UPDATE docs_chunks
SET search_tsv =
  setweight(to_tsvector('simple', coalesce(symbol, '')), 'A') ||
  setweight(to_tsvector('simple', coalesce(heading, '')), 'B') ||
  setweight(to_tsvector('simple', array_to_string(api_symbols, ' ')), 'A') ||
  setweight(to_tsvector('simple', coalesce(content, '')), 'C')
WHERE search_tsv IS NULL;

UPDATE api_mapping
SET search_tsv =
  setweight(to_tsvector('simple', coalesce(source_api, '')), 'A') ||
  setweight(to_tsvector('simple', coalesce(target_api, '')), 'A') ||
  setweight(to_tsvector('simple', array_to_string(match_terms, ' ')), 'A') ||
  setweight(to_tsvector('simple', coalesce(change_type, '')), 'B') ||
  setweight(to_tsvector('simple', coalesce(notes, '')), 'C')
WHERE search_tsv IS NULL;

UPDATE label_prototypes
SET search_tsv =
  setweight(to_tsvector('simple', coalesce(label, '')), 'A') ||
  setweight(to_tsvector('simple', coalesce(task_type, '')), 'B') ||
  setweight(to_tsvector('simple', coalesce(input_pattern, '')), 'A') ||
  setweight(to_tsvector('simple', coalesce(expected_finding, '')), 'C') ||
  setweight(to_tsvector('simple', coalesce(recommended_action, '')), 'C')
WHERE search_tsv IS NULL;

CREATE INDEX IF NOT EXISTS api_mapping_search_tsv_idx
  ON api_mapping USING gin(search_tsv);

CREATE INDEX IF NOT EXISTS docs_chunks_embedding_model_idx
  ON docs_chunks (embedding_model)
  WHERE embedding IS NOT NULL;

CREATE INDEX IF NOT EXISTS api_mapping_embedding_model_idx
  ON api_mapping (embedding_model)
  WHERE embedding IS NOT NULL;

CREATE INDEX IF NOT EXISTS label_prototypes_embedding_model_idx
  ON label_prototypes (embedding_model)
  WHERE embedding IS NOT NULL;

CREATE INDEX IF NOT EXISTS docs_chunks_embedding_hnsw_1024_idx
  ON docs_chunks
  USING hnsw ((embedding::vector(1024)) vector_cosine_ops)
  WHERE embedding IS NOT NULL;

CREATE INDEX IF NOT EXISTS api_mapping_embedding_hnsw_1024_idx
  ON api_mapping
  USING hnsw ((embedding::vector(1024)) vector_cosine_ops)
  WHERE embedding IS NOT NULL;

CREATE INDEX IF NOT EXISTS label_prototypes_embedding_hnsw_1024_idx
  ON label_prototypes
  USING hnsw ((embedding::vector(1024)) vector_cosine_ops)
  WHERE embedding IS NOT NULL;
