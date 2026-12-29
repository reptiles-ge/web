CREATE TABLE guide_drafts (
  id TEXT PRIMARY KEY NOT NULL,
  guide_id TEXT NOT NULL REFERENCES guide_articles(id),
  base_version INTEGER NOT NULL CHECK (base_version > 0),
  base_article TEXT NOT NULL CHECK (json_valid(base_article)),
  proposed_article TEXT NOT NULL CHECK (json_valid(proposed_article)),
  proposed_status TEXT NOT NULL CHECK (proposed_status IN ('draft', 'published')),
  state TEXT NOT NULL DEFAULT 'pending' CHECK (state IN ('pending', 'approved', 'rejected')),
  actor TEXT NOT NULL,
  created_at TEXT NOT NULL,
  decided_by TEXT,
  decided_at TEXT,
  CHECK (
    (state = 'pending' AND decided_by IS NULL AND decided_at IS NULL)
    OR (state <> 'pending' AND decided_by IS NOT NULL AND decided_at IS NOT NULL)
  )
);

CREATE INDEX guide_drafts_state_created ON guide_drafts(state, created_at DESC, id);
CREATE INDEX guide_drafts_guide_id ON guide_drafts(guide_id);

CREATE TRIGGER guide_drafts_publish_approved
AFTER UPDATE OF state ON guide_drafts
FOR EACH ROW
WHEN OLD.state = 'pending' AND NEW.state = 'approved'
BEGIN
  UPDATE guide_articles
  SET metadata = json_remove(NEW.proposed_article, '$.copy'),
      copy_ka = json_extract(NEW.proposed_article, '$.copy.ka'),
      copy_en = json_extract(NEW.proposed_article, '$.copy.en'),
      copy_ru = json_extract(NEW.proposed_article, '$.copy.ru'),
      copy_tr = json_extract(NEW.proposed_article, '$.copy.tr'),
      status = NEW.proposed_status,
      published_at = CASE WHEN NEW.proposed_status = 'published' THEN COALESCE(published_at, NEW.decided_at) ELSE published_at END,
      updated_at = NEW.decided_at,
      version = version + 1
  WHERE id = NEW.guide_id AND version = NEW.base_version;

  SELECT CASE WHEN changes() <> 1 THEN RAISE(ABORT, 'Stale guide draft') END;
END;
