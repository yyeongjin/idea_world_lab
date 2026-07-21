PRAGMA foreign_keys = ON;
PRAGMA user_version = 2;

CREATE TABLE dataset_meta (
    key TEXT PRIMARY KEY,
    value TEXT NOT NULL
);

CREATE TABLE source_documents (
    source_file TEXT PRIMARY KEY,
    source_url TEXT,
    source_host TEXT,
    archive_sha256 TEXT,
    archive_bytes INTEGER,
    collector_status TEXT,
    docs_chunk_count INTEGER NOT NULL DEFAULT 0,
    api_mapping_count INTEGER NOT NULL DEFAULT 0,
    label_prototype_count INTEGER NOT NULL DEFAULT 0,
    verification_status TEXT NOT NULL DEFAULT 'unreferenced'
);

CREATE TABLE docs_chunks (
    chunk_id TEXT PRIMARY KEY,
    doc_version TEXT,
    source_url TEXT,
    source_file TEXT,
    source_sha256 TEXT,
    doc_type TEXT,
    symbol TEXT,
    section_path TEXT,
    heading TEXT,
    content TEXT,
    code_blocks TEXT NOT NULL,
    language_tags TEXT NOT NULL,
    godot_version_tags TEXT NOT NULL,
    api_symbols TEXT NOT NULL,
    token_count INTEGER,
    metadata TEXT NOT NULL,
    raw_json TEXT NOT NULL,
    FOREIGN KEY (source_file) REFERENCES source_documents(source_file)
);

CREATE TABLE api_mapping (
    mapping_id TEXT PRIMARY KEY,
    source_api TEXT,
    target_api TEXT,
    change_type TEXT,
    godot_from TEXT,
    godot_to TEXT,
    confidence REAL,
    evidence_chunk_ids TEXT NOT NULL,
    match_terms TEXT NOT NULL,
    notes TEXT,
    negative_patterns TEXT NOT NULL,
    source_file TEXT,
    source_sha256 TEXT,
    raw_json TEXT NOT NULL,
    FOREIGN KEY (source_file) REFERENCES source_documents(source_file)
);

CREATE TABLE label_prototypes (
    prototype_id TEXT PRIMARY KEY,
    label TEXT,
    task_type TEXT,
    input_pattern TEXT,
    expected_finding TEXT,
    recommended_action TEXT,
    evidence_mapping_ids TEXT NOT NULL,
    evidence_chunk_ids TEXT NOT NULL,
    severity TEXT,
    validator_rules TEXT NOT NULL,
    source_file TEXT,
    source_sha256 TEXT,
    raw_json TEXT NOT NULL,
    FOREIGN KEY (source_file) REFERENCES source_documents(source_file)
);

CREATE TABLE validation_errors (
    error_id TEXT PRIMARY KEY,
    source_file TEXT,
    source_sha256 TEXT,
    raw_json TEXT NOT NULL
);

CREATE TABLE record_provenance (
    table_name TEXT NOT NULL,
    record_id TEXT NOT NULL,
    source_file TEXT,
    source_url TEXT,
    source_host TEXT,
    declared_sha256 TEXT,
    archive_sha256 TEXT,
    verification_status TEXT NOT NULL,
    PRIMARY KEY (table_name, record_id)
);

CREATE TABLE record_embeddings (
    table_name TEXT NOT NULL,
    record_id TEXT NOT NULL,
    embedding_model TEXT NOT NULL,
    dimensions INTEGER NOT NULL,
    content_sha256 TEXT NOT NULL,
    vector BLOB NOT NULL,
    indexed_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (table_name, record_id, embedding_model)
);

CREATE INDEX idx_docs_chunks_source_file ON docs_chunks(source_file);
CREATE INDEX idx_api_mapping_source_file ON api_mapping(source_file);
CREATE INDEX idx_label_prototypes_source_file ON label_prototypes(source_file);
CREATE INDEX idx_provenance_source_file ON record_provenance(source_file);
CREATE INDEX idx_provenance_status ON record_provenance(verification_status);
CREATE INDEX idx_embeddings_model_table ON record_embeddings(embedding_model, table_name);

CREATE VIRTUAL TABLE docs_chunks_fts USING fts5(
    chunk_id UNINDEXED,
    heading,
    content,
    symbol,
    api_symbols,
    tokenize = 'unicode61'
);

CREATE VIRTUAL TABLE api_mapping_fts USING fts5(
    mapping_id UNINDEXED,
    source_api,
    target_api,
    notes,
    match_terms,
    tokenize = 'unicode61'
);

CREATE VIRTUAL TABLE label_prototypes_fts USING fts5(
    prototype_id UNINDEXED,
    label,
    input_pattern,
    expected_finding,
    recommended_action,
    tokenize = 'unicode61'
);
