SET search_path TO godot_rag, public;

ALTER TABLE docs_chunks
  ADD COLUMN IF NOT EXISTS embedding_model text;

ALTER TABLE api_mapping
  ADD COLUMN IF NOT EXISTS embedding vector,
  ADD COLUMN IF NOT EXISTS embedding_model text;

ALTER TABLE label_prototypes
  ADD COLUMN IF NOT EXISTS embedding_model text;

CREATE INDEX IF NOT EXISTS docs_chunks_embedding_model_idx
  ON docs_chunks (embedding_model)
  WHERE embedding IS NOT NULL;

CREATE INDEX IF NOT EXISTS api_mapping_embedding_model_idx
  ON api_mapping (embedding_model)
  WHERE embedding IS NOT NULL;

CREATE INDEX IF NOT EXISTS label_prototypes_embedding_model_idx
  ON label_prototypes (embedding_model)
  WHERE embedding IS NOT NULL;
