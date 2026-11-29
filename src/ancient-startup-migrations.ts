// © 2026 Felix — Astrift / ASTRIFT FRONT. All rights reserved.
// The caller encloses this operation in transactionSync: a failed migration must
// roll back both its writes and its completion marker. Account reads still apply
// their own migrations, including profiles subsequently imported from backups.
export function runAncientStartupMigration(sql:SqlStorage,id:string,run:()=>unknown){
 sql.exec('CREATE TABLE IF NOT EXISTS ancient_startup_migrations(id TEXT PRIMARY KEY)');
 if(sql.exec<{id:string}>('SELECT id FROM ancient_startup_migrations WHERE id=?',id).toArray().length)return false;
 run();
 sql.exec('INSERT INTO ancient_startup_migrations(id) VALUES(?)',id);
 return true;
}
