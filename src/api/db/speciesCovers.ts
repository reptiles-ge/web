import type { ApiDatabase } from "./database";

export type DesktopCover = { speciesId: string; src: string };

type CoverRow = { species_id: string; src: string };

export async function listDesktopCovers(
  db: ApiDatabase,
  speciesId?: string,
): Promise<DesktopCover[]> {
  const statement = speciesId
    ? db
        .prepare(
          "SELECT species_id, src FROM species_media WHERE role = 'hero' AND species_id = ?1",
        )
        .bind(speciesId)
    : db.prepare(
        "SELECT species_id, src FROM species_media WHERE role = 'hero' ORDER BY species_id",
      );
  const { results } = await statement.all<CoverRow>();
  return results.map((row) => ({ speciesId: row.species_id, src: row.src }));
}
